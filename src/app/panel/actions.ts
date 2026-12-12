"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { z } from "zod"
import { getCurrentUser } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { emptySiteContent, siteContentSchema } from "@/lib/site-content"
import { slugify, validateSlug } from "@/lib/slug"
import { DEFAULT_THEME, THEMES } from "@/themes"

export type ActionResult = { ok: true; message?: string } | { ok: false; error: string }

async function requireUser() {
  const user = await getCurrentUser()
  if (!user) redirect("/login")
  return user
}

async function requireOwnedSite(siteId: string, userId: string) {
  const site = await prisma.site.findFirst({ where: { id: siteId, ownerId: userId } })
  if (!site) throw new Error("Sitio no encontrado")
  return site
}

/** Busca una dirección libre: "mi-negocio", "mi-negocio-2", ... */
async function availableSlug(base: string) {
  const root = slugify(base).slice(0, 44) || "mi-sitio"
  for (let i = 1; i <= 50; i++) {
    const candidate = i === 1 ? root : `${root}-${i}`
    if (validateSlug(candidate)) continue
    const taken = await prisma.site.findUnique({ where: { slug: candidate }, select: { id: true } })
    if (!taken) return candidate
  }
  return `${root}-${Date.now().toString(36)}`
}

export async function createSite(formData: FormData) {
  const user = await requireUser()
  const name = z.string().trim().min(1).max(80).safeParse(formData.get("name"))
  if (!name.success) redirect("/panel?error=nombre")

  // MVP: un sitio por usuario
  const existing = await prisma.site.findFirst({ where: { ownerId: user.id }, select: { id: true } })
  if (!existing) {
    await prisma.site.create({
      data: {
        slug: await availableSlug(name.data),
        theme: DEFAULT_THEME,
        ownerId: user.id,
        content: emptySiteContent(name.data),
      },
    })
  }
  redirect("/panel")
}

export async function saveSite(input: { siteId: string; slug: string; theme: string; content: unknown }): Promise<ActionResult> {
  const user = await requireUser()
  const site = await requireOwnedSite(input.siteId, user.id)

  const parsed = siteContentSchema.safeParse(input.content)
  if (!parsed.success) {
    const first = parsed.error.issues[0]
    return { ok: false, error: `Revisá el campo "${first.path.join(" › ")}": ${first.message}` }
  }

  const slug = input.slug.trim().toLowerCase()
  const slugError = validateSlug(slug)
  if (slugError) return { ok: false, error: slugError }
  if (slug !== site.slug) {
    const taken = await prisma.site.findUnique({ where: { slug }, select: { id: true } })
    if (taken) return { ok: false, error: "Esa dirección ya la usa otro sitio." }
  }

  const theme = THEMES[input.theme] ? input.theme : site.theme

  await prisma.site.update({
    where: { id: site.id },
    data: { slug, theme, content: parsed.data },
  })

  revalidatePath(`/${site.slug}`)
  if (slug !== site.slug) revalidatePath(`/${slug}`)
  revalidatePath("/panel")
  return { ok: true, message: "Cambios guardados" }
}

export async function setPublished(input: { siteId: string; published: boolean }): Promise<ActionResult> {
  const user = await requireUser()
  const site = await requireOwnedSite(input.siteId, user.id)

  if (input.published && !siteContentSchema.safeParse(site.content).success) {
    return { ok: false, error: "Completá y guardá el contenido antes de publicar." }
  }

  await prisma.site.update({
    where: { id: site.id },
    data: { status: input.published ? "PUBLISHED" : "DRAFT" },
  })
  revalidatePath(`/${site.slug}`)
  revalidatePath("/panel")
  return { ok: true, message: input.published ? "¡Tu sitio está publicado!" : "Tu sitio volvió a borrador" }
}
