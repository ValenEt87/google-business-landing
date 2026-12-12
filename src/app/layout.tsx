import "./globals.css"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Autores · Tu web gratis",
  description: "Creá la web de tu emprendimiento gratis y en minutos. Un proyecto de Alba Estudios.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
