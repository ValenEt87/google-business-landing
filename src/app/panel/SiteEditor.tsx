"use client"

import Link from "next/link"
import { useState, useTransition } from "react"
import { onColor } from "@/lib/color"
import { DAYS, DAY_LABELS, type Day, type SiteContent } from "@/lib/site-content"
import { saveSite, setPublished } from "./actions"

type Props = {
  site: { id: string; slug: string; theme: string; published: boolean; content: SiteContent }
  themes: { id: string; name: string; palette: { name: string; value: string }[] }[]
  host: string
}

type Sections = SiteContent["sections"]

// ---------- piezas de UI ----------

const inputClass = "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 outline-none focus:border-stone-900"

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className="font-medium text-stone-800">{label}</span>
      {children}
      {hint && <span className="text-xs text-stone-500">{hint}</span>}
    </label>
  )
}

function Card({ title, description, children, toggle }: { title: string; description?: string; children: React.ReactNode; toggle?: React.ReactNode }) {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          {description && <p className="text-sm text-stone-500">{description}</p>}
        </div>
        {toggle}
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  )
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm text-stone-600">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-stone-900" />
      {checked ? "Visible" : "Oculta"}
    </label>
  )
}

function RemoveButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="self-start rounded-lg px-3 py-2 text-sm text-red-700 hover:bg-red-50" aria-label="Quitar">
      Quitar
    </button>
  )
}

function AddButton({ onClick, children, disabled }: { onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="self-start rounded-lg border border-dashed border-stone-400 px-4 py-2 text-sm hover:bg-stone-50 disabled:opacity-40">
      {children}
    </button>
  )
}

// ---------- editor ----------

export default function SiteEditor({ site, themes, host }: Props) {
  const [content, setContent] = useState<SiteContent>(site.content)
  const [slug, setSlug] = useState(site.slug)
  const [savedSlug, setSavedSlug] = useState(site.slug)
  const [theme, setTheme] = useState(site.theme)
  const [published, setPublishedState] = useState(site.published)
  const [dirty, setDirty] = useState(false)
  const [notice, setNotice] = useState<{ type: "ok" | "error"; text: string } | null>(null)
  const [pending, startTransition] = useTransition()

  const markDirty = () => {
    setDirty(true)
    setNotice(null)
  }
  const update = (fn: (c: SiteContent) => SiteContent) => {
    setContent(fn)
    markDirty()
  }
  const setBusiness = (patch: Partial<SiteContent["business"]>) => update((c) => ({ ...c, business: { ...c.business, ...patch } }))
  const setContact = (patch: Partial<SiteContent["contact"]>) => update((c) => ({ ...c, contact: { ...c.contact, ...patch } }))
  const setSection = <K extends keyof Sections>(key: K, patch: Partial<Sections[K]>) =>
    update((c) => ({ ...c, sections: { ...c.sections, [key]: { ...c.sections[key], ...patch } } }))

  const { gallery, services, hours, location, testimonials } = content.sections

  function save() {
    startTransition(async () => {
      const res = await saveSite({ siteId: site.id, slug, theme, content })
      if (res.ok) {
        setDirty(false)
        setSavedSlug(slug.trim().toLowerCase())
        setNotice({ type: "ok", text: res.message ?? "Guardado" })
      } else {
        setNotice({ type: "error", text: res.error })
      }
    })
  }

  function togglePublished() {
    startTransition(async () => {
      const res = await setPublished({ siteId: site.id, published: !published })
      if (res.ok) {
        setPublishedState(!published)
        setNotice({ type: "ok", text: res.message ?? "" })
      } else {
        setNotice({ type: "error", text: res.error })
      }
    })
  }

  return (
    <div className="flex flex-col gap-6 pb-28">
      {/* Estado y dirección */}
      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-stone-500">Tu web</p>
            <h1 className="text-2xl font-semibold">{content.business.name || "Sin nombre"}</h1>
            <p className={`mt-1 text-sm ${published ? "text-green-700" : "text-stone-500"}`}>
              {published ? "● Publicada" : "○ Borrador (todavía no es pública)"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/panel/vista-previa" className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:bg-stone-50">
              Vista previa
            </Link>
            {published && (
              <a href={`/${savedSlug}`} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-stone-300 px-4 py-2 text-sm hover:bg-stone-50">
                Ver web pública
              </a>
            )}
            <button
              type="button"
              onClick={togglePublished}
              disabled={pending || dirty}
              title={dirty ? "Guardá los cambios antes de publicar" : undefined}
              className="rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700 disabled:opacity-40"
            >
              {published ? "Pasar a borrador" : "Publicar"}
            </button>
          </div>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label="Dirección de tu web" hint="Letras minúsculas, números y guiones.">
            <div className="flex items-center rounded-lg border border-stone-300 bg-white focus-within:border-stone-900">
              <span className="truncate pl-3 text-sm text-stone-400">{host}/</span>
              <input
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))
                  markDirty()
                }}
                className="w-full rounded-r-lg px-1 py-2 outline-none"
              />
            </div>
          </Field>
          <Field label="Tema">
            <select
              value={theme}
              onChange={(e) => {
                setTheme(e.target.value)
                markDirty()
              }}
              className={inputClass}
            >
              {themes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Color principal" hint="Elegí uno de los colores pensados para el tema, u otro si tenés el de tu marca.">
            {(themes.find((t) => t.id === theme)?.palette.length ?? 0) > 0 && (
              <div className="mb-2 flex flex-wrap gap-2">
                {themes
                  .find((t) => t.id === theme)
                  ?.palette.map((c) => {
                    const selected = content.brand.primaryColor.toUpperCase() === c.value.toUpperCase()
                    return (
                      <button
                        key={c.value}
                        type="button"
                        title={c.name}
                        aria-label={`Color ${c.name}`}
                        aria-pressed={selected}
                        onClick={() => update((ct) => ({ ...ct, brand: { primaryColor: c.value.toUpperCase() } }))}
                        className={`h-9 w-9 rounded-full border-2 transition ${selected ? "border-stone-900 ring-2 ring-white ring-inset" : "border-transparent hover:scale-105"}`}
                        style={{ background: c.value }}
                      />
                    )
                  })}
              </div>
            )}
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={content.brand.primaryColor}
                onChange={(e) => update((c) => ({ ...c, brand: { primaryColor: e.target.value.toUpperCase() } }))}
                className="h-10 w-14 cursor-pointer rounded-lg border border-stone-300 bg-white p-1"
                aria-label="Elegir color principal"
              />
              <input
                value={content.brand.primaryColor}
                onChange={(e) => {
                  const v = e.target.value.trim()
                  if (/^#[0-9a-fA-F]{0,6}$/.test(v)) update((c) => ({ ...c, brand: { primaryColor: v.toUpperCase() } }))
                }}
                className={`${inputClass} w-32 font-mono`}
                maxLength={7}
              />
              {/^#[0-9A-F]{6}$/.test(content.brand.primaryColor) && (
                <span
                  className="rounded-full px-4 py-2 text-sm font-medium"
                  style={{ background: content.brand.primaryColor, color: onColor(content.brand.primaryColor) }}
                >
                  {content.cta.label || "Pedir turno"}
                </span>
              )}
            </div>
          </Field>
        </div>
      </section>

      {/* Negocio */}
      <Card title="Tu negocio" description="Portada y sección “Sobre nosotros”.">
        <Field label="Nombre *">
          <input value={content.business.name} onChange={(e) => setBusiness({ name: e.target.value })} maxLength={80} className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Rubro" hint="Ej: Cafetería, Psicóloga, Tienda de ropa">
            <input value={content.business.category} onChange={(e) => setBusiness({ category: e.target.value })} maxLength={60} className={inputClass} />
          </Field>
          <Field label="Frase corta" hint="Lo que te define en una línea">
            <input value={content.business.tagline} onChange={(e) => setBusiness({ tagline: e.target.value })} maxLength={140} className={inputClass} />
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Foto principal" hint="Link a una foto tuya o de tu espacio. Si no tenés, se muestra una forma con tu color.">
            <input value={content.business.photo} placeholder="https://..." onChange={(e) => setBusiness({ photo: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Modalidad de atención">
            <div className="flex gap-6 py-2">
              {(["online", "presencial"] as const).map((m) => (
                <label key={m} className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={content.business.modality[m]}
                    onChange={(e) => setBusiness({ modality: { ...content.business.modality, [m]: e.target.checked } })}
                    className="h-4 w-4 accent-stone-900"
                  />
                  {m === "online" ? "Online" : "Presencial"}
                </label>
              ))}
            </div>
          </Field>
        </div>
        <Field label="¿Trabajás solo o en equipo?" hint="Define si la sección se llama “Sobre mí” o “Sobre nosotros”.">
          <select
            value={content.business.aboutTitle}
            onChange={(e) => setBusiness({ aboutTitle: e.target.value as "mi" | "nosotros" })}
            className={`${inputClass} sm:w-72`}
          >
            <option value="mi">Solo/a → “Sobre mí”</option>
            <option value="nosotros">En equipo → “Sobre nosotros”</option>
          </select>
        </Field>
        <Field label={content.business.aboutTitle === "mi" ? "Sobre mí" : "Sobre nosotros"}>
          <textarea value={content.business.description} onChange={(e) => setBusiness({ description: e.target.value })} maxLength={1500} rows={5} className={inputClass} />
        </Field>
      </Card>

      {/* Contacto */}
      <Card title="Contacto y redes">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="WhatsApp" hint="Con código de país, solo números. Ej: 5491122334455">
            <input value={content.contact.whatsapp} onChange={(e) => setContact({ whatsapp: e.target.value.replace(/\D/g, "") })} inputMode="numeric" className={inputClass} />
          </Field>
          <Field label="Teléfono">
            <input value={content.contact.phone} onChange={(e) => setContact({ phone: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Email">
            <input type="email" value={content.contact.email} onChange={(e) => setContact({ email: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Instagram" hint="Link completo, ej: https://instagram.com/tu-cuenta">
            <input value={content.contact.instagram} onChange={(e) => setContact({ instagram: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Facebook">
            <input value={content.contact.facebook} onChange={(e) => setContact({ facebook: e.target.value })} className={inputClass} />
          </Field>
          <Field label="Otro sitio web">
            <input value={content.contact.website} onChange={(e) => setContact({ website: e.target.value })} className={inputClass} />
          </Field>
        </div>
      </Card>

      {/* Botón principal */}
      <Card title="Botón principal" description="El botón que más se ve en tu web: en la portada, al final y en celular.">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Texto del botón" hint="Ej: Pedir turno, Reservar, Consultar">
            <input
              value={content.cta.label}
              maxLength={30}
              onChange={(e) => update((c) => ({ ...c, cta: { ...c.cta, label: e.target.value } }))}
              className={inputClass}
            />
          </Field>
          <Field label="¿Qué hace?">
            <select
              value={content.cta.action}
              onChange={(e) => update((c) => ({ ...c, cta: { ...c.cta, action: e.target.value as "whatsapp" | "link" } }))}
              className={inputClass}
            >
              <option value="whatsapp">Abre WhatsApp</option>
              <option value="link">Abre un link (agenda online, formulario…)</option>
            </select>
          </Field>
        </div>
        {content.cta.action === "whatsapp" ? (
          <Field label="Mensaje que se escribe solo (opcional)" hint="Así la persona no arranca de cero. Ej: ¡Hola! Quería pedir un turno.">
            <input
              value={content.cta.message}
              maxLength={200}
              onChange={(e) => update((c) => ({ ...c, cta: { ...c.cta, message: e.target.value } }))}
              className={inputClass}
            />
            {!content.contact.whatsapp && <span className="text-xs text-red-700">Cargá tu número de WhatsApp en “Contacto y redes”.</span>}
          </Field>
        ) : (
          <Field label="Link" hint="Ej: tu Calendly, Google Calendar o un formulario.">
            <input
              value={content.cta.url}
              placeholder="https://..."
              onChange={(e) => update((c) => ({ ...c, cta: { ...c.cta, url: e.target.value } }))}
              className={inputClass}
            />
          </Field>
        )}
        <Field label="Título del cierre (opcional)" hint="La frase grande al final de la web. Por defecto: ¿Querés pedir un turno?">
          <input
            value={content.cta.title}
            maxLength={80}
            onChange={(e) => update((c) => ({ ...c, cta: { ...c.cta, title: e.target.value } }))}
            className={inputClass}
          />
        </Field>
      </Card>

      {/* Galería */}
      <Card
        title="Galería"
        description="Fotos tuyas o de tu espacio. En el tema Bienestar se muestran hasta 4, junto a “Sobre mí”. Por ahora, pegá links de imágenes."
        toggle={<Toggle checked={gallery.enabled} onChange={(enabled) => setSection("gallery", { enabled })} />}
      >
        {gallery.images.map((url, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={url}
              placeholder="https://..."
              onChange={(e) => setSection("gallery", { images: gallery.images.map((u, j) => (j === i ? e.target.value : u)) })}
              className={inputClass}
            />
            <RemoveButton onClick={() => setSection("gallery", { images: gallery.images.filter((_, j) => j !== i) })} />
          </div>
        ))}
        <AddButton disabled={gallery.images.length >= 12} onClick={() => setSection("gallery", { images: [...gallery.images, ""] })}>
          + Agregar imagen
        </AddButton>
      </Card>

      {/* Servicios */}
      <Card
        title="Productos o servicios"
        toggle={<Toggle checked={services.enabled} onChange={(enabled) => setSection("services", { enabled })} />}
      >
        <Field label="Título de la sección" hint="Ej: Nuestra carta, Servicios, Lo que ofrecemos">
          <input value={services.title} onChange={(e) => setSection("services", { title: e.target.value })} maxLength={60} className={inputClass} />
        </Field>
        {services.items.map((item, i) => {
          const setItem = (patch: Partial<typeof item>) =>
            setSection("services", { items: services.items.map((it, j) => (j === i ? { ...it, ...patch } : it)) })
          return (
            <div key={i} className="grid gap-2 rounded-xl border border-stone-200 p-3 sm:grid-cols-[1fr_1fr_8rem_auto]">
              <input value={item.name} placeholder="Nombre" onChange={(e) => setItem({ name: e.target.value })} className={inputClass} />
              <input value={item.description} placeholder="Descripción (opcional)" onChange={(e) => setItem({ description: e.target.value })} className={inputClass} />
              <input value={item.price} placeholder="Precio" onChange={(e) => setItem({ price: e.target.value })} className={inputClass} />
              <RemoveButton onClick={() => setSection("services", { items: services.items.filter((_, j) => j !== i) })} />
            </div>
          )
        })}
        <AddButton disabled={services.items.length >= 30} onClick={() => setSection("services", { items: [...services.items, { name: "", description: "", price: "" }] })}>
          + Agregar
        </AddButton>
      </Card>

      {/* Horarios */}
      <Card
        title="Horarios"
        description="Podés cargar más de un horario por día (ej: mañana y tarde)."
        toggle={<Toggle checked={hours.enabled} onChange={(enabled) => setSection("hours", { enabled })} />}
      >
        {hours.schedule.map((slot, i) => {
          const setSlot = (patch: Partial<typeof slot>) =>
            setSection("hours", { schedule: hours.schedule.map((s, j) => (j === i ? { ...s, ...patch } : s)) })
          return (
            <div key={i} className="flex flex-wrap items-center gap-2">
              <select value={slot.day} onChange={(e) => setSlot({ day: e.target.value as Day })} className={`${inputClass} w-auto`}>
                {DAYS.map((d) => (
                  <option key={d} value={d}>
                    {DAY_LABELS[d]}
                  </option>
                ))}
              </select>
              <input type="time" value={slot.open} onChange={(e) => setSlot({ open: e.target.value })} className={`${inputClass} w-auto`} />
              <span className="text-stone-500">a</span>
              <input type="time" value={slot.close} onChange={(e) => setSlot({ close: e.target.value })} className={`${inputClass} w-auto`} />
              <RemoveButton onClick={() => setSection("hours", { schedule: hours.schedule.filter((_, j) => j !== i) })} />
            </div>
          )
        })}
        <AddButton
          disabled={hours.schedule.length >= 14}
          onClick={() => {
            const last = hours.schedule.at(-1)
            const nextDay = last ? DAYS[(DAYS.indexOf(last.day) + 1) % 7] : "lunes"
            setSection("hours", { schedule: [...hours.schedule, { day: nextDay, open: last?.open ?? "09:00", close: last?.close ?? "18:00" }] })
          }}
        >
          + Agregar horario
        </AddButton>
        <Field label="Aclaración (opcional)" hint="Ej: Feriados cerrado">
          <input value={hours.note} onChange={(e) => setSection("hours", { note: e.target.value })} maxLength={200} className={inputClass} />
        </Field>
      </Card>

      {/* Ubicación */}
      <Card
        title="Ubicación"
        description="Si no tenés local a la calle, dejala oculta."
        toggle={<Toggle checked={location.enabled} onChange={(enabled) => setSection("location", { enabled })} />}
      >
        <Field label="Dirección">
          <input value={location.address} onChange={(e) => setSection("location", { address: e.target.value })} maxLength={200} className={inputClass} />
        </Field>
      </Card>

      {/* Preguntas frecuentes */}
      <Card
        title="Preguntas frecuentes"
        description="Las dudas que más te hacen: duración, pagos, cómo es la primera vez…"
        toggle={<Toggle checked={content.sections.faq.enabled} onChange={(enabled) => setSection("faq", { enabled })} />}
      >
        {content.sections.faq.items.map((item, i) => {
          const items = content.sections.faq.items
          const setItem = (patch: Partial<typeof item>) => setSection("faq", { items: items.map((it, j) => (j === i ? { ...it, ...patch } : it)) })
          return (
            <div key={i} className="grid gap-2 rounded-xl border border-stone-200 p-3">
              <div className="flex gap-2">
                <input value={item.question} placeholder="Pregunta" onChange={(e) => setItem({ question: e.target.value })} className={inputClass} />
                <RemoveButton onClick={() => setSection("faq", { items: items.filter((_, j) => j !== i) })} />
              </div>
              <textarea value={item.answer} placeholder="Respuesta" rows={2} onChange={(e) => setItem({ answer: e.target.value })} className={inputClass} />
            </div>
          )
        })}
        <AddButton
          disabled={content.sections.faq.items.length >= 15}
          onClick={() => setSection("faq", { items: [...content.sections.faq.items, { question: "", answer: "" }] })}
        >
          + Agregar pregunta
        </AddButton>
      </Card>

      {/* Testimonios */}
      <Card
        title="Testimonios"
        description="Opiniones de tus clientes, cargadas por vos."
        toggle={<Toggle checked={testimonials.enabled} onChange={(enabled) => setSection("testimonials", { enabled })} />}
      >
        {testimonials.items.map((t, i) => {
          const setItem = (patch: Partial<typeof t>) =>
            setSection("testimonials", { items: testimonials.items.map((it, j) => (j === i ? { ...it, ...patch } : it)) })
          return (
            <div key={i} className="grid gap-2 rounded-xl border border-stone-200 p-3">
              <div className="flex flex-wrap gap-2">
                <input value={t.author} placeholder="Nombre" onChange={(e) => setItem({ author: e.target.value })} className={`${inputClass} flex-1`} />
                <select
                  value={t.rating ?? ""}
                  onChange={(e) => setItem({ rating: e.target.value ? Number(e.target.value) : undefined })}
                  className={`${inputClass} w-auto`}
                >
                  <option value="">Sin estrellas</option>
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {"★".repeat(n)}
                    </option>
                  ))}
                </select>
                <RemoveButton onClick={() => setSection("testimonials", { items: testimonials.items.filter((_, j) => j !== i) })} />
              </div>
              <textarea value={t.text} placeholder="Qué dijo" rows={2} onChange={(e) => setItem({ text: e.target.value })} className={inputClass} />
            </div>
          )
        })}
        <AddButton disabled={testimonials.items.length >= 12} onClick={() => setSection("testimonials", { items: [...testimonials.items, { author: "", text: "" }] })}>
          + Agregar testimonio
        </AddButton>
      </Card>

      {/* Barra de guardado */}
      <div className="fixed inset-x-0 bottom-0 border-t border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3">
          <p className={`text-sm ${notice?.type === "error" ? "text-red-700" : "text-stone-600"}`} role="status">
            {notice?.text ?? (dirty ? "Tenés cambios sin guardar" : "Todo guardado")}
          </p>
          <button
            type="button"
            onClick={save}
            disabled={pending || !dirty}
            className="rounded-lg bg-stone-900 px-6 py-2 font-medium text-white hover:bg-stone-700 disabled:opacity-40"
          >
            {pending ? "Guardando…" : "Guardar cambios"}
          </button>
        </div>
      </div>
    </div>
  )
}
