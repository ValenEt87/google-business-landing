# Tema "Bienestar" — brief de diseño

Primer tema de Autores. Rubro: **profesionales y bienestar** (psicólogos, terapeutas, nutricionistas, coaches, kinesiólogos, estudios de yoga o pilates).
Este documento resume las decisiones de Valentín y sirve de guía para diseñarlo en Figma/Framer y después implementarlo (Etapa 2).

## Decisiones
| Tema | Decisión |
|---|---|
| Sensación | **Profesional y confiable** |
| Tipografía de títulos | **Sans suave y redondeada** |
| Portada | **Dividida: texto + foto** |
| Acción principal | **Pedir turno por WhatsApp** |
| Secciones nuevas | **Modalidad de atención** y **Preguntas frecuentes** |
| Base de color | **Neutros cálidos** |
| Formas | **Muy redondeadas, orgánicas** |
| Sin foto en portada | **Forma abstracta con el color principal** |
| Personalización del dueño | Tema + **color principal** |

## El equilibrio a cuidar
La sensación elegida es *profesional y confiable*, pero la tipografía redondeada, las formas orgánicas y los neutros cálidos empujan hacia algo amable y suave. Bien resuelto, es justo el tono de este rubro: cercano pero serio. Mal resuelto, puede verse infantil o poco profesional.

Lo que sostiene la seriedad:
- **Grilla y alineaciones estrictas.** Las formas son orgánicas, la estructura no.
- **Aire generoso** y jerarquía tipográfica clara (pocos tamaños, bien diferenciados).
- **Un solo color de acento** (el principal del dueño), usado con moderación: botón principal, detalles, la forma de la portada.
- **Textos cortos y concretos**, sin exceso de íconos ni decoración.
- Redondeo fuerte en contenedores y botones (pastilla), pero **sin mezclar** con formas ilustradas o juguetonas.

## Tipografía (para probar)
Todas libres (licencia OFL) y autoalojables.
- **Títulos, sans redondeada:** *Nunito* (la más suave), *Rubik* (redondeo sutil, más seria) o *Figtree* (moderna, apenas suave). Para el equilibrio buscado, Rubik o Figtree probablemente funcionen mejor que Nunito.
- **Textos:** una sans neutra y muy legible: *Inter* o *Figtree*. Si los títulos van en Figtree, se puede usar la misma familia en dos pesos.
- Tamaño de texto de lectura: 17–18 px en escritorio, interlineado ~1,6.

## Color (punto de partida)
| Rol | Sugerencia |
|---|---|
| Fondo | `#F7F4EF` (hueso) |
| Superficies / tarjetas | `#EFE9E1` (arena) |
| Bordes | `#E3DCD2` |
| Texto principal | `#2B2724` (casi negro cálido, no negro puro) |
| Texto secundario | `#6B635B` |
| Color principal por defecto | un verde salvia o petróleo, ej. `#4F7A6A` |

El color principal lo elige cada dueño. El diseño tiene que funcionar con colores claros y oscuros: probar al menos con un salvia, un terracota, un azul y un violeta. En la implementación se calcula automáticamente si el texto sobre el botón va claro u oscuro.

## Fotos de celular: el caso normal
El usuario típico tiene fotos **sacadas con el celular**: buenas, pero no profesionales, de resolución media, con luz y tono desparejos entre sí, y muchas verticales. El tema tiene que hacerlas ver bien, no exponer sus defectos:
- **Nunca a pantalla completa** ni como fondo gigante: se ven pixeladas y resaltan la diferencia con una foto profesional.
- Tamaños moderados, dentro de **formas redondeadas** con recorte fijo (`object-fit: cover`), así todas quedan con la misma proporción aunque vengan distintas.
- Un **tratamiento común** que unifique: un velo muy sutil del color cálido de fondo o una leve baja de saturación. Que se note el sistema, no el filtro.
- Tolerar **verticales**: el retrato de la portada y los huecos de la galería tienen que funcionar con fotos verticales.
- La galería pasa a ser un detalle secundario (2 a 4 fotos), no una sección protagonista.
- En la Etapa 3 (subida de imágenes): comprimir, recortar a tamaños fijos y avisar si una foto es demasiado chica.

Perfil de referencia con contenido completo: [`persona-lucia.md`](persona-lucia.md).

## Estructura, sección por sección

**1. Portada (dividida)**
- Izquierda: rubro (chico), nombre (grande), frase corta, etiquetas de **modalidad** ("Online", "Presencial"), botón principal **"Pedir turno"** (WhatsApp) y, opcional, un enlace secundario ("Ver servicios").
- Derecha: **retrato** dentro de una forma orgánica (arco, blob o rectángulo muy redondeado).
- Sin foto: la misma forma, rellena con el color principal y una composición abstracta suave. Tiene que verse intencional, no como un hueco.
- Celular: texto arriba, imagen abajo (o al revés; definir en el diseño).

**2. Sobre mí / Sobre nosotros**
- La mayoría de los profesionales trabaja solo: el título tiene que poder ser **"Sobre mí"** o **"Sobre nosotros"**.
- Texto con buen ancho de lectura (60–70 caracteres por línea). Opcional: una segunda foto.

**3. Servicios**
- Tarjetas redondeadas: nombre, descripción breve, dato complementario (duración o precio; hoy es un campo de texto libre, ej. "50 min · $25.000").

**4. Modalidad de atención**
- Online / Presencial / Ambas. Se muestra como etiquetas en la portada y como dato en contacto. No necesita sección propia.

**5. Horarios**
- Lista simple y legible. El estado "Abierto ahora" es menos relevante en este rubro (se atiende con turno); evaluar si se muestra.

**6. Testimonios**
- Opcional. Diseñar una versión sobria (cita + nombre, sin estrellas obligatorias).

**7. Preguntas frecuentes**
- Acordeón: pregunta + respuesta. Ej.: "¿Cuánto dura una sesión?", "¿Atendés por obra social?", "¿Cómo es la primera consulta?".

**8. Galería**
- Opcional y secundaria en este rubro (el espacio, el consultorio). Grilla simple.

**9. Ubicación y contacto**
- Bloque de cierre con llamado a la acción ("¿Querés pedir un turno?" + botón WhatsApp), dirección con "Cómo llegar", teléfono, email y redes.

**10. Footer**
- Nombre, redes, "Hecho con Autores".

**En celular:** botón flotante de WhatsApp siempre visible.

## Qué entregar desde Figma/Framer
- Escritorio (1440) y celular (390).
- Versión **completa** (todas las secciones con contenido) y versión **mínima** (solo portada, sobre mí y contacto; sin foto).
- Portada con foto y sin foto.
- Tipografías, tamaños y colores definidos como estilos, para traducirlos a variables.

## Cambios que implica en el modelo de datos (para la implementación)
Se agregan en la Etapa 2, con migración de los sitios existentes:
- `theme`: nuevo tema `bienestar`.
- Color principal (`primaryColor`, hexadecimal).
- Imagen de portada / retrato (URL por ahora; subida en la Etapa 3).
- Modalidad: `online` y `presencial` (dos valores sí/no).
- Título de la sección "Sobre…": mí / nosotros.
- Nueva sección opcional **Preguntas frecuentes** (`faq`: lista de pregunta + respuesta).
