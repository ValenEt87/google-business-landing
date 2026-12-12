import type { Metadata } from "next"
import { redirect } from "next/navigation"
import GoogleSignInButton from "@/components/GoogleSignInButton"
import { getCurrentUser } from "@/lib/auth"

export const metadata: Metadata = { title: "Ingresar · Autores" }

const ERRORS: Record<string, string> = {
  OAuthCallback: "No pudimos completar el ingreso con Google. Probá de nuevo.",
  AccessDenied: "Se canceló el ingreso o no tenés acceso.",
  Default: "Algo salió mal al ingresar. Probá de nuevo.",
}

// Mismo diseño de pantalla dividida que la versión anterior.
// La imagen de Pinterest se reemplazó por un fondo propio (no dependemos de sitios externos).
export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await getCurrentUser()) redirect("/panel")
  const { error } = await searchParams

  return (
    <div className="flex min-h-screen">
      <div className="flex w-full flex-col items-center justify-center bg-white p-10 md:w-1/2">
        <div className="flex w-full max-w-sm flex-col items-center text-center">
          <img src="/Logo-Autores-.webp" alt="Autores" className="mb-6 h-12 w-12" />
          <h1 className="mb-2 text-4xl font-bold">¡Bienvenido!</h1>
          <p className="mb-6 text-stone-500">Ingresá con tu cuenta de Google para crear o editar tu web.</p>
          <GoogleSignInButton />
          {error && <p className="mt-4 text-sm text-red-700">{ERRORS[error] ?? ERRORS.Default}</p>}
          <p className="mt-6 text-xs text-stone-500">Es gratis. Si es tu primera vez, se crea tu cuenta automáticamente.</p>
        </div>
      </div>
      <div className="hidden md:block md:w-1/2" aria-hidden="true">
        <div className="h-full w-full rounded-l-3xl bg-[radial-gradient(circle_at_30%_20%,#e7e5e4,transparent_50%),radial-gradient(circle_at_80%_70%,#d6d3d1,transparent_45%),linear-gradient(135deg,#f5f5f4,#a8a29e)]" />
      </div>
    </div>
  )
}
