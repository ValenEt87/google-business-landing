import type { ComponentType } from "react"
import type { SiteContent } from "@/lib/site-content"
import BaseTheme from "./base/BaseTheme"
import BienestarTheme from "./bienestar/BienestarTheme"

/**
 * Registro de temas. Cada tema es un componente que recibe el mismo `content`.
 * Para sumar un tema nuevo (ej. "calido", "sereno", "vibrante"):
 * 1. crear src/themes/<id>/<Nombre>Theme.tsx
 * 2. agregarlo acá.
 */
export type Theme = {
  id: string
  name: string
  description: string
  component: ComponentType<{ content: SiteContent }>
}

export const THEMES: Record<string, Theme> = {
  bienestar: {
    id: "bienestar",
    name: "Bienestar",
    description: "Para profesionales y bienestar: cercano, claro y confiable.",
    component: BienestarTheme,
  },
  base: {
    id: "base",
    name: "Base (provisorio)",
    description: "Tema de transición basado en el diseño anterior.",
    component: BaseTheme,
  },
}

// Tema para sitios nuevos y para temas que ya no existan
export const DEFAULT_THEME = "bienestar"

export function getTheme(id: string): Theme {
  return THEMES[id] ?? THEMES[DEFAULT_THEME]
}
