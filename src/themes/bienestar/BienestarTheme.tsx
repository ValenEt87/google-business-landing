// Tema "Bienestar" — profesionales y bienestar (psicólogos, terapeutas, coaches, estudios).
// Brief: docs/temas/bienestar.md · Profesional y confiable, sans redondeada, neutros cálidos,
// formas muy redondeadas, portada dividida, acción principal: pedir turno por WhatsApp.

import "@fontsource-variable/rubik"
import "@fontsource-variable/inter"
import "./bienestar.css"

import Link from "next/link"
import type { CSSProperties } from "react"
import { mix, onColor, readableOn } from "@/lib/color"
import { DAYS, DAY_LABELS, primaryActionHref, whatsappHref, type Day, type SiteContent } from "@/lib/site-content"
import { FacebookIcon, GlobeIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsappIcon } from "../base/icons"
import AbstractShape from "./AbstractShape"

const BG = "#F7F4EF"

function themeVars(primary: string): CSSProperties {
  return {
    "--tb-font-heading": '"Rubik Variable", ui-rounded, system-ui, sans-serif',
    "--tb-font-body": '"Inter Variable", system-ui, sans-serif',
    "--tb-bg": BG,
    "--tb-surface": "#EFE9E1",
    "--tb-border": "#E3DCD2",
    "--tb-ink": "#2B2724",
    "--tb-muted": "#6B635B",
    "--tb-warm-veil": "rgba(231, 214, 190, 0.18)",
    "--tb-primary": primary,
    "--tb-on-primary": onColor(primary),
    "--tb-primary-ink": readableOn(primary, BG),
    "--tb-primary-mid": mix(primary, BG, 0.45),
    "--tb-primary-soft": mix(primary, BG, 0.82),
    "--tb-primary-softer": mix(primary, BG, 0.9),
  } as CSSProperties
}

/** Agrupa días consecutivos con el mismo horario: "Lunes a jueves · 14:00–20:00" */
function groupSchedule(schedule: SiteContent["sections"]["hours"]["schedule"]) {
  const byDay = DAYS.map((day) => ({
    day,
    text: schedule
      .filter((s) => s.day === day)
      .sort((a, b) => a.open.localeCompare(b.open))
      .map((s) => `${s.open}–${s.close}`)
      .join(" y "),
  })).filter((d) => d.text)

  const groups: { days: Day[]; text: string }[] = []
  for (const d of byDay) {
    const last = groups.at(-1)
    const prevDay = last?.days.at(-1)
    const contiguous = prevDay && DAYS.indexOf(d.day) === DAYS.indexOf(prevDay) + 1
    if (last && contiguous && last.text === d.text) last.days.push(d.day)
    else groups.push({ days: [d.day], text: d.text })
  }

  return groups.map(({ days, text }) => {
    const first = DAY_LABELS[days[0]]
    const lastLabel = DAY_LABELS[days[days.length - 1]].toLowerCase()
    const label = days.length === 1 ? first : days.length === 2 ? `${first} y ${lastLabel}` : `${first} a ${lastLabel}`
    return { label, text }
  })
}

function mapsUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
}

function Arrow() {
  return (
    <svg className="tb-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function PrimaryButton({ href, whatsapp, children }: { href: string; whatsapp: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="tb-button inline-flex items-center gap-2.5 rounded-full bg-[var(--tb-primary)] px-6 py-3.5 font-medium text-[var(--tb-on-primary)] transition hover:brightness-95"
    >
      {whatsapp && <WhatsappIcon size={18} />}
      {children}
      <Arrow />
    </a>
  )
}

function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="tb-heading text-3xl md:text-4xl">
      {children}
    </h2>
  )
}

export default function BienestarTheme({ content }: { content: SiteContent }) {
  const { business, contact, sections, brand, cta } = content
  const { gallery, services, hours, location, faq, testimonials } = sections
  const solo = business.aboutTitle === "mi"
  // Acción principal (configurable en el panel): WhatsApp con mensaje armado o un link externo
  const wa = primaryActionHref(content)
  const ctaIsWhatsapp = !(cta.action === "link" && cta.url)
  const ctaLabel = cta.label
  const images = gallery.enabled ? gallery.images.slice(0, 4) : []
  const schedule = hours.enabled ? groupSchedule(hours.schedule) : []
  const modality = [business.modality.online && "Online", business.modality.presencial && "Presencial"].filter(Boolean) as string[]
  const socials = [
    contact.instagram && { href: contact.instagram, label: "Instagram", icon: <InstagramIcon size={18} /> },
    contact.facebook && { href: contact.facebook, label: "Facebook", icon: <FacebookIcon size={18} /> },
    contact.website && { href: contact.website, label: "Sitio web", icon: <GlobeIcon size={18} /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[]

  return (
    <div className="tb-root min-h-screen pb-24 md:pb-0" style={themeVars(brand.primaryColor)}>
      {/* Barra superior */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="tb-heading text-lg">{business.name}</span>
        {wa && (
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-[var(--tb-border)] px-5 py-2 text-sm font-medium transition hover:bg-[var(--tb-surface)] md:inline-flex"
          >
            {ctaLabel}
          </a>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* Portada dividida */}
        <section className="grid items-center gap-12 py-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:py-16">
          <div>
            {business.category && <p className="mb-4 text-[15px] text-[var(--tb-muted)]">{business.category}</p>}
            <h1 className="tb-heading text-5xl leading-[1.05] md:text-6xl">{business.name}</h1>
            {business.tagline && <p className="mt-6 max-w-md text-xl leading-relaxed text-[var(--tb-muted)]">{business.tagline}</p>}
            {modality.length > 0 && (
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Modalidad de atención">
                {modality.map((m) => (
                  <li key={m} className="inline-flex items-center gap-2 rounded-full bg-[var(--tb-surface)] px-4 py-1.5 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--tb-primary)]" aria-hidden="true" />
                    {m}
                    {m === "Presencial" && location.enabled && location.address ? ` · ${location.address}` : ""}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-9 flex flex-wrap items-center gap-5">
              {wa && <PrimaryButton href={wa} whatsapp={ctaIsWhatsapp}>{ctaLabel}</PrimaryButton>}
              {services.enabled && services.items.length > 0 && (
                <a href="#servicios" className="text-[15px] font-medium text-[var(--tb-primary-ink)] underline-offset-4 hover:underline">
                  Ver servicios
                </a>
              )}
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm md:max-w-none">
            <div className="tb-photo tb-arch aspect-[4/5]">
              {business.photo ? <img src={business.photo} alt={business.name} /> : <AbstractShape seed={business.name} />}
            </div>
          </div>
        </section>

        {/* Sobre mí / nosotros — las fotos de la galería acompañan acá, con contexto */}
        {(business.description || images.length > 0) && (
          <section className="grid gap-8 py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div>
              <SectionTitle>{solo ? "Sobre mí" : "Sobre nosotros"}</SectionTitle>
              {images.length > 0 && (
                <div className="mt-10 hidden grid-cols-2 gap-3 md:grid">
                  {images.map((src, i) => (
                    <div key={src + i} className="tb-photo aspect-[4/5] rounded-[28px]">
                      <img src={src} alt={`${business.name} — foto ${i + 1}`} loading="lazy" />
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              {business.description && (
                <p className="max-w-[62ch] whitespace-pre-line text-lg leading-[1.7] text-[var(--tb-ink)]/90">{business.description}</p>
              )}
              {images.length > 0 && (
                <div className="mt-10 grid grid-cols-2 gap-3 md:hidden">
                  {images.map((src, i) => (
                    <div key={src + i} className="tb-photo aspect-[4/5] rounded-[24px]">
                      <img src={src} alt={`${business.name} — foto ${i + 1}`} loading="lazy" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Servicios: numerados y accionables (cada uno lleva a consultar por WhatsApp con el servicio ya escrito) */}
        {services.enabled && services.items.length > 0 && (
          <section className="py-20" aria-labelledby="servicios">
            <SectionTitle id="servicios">{services.title || "Servicios"}</SectionTitle>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {services.items.map((item, i) => {
                const ask = whatsappHref(contact.whatsapp, `¡Hola! Quería consultar por: ${item.name}`)
                return (
                  <article
                    key={item.name + i}
                    className="group flex flex-col rounded-[32px] bg-[var(--tb-surface)] p-7 transition-colors duration-300 hover:bg-[var(--tb-primary-softer)] md:p-8"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="tb-heading text-sm tabular-nums text-[var(--tb-primary-ink)]">{String(i + 1).padStart(2, "0")}</span>
                      {item.price && (
                        <span className="rounded-full border border-[var(--tb-border)] bg-[var(--tb-bg)] px-3.5 py-1 text-sm">{item.price}</span>
                      )}
                    </div>
                    <h3 className="tb-heading mt-8 text-2xl leading-snug">{item.name}</h3>
                    {item.description && <p className="mt-3 leading-relaxed text-[var(--tb-muted)]">{item.description}</p>}
                    {ask && (
                      <a
                        href={ask}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tb-button mt-auto inline-flex items-center gap-2 self-start pt-8 text-[15px] font-medium text-[var(--tb-primary-ink)]"
                      >
                        Consultar <Arrow />
                      </a>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {/* Horarios y ubicación */}
        {(schedule.length > 0 || (location.enabled && location.address)) && (
          <section className="grid gap-4 py-20 md:grid-cols-2">
            {schedule.length > 0 && (
              <div className="rounded-[32px] border border-[var(--tb-border)] p-7 md:p-8">
                <h2 className="tb-heading text-2xl">Horarios</h2>
                <dl className="mt-6 space-y-3">
                  {schedule.map((g) => (
                    <div key={g.label} className="flex justify-between gap-4 border-b border-[var(--tb-border)] pb-3 last:border-0 last:pb-0">
                      <dt className="text-[var(--tb-muted)]">{g.label}</dt>
                      <dd className="font-medium tabular-nums">{g.text}</dd>
                    </div>
                  ))}
                </dl>
                {hours.note && <p className="mt-6 text-sm text-[var(--tb-muted)]">{hours.note}</p>}
              </div>
            )}
            {location.enabled && location.address && (
              <div className="flex flex-col justify-between rounded-[32px] border border-[var(--tb-border)] p-7 md:p-8">
                <div>
                  <h2 className="tb-heading text-2xl">Dónde atiendo{solo ? "" : "mos"}</h2>
                  <p className="mt-6 text-lg">{location.address}</p>
                  {business.modality.online && <p className="mt-2 text-[var(--tb-muted)]">También {solo ? "atiendo" : "atendemos"} online.</p>}
                </div>
                <a
                  href={mapsUrl(location.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tb-button mt-8 inline-flex items-center gap-2 self-start font-medium text-[var(--tb-primary-ink)]"
                >
                  Cómo llegar <Arrow />
                </a>
              </div>
            )}
          </section>
        )}

        {/* Testimonios (opcional, sobrios) */}
        {testimonials.enabled && testimonials.items.length > 0 && (
          <section className="py-20">
            <SectionTitle>Testimonios</SectionTitle>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {testimonials.items.map((t, i) => (
                <figure key={t.author + i} className="rounded-[32px] bg-[var(--tb-surface)] p-7 md:p-8">
                  <blockquote className="text-lg leading-relaxed">“{t.text}”</blockquote>
                  <figcaption className="mt-5 text-sm text-[var(--tb-muted)]">{t.author}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Preguntas frecuentes */}
        {faq.enabled && faq.items.length > 0 && (
          <section className="grid gap-8 py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <SectionTitle>Preguntas frecuentes</SectionTitle>
            <div className="space-y-3">
              {faq.items.map((item, i) => (
                <details key={item.question + i} className="tb-faq rounded-[24px] bg-[var(--tb-surface)] px-6 py-5">
                  <summary className="flex items-center justify-between gap-6 font-medium">
                    {item.question}
                    <span className="tb-faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--tb-bg)] text-lg" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 whitespace-pre-line leading-relaxed text-[var(--tb-muted)]">{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Cierre: llamado a la acción + contacto */}
        <section className="py-20">
          <div className="rounded-[48px] bg-[var(--tb-primary-soft)] px-8 py-14 text-center md:px-16 md:py-20">
            <h2 className="tb-heading mx-auto max-w-xl text-3xl md:text-5xl">{cta.title || "¿Querés pedir un turno?"}</h2>
            <p className="mx-auto mt-5 max-w-md text-lg text-[var(--tb-ink)]/75">
              {ctaIsWhatsapp
                ? `${solo ? "Escribime" : "Escribinos"}${contact.whatsapp ? " por WhatsApp" : ""} y coordinamos un horario.`
                : "Elegí el día y el horario que mejor te queden."}
            </p>
            {wa && (
              <div className="mt-9 flex justify-center">
                <PrimaryButton href={wa} whatsapp={ctaIsWhatsapp}>
                  {ctaLabel}
                </PrimaryButton>
              </div>
            )}
          </div>

          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-col gap-3 text-[15px] md:flex-row md:gap-8">
              {location.enabled && location.address && (
                <li>
                  <a href={mapsUrl(location.address)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
                    <PinIcon size={16} /> {location.address}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li>
                  <a href={`tel:${contact.phone}`} className="inline-flex items-center gap-2 hover:underline">
                    <PhoneIcon size={16} /> {contact.phone}
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 hover:underline">
                    <MailIcon size={16} /> {contact.email}
                  </a>
                </li>
              )}
            </ul>
            {socials.length > 0 && (
              <div className="flex gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--tb-surface)] transition hover:bg-[var(--tb-border)]"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 border-t border-[var(--tb-border)] px-6 py-8 text-sm text-[var(--tb-muted)] md:flex-row">
        <span>{business.name}</span>
        <Link href="/" className="hover:text-[var(--tb-ink)]">
          Hecho con Autores
        </Link>
      </footer>

      {/* Botón flotante de WhatsApp (solo celular) */}
      {wa && (
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-center gap-2.5 rounded-full bg-[var(--tb-primary)] py-4 font-medium text-[var(--tb-on-primary)] shadow-[0_10px_30px_-10px_rgba(43,39,36,0.45)] md:hidden"
        >
          {ctaIsWhatsapp && <WhatsappIcon size={18} />} {ctaLabel}
        </a>
      )}
    </div>
  )
}
