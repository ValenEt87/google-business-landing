// Datos de ejemplo para desarrollo: crea un usuario demo y dos sitios publicados:
// - /crecia-bolleria (tema base)
// - /lucia-benitez (tema bienestar; perfil ficticio de docs/temas/persona-lucia.md)
// Uso: npm run db:seed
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

// Perfil de referencia del tema Bienestar (ficticio). Sin foto principal a propósito:
// así se ve la forma abstracta. Para probar con foto, pegá un link en el panel.
const lucia: SiteContentInput = {
  business: {
    name: "Lucía Benítez",
    tagline: "Terapia para adultos y adolescentes, con un enfoque cercano y profesional.",
    category: "Psicóloga",
    aboutTitle: "mi",
    photo: "",
    modality: { online: true, presencial: true },
    description:
      "Soy Licenciada en Psicología por la Universidad de Buenos Aires y trabajo con adultos y adolescentes desde un enfoque integrativo.\n\nAcompaño procesos de ansiedad, estrés, cambios vitales y vínculos. Creo en una terapia clara, sin vueltas, en la que entiendas qué estamos haciendo y para qué.\n\nAtiendo en un consultorio en Palermo y también online, para que puedas sostener el espacio estés donde estés.",
  },
  cta: { label: "Pedir turno", action: "whatsapp", url: "", message: "¡Hola Lucía! Quería pedir un turno.", title: "" },
  brand: { primaryColor: "#4F7A6A" },
  contact: {
    whatsapp: "5491100000000",
    phone: "",
    email: "hola@lucia-psicologa.example",
    instagram: "https://instagram.com/",
    facebook: "",
    website: "",
  },
  sections: {
    gallery: { enabled: true, images: [photo("lucia-consultorio", 900, 1125), photo("lucia-detalle", 900, 1125)] },
    services: {
      enabled: true,
      title: "Cómo puedo acompañarte",
      items: [
        { name: "Terapia individual para adultos", description: "Sesiones semanales para trabajar lo que te preocupa a tu ritmo.", price: "50 min" },
        { name: "Terapia para adolescentes", description: "Un espacio propio para adolescentes de 13 a 18 años, con entrevistas con la familia cuando hace falta.", price: "50 min" },
        { name: "Terapia online", description: "La misma calidad de atención, por videollamada.", price: "50 min" },
        { name: "Primera entrevista", description: "Un encuentro para conocernos y ver si este espacio es para vos.", price: "40 min" },
      ],
    },
    hours: {
      enabled: true,
      timezone: "America/Argentina/Buenos_Aires",
      schedule: [
        { day: "lunes", open: "14:00", close: "20:00" },
        { day: "martes", open: "14:00", close: "20:00" },
        { day: "miercoles", open: "14:00", close: "20:00" },
        { day: "jueves", open: "14:00", close: "20:00" },
        { day: "viernes", open: "09:00", close: "13:00" },
      ],
      note: "Atención con turno previo.",
    },
    location: { enabled: true, address: "Palermo, CABA" },
    faq: {
      enabled: true,
      items: [
        { question: "¿Cuánto dura cada sesión?", answer: "50 minutos. La primera entrevista dura alrededor de 40." },
        { question: "¿Con qué frecuencia son las sesiones?", answer: "En general, una vez por semana. Lo definimos juntos según lo que necesites." },
        { question: "¿Atendés por obra social?", answer: "Atiendo de forma particular. Si tu prepaga tiene reintegro, te doy la factura para que lo gestiones." },
        { question: "¿Cómo es la terapia online?", answer: "Por videollamada, desde un lugar tranquilo donde puedas hablar con privacidad. Te paso el link antes de cada sesión." },
        { question: "¿Cómo pido un turno?", answer: "Escribime por WhatsApp y coordinamos un horario para la primera entrevista." },
      ],
    },
    testimonials: { enabled: false, items: [] },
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
  const luciaContent = siteContentSchema.parse(lucia)
  await prisma.site.upsert({
    where: { slug: "lucia-benitez" },
    update: { content: luciaContent, status: "PUBLISHED", theme: "bienestar" },
    create: { slug: "lucia-benitez", status: "PUBLISHED", theme: "bienestar", content: luciaContent, ownerId: user.id },
  })
  console.log("✔ Sitios de ejemplo listos: /crecia-bolleria y /lucia-benitez")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
