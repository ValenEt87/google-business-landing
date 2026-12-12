import { z } from "zod"

/**
 * Estructura del contenido de un sitio.
 *
 * Es la "fuente de verdad" que comparten:
 * - el panel (el dueño la edita con un formulario),
 * - los temas (la leen para dibujar la web),
 * - y más adelante la IA (va a devolver exactamente esta estructura).
 *
 * Secciones fijas: portada (business), sobre nosotros (business.description) y contacto.
 * Secciones opcionales: se activan con `enabled`.
 */

export const DAYS = ["lunes", "martes", "miercoles", "jueves", "viernes", "sabado", "domingo"] as const
export type Day = (typeof DAYS)[number]

export const DAY_LABELS: Record<Day, string> = {
  lunes: "Lunes",
  martes: "Martes",
  miercoles: "Miércoles",
  jueves: "Jueves",
  viernes: "Viernes",
  sabado: "Sábado",
  domingo: "Domingo",
}

const optionalText = (max: number) => z.string().trim().max(max).optional().default("")
const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || /^https?:\/\//i.test(v), "Tiene que empezar con http:// o https://")
  .optional()
  .default("")
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Formato HH:MM")

export const siteContentSchema = z.object({
  business: z.object({
    name: z.string().trim().min(1, "El nombre es obligatorio").max(80),
    tagline: optionalText(140),
    category: optionalText(60),
    description: optionalText(1500),
  }),
  contact: z.object({
    // Número con código de país, solo dígitos (ej: 5491122334455). Se usa para wa.me
    whatsapp: z
      .string()
      .trim()
      .regex(/^\d{8,15}$|^$/, "Solo números, con código de país (ej: 5491122334455)")
      .optional()
      .default(""),
    phone: optionalText(40),
    email: z.union([z.literal(""), z.string().trim().email("Email inválido")]).optional().default(""),
    instagram: optionalUrl,
    facebook: optionalUrl,
    website: optionalUrl,
  }),
  sections: z.object({
    gallery: z.object({
      enabled: z.boolean().default(false),
      images: z.array(z.string().trim().url("URL de imagen inválida")).max(12).default([]),
    }),
    services: z.object({
      enabled: z.boolean().default(false),
      title: optionalText(60),
      items: z
        .array(
          z.object({
            name: z.string().trim().min(1).max(80),
            description: optionalText(300),
            price: optionalText(40),
          }),
        )
        .max(30)
        .default([]),
    }),
    hours: z.object({
      enabled: z.boolean().default(false),
      timezone: z.string().default("America/Argentina/Buenos_Aires"),
      schedule: z
        .array(z.object({ day: z.enum(DAYS), open: time, close: time }))
        .max(14)
        .default([]),
      note: optionalText(200),
    }),
    location: z.object({
      enabled: z.boolean().default(false),
      address: optionalText(200),
    }),
    testimonials: z.object({
      enabled: z.boolean().default(false),
      items: z
        .array(
          z.object({
            author: z.string().trim().min(1).max(60),
            text: z.string().trim().min(1).max(500),
            rating: z.number().int().min(1).max(5).optional(),
          }),
        )
        .max(12)
        .default([]),
    }),
  }),
})

export type SiteContent = z.infer<typeof siteContentSchema>
export type SiteContentInput = z.input<typeof siteContentSchema>

export function emptySiteContent(name = ""): SiteContent {
  return {
    business: { name, tagline: "", category: "", description: "" },
    contact: { whatsapp: "", phone: "", email: "", instagram: "", facebook: "", website: "" },
    sections: {
      gallery: { enabled: false, images: [] },
      services: { enabled: false, title: "", items: [] },
      hours: { enabled: false, timezone: "America/Argentina/Buenos_Aires", schedule: [], note: "" },
      location: { enabled: false, address: "" },
      testimonials: { enabled: false, items: [] },
    },
  }
}

/** Lee contenido guardado en la base. Si está roto, devuelve null en vez de romper la página. */
export function parseSiteContent(raw: unknown): SiteContent | null {
  const result = siteContentSchema.safeParse(raw)
  return result.success ? result.data : null
}
