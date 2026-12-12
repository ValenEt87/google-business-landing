// Datos de ejemplo para desarrollo: crea un usuario demo y el sitio publicado de Crecia Bollería.
// Uso: npm run db:seed  → después abrí http://localhost:3000/crecia-bolleria
import "dotenv/config"
import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../src/generated/prisma/client"
import { siteContentSchema, type SiteContentInput } from "../src/lib/site-content"

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) })

// Imágenes de relleno (picsum.photos). Reemplazar por fotos reales.
const photo = (seed: string, w = 1200, h = 800) => `https://picsum.photos/seed/${seed}/${w}/${h}`

const crecia: SiteContentInput = {
  business: {
    name: "Crecia Bollería",
    tagline: "Bollería, panadería y pastelería de especialidad en Recoleta.",
    category: "Panadería y cafetería",
    description:
      "Somos una panadería y cafetería de especialidad en Recoleta, Buenos Aires. Hacemos bollería, panadería y pastelería todos los días, con masa madre y productos de estación.",
  },
  contact: {
    whatsapp: "5491168715058",
    phone: "011 6871-5058",
    email: "",
    instagram: "https://instagram.com/",
    facebook: "",
    website: "",
  },
  sections: {
    gallery: {
      enabled: true,
      images: ["crecia-1", "crecia-2", "crecia-3", "crecia-4", "crecia-5", "crecia-6"].map((s) => photo(s)),
    },
    services: {
      enabled: true,
      title: "Nuestra carta",
      items: [
        { name: "Croissant de manteca", description: "Laminado a mano, 72 h de fermentación.", price: "$3.500" },
        { name: "Pain au chocolat", description: "Con chocolate semiamargo.", price: "$4.000" },
        { name: "Pan de masa madre", description: "Hogaza de 800 g.", price: "$7.500" },
        { name: "Café de especialidad", description: "Espresso, flat white o filtrado.", price: "desde $2.800" },
      ],
    },
    hours: {
      enabled: true,
      timezone: "America/Argentina/Buenos_Aires",
      schedule: [
        { day: "lunes", open: "08:00", close: "20:00" },
        { day: "martes", open: "08:00", close: "20:00" },
        { day: "miercoles", open: "08:00", close: "20:00" },
        { day: "jueves", open: "08:00", close: "18:00" },
        { day: "viernes", open: "08:00", close: "20:00" },
        { day: "sabado", open: "09:00", close: "14:00" },
      ],
      note: "Feriados, consultá por WhatsApp.",
    },
    location: { enabled: true, address: "Juncal 2179, C1125 CABA" },
    testimonials: {
      enabled: true,
      items: [
        { author: "María L.", text: "Los croissants son espectaculares y la atención muy cálida.", rating: 5 },
        { author: "Carlos G.", text: "Muy buen café y pastelería. A veces cuesta conseguir mesa.", rating: 4 },
      ],
    },
  },
}

async function main() {
  const content = siteContentSchema.parse(crecia)
  const user = await prisma.user.upsert({
    where: { email: "demo@autores.local" },
    update: {},
    create: { email: "demo@autores.local", name: "Demo" },
  })
  await prisma.site.upsert({
    where: { slug: "crecia-bolleria" },
    update: { content, status: "PUBLISHED" },
    create: { slug: "crecia-bolleria", status: "PUBLISHED", theme: "base", content, ownerId: user.id },
  })
  console.log("✔ Sitio de ejemplo listo: /crecia-bolleria")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
