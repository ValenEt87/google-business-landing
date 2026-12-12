/** Rutas propias de la app que no pueden usarse como dirección de un sitio. */
export const RESERVED_SLUGS = new Set([
  "api",
  "panel",
  "login",
  "logout",
  "admin",
  "ayuda",
  "terminos",
  "privacidad",
  "precios",
  "blog",
  "autores",
  "_next",
  "static",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
])

export const SLUG_PATTERN = /^[a-z0-9][a-z0-9-]{1,48}[a-z0-9]$/

/** "Crecia Bollería & Café" → "crecia-bolleria-cafe" */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50)
    .replace(/-+$/g, "")
}

export function validateSlug(slug: string): string | null {
  if (!SLUG_PATTERN.test(slug)) {
    return "Usá entre 3 y 50 caracteres: letras minúsculas, números y guiones (sin guion al principio ni al final)."
  }
  if (RESERVED_SLUGS.has(slug)) return "Esa dirección está reservada. Probá con otra."
  return null
}
