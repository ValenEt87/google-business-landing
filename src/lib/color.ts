/**
 * Utilidades de color para que el color principal que elige el dueño
 * siempre quede legible, sea claro u oscuro.
 * Contraste según WCAG: 4.5:1 para texto normal.
 */

type RGB = [number, number, number]

export function hexToRgb(hex: string): RGB {
  const n = parseInt(hex.replace("#", ""), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function rgbToHex([r, g, b]: RGB): string {
  return "#" + [r, g, b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("")
}

function luminance([r, g, b]: RGB): number {
  const lin = (v: number) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

export function contrast(a: string, b: string): number {
  const la = luminance(hexToRgb(a))
  const lb = luminance(hexToRgb(b))
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
}

/** Mezcla dos colores: amount = 0 → a, 1 → b */
export function mix(a: string, b: string, amount: number): string {
  const ca = hexToRgb(a)
  const cb = hexToRgb(b)
  return rgbToHex([0, 1, 2].map((i) => ca[i] + (cb[i] - ca[i]) * amount) as RGB)
}

/** Texto que va encima del color (botones): el claro o el oscuro, el que más contraste dé. */
export function onColor(color: string, light = "#FFFFFF", dark = "#2B2724"): string {
  return contrast(color, light) >= contrast(color, dark) ? light : dark
}

/**
 * Versión del color apta para usar como texto sobre el fondo:
 * si no llega a 4.5:1, la oscurece (o aclara, en fondos oscuros) de a poco hasta llegar.
 */
export function readableOn(color: string, background: string, min = 4.5): string {
  if (contrast(color, background) >= min) return color
  const target = luminance(hexToRgb(background)) > 0.5 ? "#000000" : "#FFFFFF"
  for (let t = 0.05; t <= 1; t += 0.05) {
    const candidate = mix(color, target, t)
    if (contrast(candidate, background) >= min) return candidate
  }
  return target
}
