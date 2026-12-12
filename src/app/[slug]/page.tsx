import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { cache } from "react"
import { prisma } from "@/lib/prisma"
import { parseSiteContent, type SiteContent } from "@/lib/site-content"
import SiteRenderer from "@/themes/SiteRenderer"

// Página pública de cada negocio. Se renderiza en el servidor (buena para SEO),
// se guarda en caché y se regenera cuando el dueño guarda cambios (revalidatePath en el panel).
export const revalidate = 3600

type Params = { params: Promise<{ slug: string }> }

// Ningún sitio se genera en el build: cada uno se genera la primera vez que alguien lo visita
// y queda en caché hasta que el dueño guarda cambios o pasa `revalidate`.
export async function generateStaticParams() {
  return []
}

const getPublishedSite = cache(async (slug: string) => {
  const site = await prisma.site.findUnique({ where: { slug } })
  if (!site || site.status !== "PUBLISHED") return null
  const content = parseSiteContent(site.content)
  if (!content) return null
  return { ...site, content }
})

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const site = await getPublishedSite(slug)
  if (!site) return { title: "Sitio no encontrado" }
  const { business, sections } = site.content
  const description = business.tagline || business.description.slice(0, 160) || undefined
  const image = sections.gallery.enabled ? sections.gallery.images[0] : undefined
  return {
    title: business.category ? `${business.name} · ${business.category}` : business.name,
    description,
    openGraph: { title: business.name, description, images: image ? [image] : undefined },
  }
}

/** Datos estructurados para Google (schema.org/LocalBusiness). */
function jsonLd(content: SiteContent) {
  const { business, contact, sections } = content
  const sameAs = [contact.instagram, contact.facebook, contact.website].filter(Boolean)
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    description: business.description || business.tagline || undefined,
    telephone: contact.phone || undefined,
    email: contact.email || undefined,
    address: sections.location.enabled && sections.location.address ? sections.location.address : undefined,
    image: sections.gallery.enabled && sections.gallery.images.length ? sections.gallery.images : undefined,
    sameAs: sameAs.length ? sameAs : undefined,
  }
}

export default async function PublicSitePage({ params }: Params) {
  const { slug } = await params
  const site = await getPublishedSite(slug)
  if (!site) notFound()

  return (
    <>
      <script
        type="application/ld+json"
        // JSON.stringify + reemplazo de "<" evita inyectar HTML desde el contenido del usuario
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(site.content)).replace(/</g, "\\u003c") }}
      />
      <SiteRenderer theme={site.theme} content={site.content} />
    </>
  )
}
