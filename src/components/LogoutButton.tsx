"use client"

import { signOut } from "next-auth/react"

export default function LogoutButton() {
  return (
    <button onClick={() => signOut({ callbackUrl: "/" })} className="rounded-lg px-3 py-2 text-sm hover:bg-stone-100">
      Cerrar sesión
    </button>
  )
}
