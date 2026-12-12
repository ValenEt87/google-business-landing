# Autores

Plataforma de [Alba Estudios](#) para que emprendimientos y marcas que recién arrancan tengan su web gratis: el dueño ingresa con Google, carga su información, elige un tema y publica.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 · NextAuth (Google) · Prisma 7 + PostgreSQL (Neon) · zod

## Cómo está armado

| Ruta | Qué es |
|---|---|
| `/` | Portada de Autores |
| `/login` | Ingreso con Google |
| `/panel` | Panel del dueño: crear y editar su web, publicar |
| `/panel/vista-previa` | Vista previa privada (aunque esté en borrador) |
| `/[slug]` | Web pública de cada negocio (renderizada en el servidor, con caché) |

- **Contenido:** cada sitio guarda su contenido en un JSON validado con zod → `src/lib/site-content.ts`. Panel, temas y (más adelante) la IA trabajan sobre esa misma estructura.
- **Temas:** `src/themes/`. Cada tema es un componente que recibe el contenido. Por ahora hay un tema provisorio, `base`. Para sumar uno nuevo, ver `src/themes/index.ts`.
- **Secciones:** fijas (portada, sobre nosotros, contacto) y opcionales que el dueño activa (galería, productos/servicios, horarios, ubicación, testimonios).

## Puesta en marcha (local)

1. Instalar dependencias: `npm install`
2. Copiar `.env.example` a `.env` y completar los valores (ver abajo).
3. Aplicar migraciones: `npm run db:migrate`
4. (Opcional) Cargar el sitio de ejemplo: `npm run db:seed` → `http://localhost:3000/crecia-bolleria`
5. Levantar: `npm run dev`

### Variables de entorno

| Variable | De dónde sale |
|---|---|
| `DATABASE_URL` | Neon → tu proyecto → Connection string |
| `NEXTAUTH_URL` | `http://localhost:3000` en local; la URL pública en producción |
| `NEXTAUTH_SECRET` | `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google Cloud Console → APIs y servicios → Credenciales |

### Google OAuth

En Google Cloud Console, en el cliente OAuth:
- **Orígenes autorizados:** `http://localhost:3000` (y la URL de producción)
- **URIs de redirección:** `http://localhost:3000/api/auth/callback/google` (y `https://TU-DOMINIO/api/auth/callback/google`)

Solo pedimos email y perfil, así que no hace falta verificar la app con Google.

## Scripts

| Script | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera el cliente de Prisma y compila |
| `npm run lint` / `npm run typecheck` | Chequeos de código |
| `npm run db:migrate` | Aplica las migraciones pendientes |
| `npm run db:seed` | Carga el sitio de ejemplo |
