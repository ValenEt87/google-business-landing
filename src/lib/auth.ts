import type { NextAuthOptions } from "next-auth"
import { getServerSession } from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import { prisma } from "@/lib/prisma"

/**
 * Login solo con Google, pidiendo únicamente email y perfil.
 * No pedimos permisos de Google Business (`business.manage`): era un permiso sensible
 * que obligaba a verificar la app con Google y causaba el error OAuthCallback.
 * Tampoco guardamos ni exponemos el access token de Google.
 */
export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
  ],
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    async signIn({ user }) {
      if (!user.email) return false
      await prisma.user.upsert({
        where: { email: user.email },
        update: { name: user.name ?? null, image: user.image ?? null },
        create: { email: user.email, name: user.name ?? null, image: user.image ?? null },
      })
      return true
    },
    async jwt({ token, user }) {
      // En el primer login guardamos el id interno del usuario en el token.
      if (user?.email) {
        const dbUser = await prisma.user.findUnique({ where: { email: user.email }, select: { id: true } })
        if (dbUser) token.uid = dbUser.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user && typeof token.uid === "string") session.user.id = token.uid
      return session
    },
  },
}

/** Usuario logueado (o null), para usar en Server Components y Server Actions. */
export async function getCurrentUser() {
  const session = await getServerSession(authOptions)
  const id = session?.user?.id
  if (!id) return null
  return { id, email: session.user?.email ?? "", name: session.user?.name ?? "", image: session.user?.image ?? "" }
}
