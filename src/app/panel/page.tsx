import type { Metadata } from "next"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import LogoutButton from "@/components/LogoutButton"
import { getCurrentUser } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { emptySiteContent, parseSiteContent } from "@/lib/site-content"
import { THEMES } from "@/themes"
import { createSite } from "./actions"
import SiteEditor from "./SiteEditor"

export const metadata: Metadata = { title: "Panel · Autores" }

export default async function PanelPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const user = await getCurrentUser()
  if (!user) redirect("/login")
  const { error } = await searchParams
  const host = (await headers()).get("host") ?? ""

  const site = await prisma.site.findFirst({ where: { ownerId: user.id }, orderBy: { createdAt: "asc" } })

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <img src="/Logo-Autores-.webp" alt="" className="h-7 w-7" />
            <span className="font-medium">Autores</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-stone-600">
            <span className="hidden sm:inline">{user.email}</span>
            <LogoutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10">
        {!site ? (
          <section className="mx-auto max-w-md rounded-2xl bg-white p-8 shadow-sm">
            <h1 className="mb-2 text-2xl font-semibold">Creá tu web</h1>
            <p className="mb-6 text-stone-600">Empezá con el nombre de tu negocio o marca. Después completás el resto.</p>
            <form action={createSite} className="flex flex-col gap-3">
              <input
                name="name"
                required
                maxLength={80}
                placeholder="Ej: Crecia Bollería"
                className="rounded-lg border border-stone-300 px-4 py-3 outline-none focus:border-stone-900"
              />
              {error === "nombre" && <p className="text-sm text-red-700">Escribí un nombre.</p>}
              <button className="rounded-lg bg-stone-900 px-4 py-3 font-medium text-white hover:bg-stone-700">Crear mi web</button>
            </form>
          </section>
        ) : (
          <SiteEditor
            site={{
              id: site.id,
              slug: site.slug,
              theme: site.theme,
              published: site.status === "PUBLISHED",
              content: parseSiteContent(site.content) ?? emptySiteContent(""),
            }}
            themes={Object.values(THEMES).map(({ id, name, palette }) => ({ id, name, palette }))}
            host={host}
          />
        )}
      </main>
    </div>
  )
}
