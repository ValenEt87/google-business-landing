// Tema provisorio "Base": reutiliza el diseño de la versión anterior
// (encabezado con redes, grilla de fotos, tarjetas grises, footer redondeado).
// Se reemplaza por los temas finales cuando estén diseñados.

import Link from "next/link"
import type { SiteContent } from "@/lib/site-content"
import HoursCard from "./HoursCard"
import { FacebookIcon, GlobeIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsappIcon } from "./icons"

type Props = { content: SiteContent }

function whatsappUrl(number: string) {
  return number ? `https://wa.me/${number}` : ""
}

function mapsUrl(address: string) {
  // URL pública de Google Maps (no requiere API key)
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

function RoundLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 transition hover:bg-stone-200"
    >
      {children}
    </a>
  )
}

export default function BaseTheme({ content }: Props) {
  const { business, contact, sections } = content
  const wa = whatsappUrl(contact.whatsapp)
  const { gallery, services, hours, location, testimonials } = sections
  const images = gallery.enabled ? gallery.images : []

  return (
    <div className="min-h-screen bg-white px-4 text-stone-900 sm:px-6">
      {/* Portada */}
      <header className="mx-auto max-w-6xl py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {business.category && <p className="mb-2 text-sm text-stone-500">{business.category}</p>}
            <h1 className="text-5xl">{business.name}</h1>
            {business.tagline && <p className="mt-3 max-w-xl text-lg text-stone-600">{business.tagline}</p>}
          </div>
          <div className="flex gap-2">
            {contact.instagram && (
              <RoundLink href={contact.instagram} label="Instagram">
                <InstagramIcon size={20} />
              </RoundLink>
            )}
            {contact.facebook && (
              <RoundLink href={contact.facebook} label="Facebook">
                <FacebookIcon size={20} />
              </RoundLink>
            )}
            {contact.website && (
              <RoundLink href={contact.website} label="Sitio web">
                <GlobeIcon size={20} />
              </RoundLink>
            )}
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center gap-2 rounded-full bg-stone-900 px-5 text-white transition hover:bg-stone-700"
              >
                <WhatsappIcon size={18} /> Escribinos
              </a>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl">
        {/* Galería (grilla de la versión anterior: 1 grande + 2 + 3) */}
        {images.length > 0 && (
          <section className="mb-8 flex flex-col gap-2 lg:flex-row" aria-label="Galería">
            <div className="aspect-[3/2] overflow-hidden rounded-lg bg-stone-100 lg:w-1/2">
              <img src={images[0]} alt={`${business.name} — foto principal`} className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
            </div>
            {images.length > 1 && (
              <div className="flex flex-col gap-2 lg:w-1/2">
                <div className="grid grid-cols-2 gap-2">
                  {images.slice(1, 3).map((src, i) => (
                    <div key={src + i} className="aspect-[3/2] overflow-hidden rounded-lg bg-stone-100">
                      <img src={src} alt={`${business.name} — foto ${i + 2}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                    </div>
                  ))}
                </div>
                {images.length > 3 && (
                  <div className="grid grid-cols-3 gap-2">
                    {images.slice(3, 6).map((src, i) => (
                      <div key={src + i} className="aspect-square overflow-hidden rounded-lg bg-stone-100">
                        <img src={src} alt={`${business.name} — foto ${i + 4}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* Tarjetas rápidas */}
        {(hours.enabled || wa || contact.phone) && (
          <section className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {hours.enabled && hours.schedule.length > 0 && <HoursCard hours={hours} />}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="flex h-32 flex-col justify-between rounded-xl bg-stone-100 p-4 transition hover:bg-stone-200">
                <span className="text-sm text-stone-600">WhatsApp</span>
                <span className="text-xl font-medium">Escribinos</span>
              </a>
            )}
            {contact.phone && (
              <a href={`tel:${contact.phone}`} className="flex h-32 flex-col justify-between rounded-xl bg-stone-100 p-4 transition hover:bg-stone-200">
                <span className="text-sm text-stone-600">Teléfono</span>
                <span className="text-xl font-medium">{contact.phone}</span>
              </a>
            )}
            {location.enabled && location.address && (
              <a href={mapsUrl(location.address)} target="_blank" rel="noopener noreferrer" className="flex h-32 flex-col justify-between rounded-xl bg-stone-100 p-4 transition hover:bg-stone-200">
                <span className="text-sm text-stone-600">Ubicación</span>
                <span className="font-medium">Cómo llegar →</span>
              </a>
            )}
          </section>
        )}

        {/* Sobre nosotros */}
        {business.description && (
          <section className="my-20 max-w-3xl">
            <h2 className="mb-4 text-3xl">{business.aboutTitle === "mi" ? "Sobre mí" : "Sobre nosotros"}</h2>
            <p className="whitespace-pre-line leading-relaxed text-stone-700">{business.description}</p>
          </section>
        )}

        {/* Productos / servicios */}
        {services.enabled && services.items.length > 0 && (
          <section className="my-20">
            <h2 className="mb-6 text-3xl">{services.title || "Lo que ofrecemos"}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {services.items.map((item, i) => (
                <div key={item.name + i} className="rounded-xl border border-stone-200 p-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-lg font-medium">{item.name}</h3>
                    {item.price && <span className="shrink-0 text-stone-600">{item.price}</span>}
                  </div>
                  {item.description && <p className="mt-2 text-sm text-stone-600">{item.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Testimonios (los carga el dueño; no son reseñas de Google) */}
        {testimonials.enabled && testimonials.items.length > 0 && (
          <section className="my-20">
            <h2 className="mb-6 text-3xl">Lo que dicen nuestros clientes</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {testimonials.items.map((t, i) => (
                <figure key={t.author + i} className="rounded-xl border border-stone-200 p-5">
                  {t.rating && (
                    <div className="mb-2 text-sm text-yellow-500" aria-label={`${t.rating} de 5`}>
                      {"★".repeat(t.rating)}
                      {"☆".repeat(5 - t.rating)}
                    </div>
                  )}
                  <blockquote className="text-stone-700">“{t.text}”</blockquote>
                  <figcaption className="mt-3 text-sm font-medium">{t.author}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Contacto */}
        <section className="my-20 flex flex-col gap-3">
          <h2 className="mb-2 text-3xl">Contacto</h2>
          {location.enabled && location.address && (
            <a href={mapsUrl(location.address)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:underline">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100"><PinIcon /></span>
              {location.address}
            </a>
          )}
          {contact.phone && (
            <a href={`tel:${contact.phone}`} className="flex items-center gap-3 hover:underline">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100"><PhoneIcon /></span>
              {contact.phone}
            </a>
          )}
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:underline">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100"><WhatsappIcon /></span>
              WhatsApp
            </a>
          )}
          {contact.email && (
            <a href={`mailto:${contact.email}`} className="flex items-center gap-3 hover:underline">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100"><MailIcon /></span>
              {contact.email}
            </a>
          )}
        </section>
      </main>

      <footer className="mx-auto flex max-w-7xl flex-col items-center gap-2 pb-4 text-center">
        <div className="w-full rounded-2xl bg-stone-100 px-6 py-8">
          <p className="text-2xl font-medium">{business.name}</p>
        </div>
        <Link href="/" className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-100 p-2 text-xs text-stone-500 hover:text-stone-800">
          <img src="/Logo-Autores-.webp" alt="" className="h-6 w-6" /> Hecho con Autores
        </Link>
      </footer>
    </div>
  )
}
