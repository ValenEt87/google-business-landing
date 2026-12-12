import Link from "next/link"

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-semibold">Esta página no existe</h1>
      <p className="mt-3 text-stone-600">Puede que la dirección esté mal escrita o que el sitio todavía no esté publicado.</p>
      <Link href="/" className="mt-6 underline">
        Ir a Autores
      </Link>
    </main>
  )
}
