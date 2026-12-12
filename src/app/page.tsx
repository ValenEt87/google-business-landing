import Link from "next/link"
import { getCurrentUser } from "@/lib/auth"

// Portada provisoria de Autores. Se rediseña junto con los temas.
export default async function Home() {
  const user = await getCurrentUser()

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
      <img src="/Logo-Autores-.webp" alt="" className="mb-8 h-14 w-14" />
      <h1 className="max-w-2xl text-5xl font-semibold tracking-tight">Tu web, gratis y en minutos.</h1>
      <p className="mt-4 max-w-xl text-lg text-stone-600">
        Para emprendimientos y marcas que recién arrancan. Cargá tu información, elegí un diseño y publicá.
      </p>
      <Link href={user ? "/panel" : "/login"} className="mt-8 rounded-full bg-stone-900 px-8 py-3 font-medium text-white hover:bg-stone-700">
        {user ? "Ir a mi panel" : "Crear mi web"}
      </Link>
      <p className="mt-16 text-xs text-stone-400">Un proyecto de Alba Estudios</p>
    </main>
  )
}
