# Autores — plan por etapas

Cada etapa se trabaja por separado: plan → aprobación → rama → ejecución → revisión → merge.
Para arrancar una etapa en Claude Code, copiá su **prompt de arranque**.

**Métrica de validación:** a los 3 meses del lanzamiento, 10 negocios reales usando Autores. Si no se cumple, el proyecto queda como pieza de portfolio de Alba Estudios.

| # | Etapa | Estado |
|---|---|---|
| 1 | Base técnica | ✅ Hecha (PR #1) |
| 2 | Primer tema: profesionales y bienestar | ✅ Hecha (PR #4) — quedan ideas abiertas |
| 3 | Subida de imágenes | Pendiente |
| 4 | Lanzamiento (deploy, dominio, legales) | Pendiente |
| 5 | Validación con negocios reales | Pendiente |
| 6 | IA: generar el contenido | Pendiente |
| 7 | IA: edición por chat + extras | Pendiente |
| 8 | Importar desde Google (opcional) | A evaluar |

---

## Etapa 1 — Base técnica ✅
Next 16 + Prisma 7 + login simple con Google, modelo `Site` (slug, estado, tema, contenido JSON validado con zod), página pública con caché y SEO, panel de edición, tema provisorio `base`, seed de ejemplo. Detalle en el PR #1.

---

## Etapa 2 — Primer tema: profesionales y bienestar

**Brief de diseño completo:** [`docs/temas/bienestar.md`](temas/bienestar.md) (decisiones, tipografías, colores, estructura por sección y cambios de datos).

**Decisiones ya tomadas:**
- Se lanza con **1 tema muy bien hecho** (id `bienestar`). Rubro: **profesionales y bienestar** (psicólogos, terapeutas, coaches, estudios).
- Los temas futuros comparten **la misma estructura** y cambian el estilo (tipografía, colores, detalles).
- El dueño personaliza **tema + color principal**.
- Profesional y confiable · sans redondeada · portada dividida texto + foto · acción principal WhatsApp · neutros cálidos · formas muy redondeadas · sin foto → forma abstracta con el color principal.

**Estado:** ✅ implementado (PR #4) y aprobado por Valentín. Incluye botón principal configurable (texto + WhatsApp con mensaje o link), servicios numerados con "Consultar", fotos junto a "Sobre mí" y paleta curada de 6 colores.

**Ideas abiertas (retomar más adelante):**
- Servicios: a Valentín todavía no lo termina de convencer. Idea a explorar: fondo con color dinámico por tarjeta (variaciones del color principal).
- Selector de tema con miniatura (no urgente mientras haya un solo tema).

**Alcance:**
- Implementar el tema replicando el diseño con fidelidad.
- Sistema de estilos por tema con variables CSS (tipografía, colores, radios, espaciados), para que los temas siguientes sean "otra configuración" sobre la misma estructura.
- Cambios en `SiteContent` (schema, `emptySiteContent()`, editor, tema `base` y migración de los sitios guardados): `primaryColor`, imagen de portada, modalidad (`online`/`presencial`), título "Sobre mí / Sobre nosotros" y sección opcional `faq`.
- **Color principal** con chequeo automático de contraste para que el texto siga siendo legible.
- Fuentes autoalojadas.
- Selector de tema en el panel con miniatura.
- Botón flotante de WhatsApp en celular.

**Listo cuando:** el tema se ve igual al diseño en escritorio y celular, funciona con secciones vacías u ocultas, y cambiar el color principal no rompe la legibilidad.

**Prompt de arranque:**
> Leé CLAUDE.md y la Etapa 2 de docs/PLAN.md. Te paso el diseño del tema "profesionales y bienestar" [adjuntar capturas o link]. Armá un plan para implementarlo como tema nuevo, incluyendo el sistema de variables por tema y el campo de color principal con chequeo de contraste. No toques código hasta que apruebe el plan. Trabajá en la rama `etapa-2-tema-bienestar`.

---

## Etapa 3 — Subida de imágenes

**Decidir antes:** dónde se guardan. Comparación (dic 2026):

| | Vercel Blob | Cloudflare R2 |
|---|---|---|
| Gratis por mes | 1 GB guardado, 10 GB de transferencia, 2.000 subidas (Hobby). En Pro: 5 GB y 100 GB | 10 GB guardado, 1 M de escrituras, 10 M de lecturas, transferencia sin costo |
| Después de lo gratis | USD 0,023/GB guardado; USD 0,05/GB transferido | USD 0,015/GB guardado; transferencia gratis |
| Dominio para servir las fotos | URL propia de Vercel, sin configurar nada | Para producción, un dominio **propio administrado en Cloudflare** (la URL `r2.dev` es solo para pruebas y tiene límite de uso). El dominio de Alba Estudios no sirve sin mover su DNS |
| Integración | SDK oficial (`@vercel/blob`), subida directa desde el navegador | API compatible con S3 + URLs firmadas; más configuración |
| Encaja mejor con | Hosting en Vercel | Hosting en Cloudflare |

**Uso estimado:** 100 sitios × 5 fotos × ~300 KB (comprimidas al subir) ≈ 150 MB. Entra holgado en cualquiera de las dos capas gratis.

**Recomendación:** decidir junto con el hosting (Etapa 4):
- **Vercel (Pro, USD 20/mes al lanzar) + Blob:** lo más simple, sin tocar DNS (el subdominio de Alba Estudios va por CNAME). Recomendado.
- **Cloudflare + R2:** casi USD 0, pero obliga a tener un dominio propio para Autores administrado en Cloudflare (~USD 10/año) y suma fricción técnica con Next.js.

En ambos casos: **redimensionar y comprimir en el navegador antes de subir** (máx. ~1600 px, WebP), así se gasta poco espacio y no dependemos de servicios pagos de optimización de imágenes.

**Alcance:** subir fotos desde el panel (galería, y logo o foto de portada si el tema lo usa), redimensionar y comprimir, límite de tamaño y cantidad por sitio, borrar las que se quitan.

**Prompt de arranque:**
> Leé CLAUDE.md y la Etapa 3 de docs/PLAN.md (la comparación Blob/R2 ya está hecha). Elegí: [Vercel Blob | Cloudflare R2]. Armá un plan para la subida de imágenes (galería y foto principal, compresión en el navegador, límites por sitio, borrar las que se quitan) y esperá mi aprobación. Rama `etapa-3-imagenes`.

---

## Etapa 4 — Lanzamiento

**Decidir antes:** hosting. Vercel Hobby no sirve en producción (es solo uso no comercial); opciones: **Vercel Pro** (USD 20/mes) o **Cloudflare** (~USD 0 al inicio, más fricción con Next.js).

**Alcance:**
- Deploy con variables de entorno de producción. Usar la conexión **con pooling** de Neon para la app y la directa para migraciones.
- Dominio: `autores.<dominio-alba>` con un CNAME en el DNS actual (sin mover nameservers: el dominio tiene la web de WordPress y posiblemente el mail).
- Google OAuth: agregar las URLs de producción; publicar la app (sin scopes sensibles no requiere verificación).
- Páginas de **términos** y **privacidad** (se manejan datos personales).
- **Moderación:** los sitios nuevos quedan pendientes de aprobación manual antes de ser públicos (las plataformas gratis atraen phishing y spam).
- Portada de Autores definitiva.

---

## Etapa 5 — Validación
Sumar 5–10 negocios reales del entorno de Valentín, acompañar la carga y anotar qué les cuesta, qué piden y qué no usan. Ajustar antes de invertir en IA.

---

## Etapa 6 — IA: generar el contenido
- El dueño cuenta su negocio en pocas líneas (y opcionalmente sube fotos) → la IA devuelve un `SiteContent` completo y sugiere el color principal.
- Modelo chico y barato (Claude Haiku), llamado **solo desde el servidor**; la API key nunca va al navegador.
- La respuesta se valida con `siteContentSchema` antes de guardarse.
- Los datos duros (horarios, precios, dirección, teléfono) los confirma el dueño; la IA redacta, no inventa.
- Límites de uso por usuario y tope mensual global de gasto.

## Etapa 7 — IA: edición por chat + extras
Edición conversacional ("cambiá el tono", "agregá un servicio") traducida a cambios sobre `SiteContent`; dominio propio del cliente; botones de turnos o pedidos por WhatsApp.

## Etapa 8 — Importar desde Google (opcional)
Solo si a esta altura aporta valor. Requiere aprobación de Google para la Business Profile API y cumplir sus límites de guardado.
