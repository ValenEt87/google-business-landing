import type { Metadata } from "next"
import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { parseSiteContent } from "@/lib/site-content"
import SiteRenderer from "@/themes/SiteRenderer"

export const metadata: Metadata = { title: "Vista previa · Autores", robots: { index: false } }

// Vista previa privada: el dueño ve su sitio aunque esté en borrador.
export default async function PreviewPage() {
  const user = await getCurrentUser()
  if (!user) redirect("/login")

  const site = await prisma.site.findFirst({ where: { ownerId: user.id }, orderBy: { createdAt: "asc" } })
  const content = site ? parseSiteContent(site.content) : null
  if (!site || !content) notFound()

  return (
    <>
      <div className="sticky top-0 z-40 flex items-center justify-between bg-stone-900 px-4 py-2 text-sm text-white">
        <span>Vista previa {site.status === "DRAFT" ? "· borrador (no es público todavía)" : "· publicado"}</span>
        <Link href="/panel" className="underline">Volver al panel</Link>
      </div>
      <SiteRenderer theme={site.theme} content={content} />
    </>
  )
}
