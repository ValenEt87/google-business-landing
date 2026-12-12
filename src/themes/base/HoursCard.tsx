"use client"

// Versión adaptada de la tarjeta de horarios original (con modal).
// El estado "Abierto / Cerrado" se calcula en el navegador y en la zona horaria
// del negocio: la página se cachea, así que calcularlo en el servidor quedaría viejo.

import { useEffect, useState } from "react"
import { DAYS, DAY_LABELS, type Day, type SiteContent } from "@/lib/site-content"

type Hours = SiteContent["sections"]["hours"]

function toMinutes(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number)
  return h * 60 + m
}

function nowInZone(timezone: string): { day: Day; minutes: number } {
  const parts = new Intl.DateTimeFormat("es-AR", {
    timeZone: timezone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date())
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
  const day = get("weekday").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase() as Day
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) }
}

function status(hours: Hours): { open: boolean; until?: string } {
  const { day, minutes } = nowInZone(hours.timezone)
  const today = hours.schedule.filter((s) => s.day === day)
  for (const s of today) {
    const open = toMinutes(s.open)
    const close = toMinutes(s.close)
    // Soporta horarios que pasan la medianoche (ej: 20:00–02:00)
    const isOpen = close > open ? minutes >= open && minutes < close : minutes >= open || minutes < close
    if (isOpen) return { open: true, until: s.close }
  }
  return { open: false }
}

export default function HoursCard({ hours }: { hours: Hours }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [now, setNow] = useState<{ open: boolean; until?: string } | null>(null)
  const [today, setToday] = useState<Day | null>(null)

  useEffect(() => {
    const update = () => {
      setNow(status(hours))
      setToday(nowInZone(hours.timezone).day)
    }
    update()
    const id = setInterval(update, 60_000)
    return () => clearInterval(id)
  }, [hours])

  useEffect(() => {
    if (!modalOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setModalOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [modalOpen])

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className="flex h-full w-full flex-col justify-between rounded-xl bg-stone-100 p-4 text-left transition hover:bg-stone-200"
      >
        <span className="text-sm text-stone-600">Horario de atención</span>
        <span>
          <span className={`block text-xl font-medium ${now?.open ? "text-green-700" : "text-red-700"}`}>
            {now === null ? " " : now.open ? "Abierto" : "Cerrado"}
          </span>
          <span className="block text-xs text-stone-600">
            {now?.open && now.until ? `Cierra a las ${now.until}` : "Ver horarios"}
          </span>
        </span>
      </button>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={() => setModalOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Horario de atención"
            className="w-[90%] max-w-md rounded-xl bg-white shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-stone-200 p-5">
              <h2 className="text-xl">Horario de atención</h2>
              <button type="button" onClick={() => setModalOpen(false)} className="text-2xl leading-none text-stone-500 hover:text-stone-700" aria-label="Cerrar">
                ×
              </button>
            </div>
            <div className="space-y-3 p-5">
              {DAYS.map((day) => {
                const slots = hours.schedule.filter((s) => s.day === day)
                return (
                  <div key={day} className={`flex justify-between ${day === today ? "font-semibold text-green-700" : ""}`}>
                    <span>{DAY_LABELS[day]}</span>
                    <span className="text-stone-700">{slots.length ? slots.map((s) => `${s.open}–${s.close}`).join(", ") : "Cerrado"}</span>
                  </div>
                )
              })}
              {hours.note && <p className="pt-2 text-sm text-stone-500">{hours.note}</p>}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
