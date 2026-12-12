@AGENTS.md
# Autores — contexto para Claude Code

## Qué es
Autores es un producto de **Alba Estudios** (estudio de diseño y desarrollo web de Valentín). Permite que emprendimientos y marcas personales que recién arrancan tengan su web **gratis**: el dueño ingresa con Google, carga su información, elige un tema y publica en `/nombre-del-negocio`.

Diferencial frente a otros generadores de webs: **temas curados por un diseñador** + foco local (Argentina/LatAm: español rioplatense, WhatsApp primero). Más adelante se suma IA para generar y editar contenido.

**Decisiones tomadas (no reabrir sin preguntar):**
- Google Business **no** es la fuente de datos (API con acceso restringido, limita guardado y contenido derivado). Será, como mucho, un importador opcional en una etapa tardía.
- Login **solo con Google**, pidiendo únicamente email y perfil. Nunca pedir `business.manage` ni otros scopes sensibles.
- La IA **nunca genera código ni HTML**: devuelve datos con la forma de `SiteContent` (ver abajo) y los temas los dibujan.
- MVP: **un sitio por usuario**.
- Lanzamiento bajo el dominio de Alba Estudios usando **rutas** (`autores.<dominio-alba>/<slug>`), no subdominios comodín.

## Plan y etapas
El plan completo, con el estado de cada etapa y su prompt de arranque, está en **`docs/PLAN.md`**. Trabajar siempre una etapa a la vez.

## Forma de trabajo
1. Leer la etapa en `docs/PLAN.md` y armar un **plan** (modo plan) antes de tocar código.
2. Valentín revisa y aprueba el plan.
3. Trabajar en una **rama por etapa** (`etapa-N-nombre`).
4. Preguntar **solo las decisiones importantes**: diseño visible, cambios en el modelo de datos, costos o servicios nuevos, cualquier cosa difícil de deshacer. El resto, decidir con criterio y contarlo al final.
5. Antes de dar algo por terminado: `npm run typecheck`, `npm run lint` y `npm run build` sin errores, y probar el flujo en `npm run dev`.
6. Al terminar la etapa, actualizar su estado en `docs/PLAN.md`.

Valentín es diseñador y desarrollador web (WordPress/Elementor, Framer); no es especialista en Next.js. Explicar en lenguaje claro y anticipar problemas probables antes de que aparezcan.

## Stack
Next.js 16 (App Router) · React 19 · TypeScript estricto · Tailwind 4 · NextAuth 4 (Google) · Prisma 7 con `@prisma/adapter-pg` · PostgreSQL en Neon · zod 4.

- Prisma 7: config en `prisma.config.ts`, cliente generado en `src/generated/prisma` (importar desde `@/generated/prisma/client`, nunca desde `@prisma/client`).
- `next.config.ts` **no** ignora errores de tipos ni de lint. No volver a agregar `ignoreBuildErrors`.
- No usar `next/font/google` sin consultarlo (cada tema define sus fuentes; preferir fuentes autoalojadas).

## Arquitectura
| Ruta | Archivo | Qué hace |
|---|---|---|
| `/` | `src/app/page.tsx` | Portada de Autores (provisoria) |
| `/login` | `src/app/login/page.tsx` | Ingreso con Google |
| `/panel` | `src/app/panel/` | Editor del sitio (`SiteEditor.tsx`) + Server Actions (`actions.ts`) |
| `/panel/vista-previa` | `src/app/panel/vista-previa/page.tsx` | Vista previa privada |
| `/[slug]` | `src/app/[slug]/page.tsx` | Web pública: render en servidor, caché (ISR), metadatos y JSON-LD |

- **Contenido:** `src/lib/site-content.ts` define `siteContentSchema` (zod). Es la fuente de verdad que comparten panel, temas e IA. Si se agrega un campo: actualizar el schema, `emptySiteContent()`, el editor y los temas.
- **Secciones:** fijas (portada, sobre mí/nosotros, contacto) y opcionales con `enabled` (galería, servicios, horarios, ubicación, preguntas frecuentes, testimonios). Además: `brand.primaryColor`, `business.photo`, `business.modality`, `business.aboutTitle`.
- **Temas:** `src/themes/`. Registro en `src/themes/index.ts`; cada tema es un componente que recibe `{ content }`. `bienestar` es el tema principal (brief en `docs/temas/bienestar.md`); `base` es el provisorio anterior. El color principal se adapta con `src/lib/color.ts` (contraste automático).
- **Slugs:** `src/lib/slug.ts` (validación + palabras reservadas). Si se agrega una ruta nueva en `src/app/`, sumarla a `RESERVED_SLUGS`.
- **Auth:** `src/lib/auth.ts` (`authOptions`, `getCurrentUser()`). Toda Server Action verifica sesión y que el sitio sea del usuario.
- **Caché:** al guardar o publicar se llama `revalidatePath` para `/<slug>`.

## Convenciones
- Interfaz y textos en **español rioplatense** (voseo: "Creá", "Guardá").
- Comentarios en español, breves, explicando el porqué.
- Imágenes de los sitios: `<img>` (URLs arbitrarias de cada dueño), no `next/image`.
- Datos que el dueño no cargó → la sección no se muestra. Nunca inventar ni dejar datos de relleno visibles.
- Testimonios: los carga el dueño. No copiar reseñas de Google.

## Comandos
`npm run dev` · `npm run build` · `npm run typecheck` · `npm run lint` · `npm run db:migrate` (aplica migraciones) · `npx prisma migrate dev --name <nombre>` (crea una migración nueva en local) · `npm run db:seed` (sitio de ejemplo `/crecia-bolleria`).

Variables de entorno: ver `.env.example`. **Nunca** commitear `.env`.
