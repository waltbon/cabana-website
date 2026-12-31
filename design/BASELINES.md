# BASELINES

Registro de los baselines de página de `design/design-system.pen` (reglas en `DESIGN-RULES.md`, sección 1.2).

Cada fila es una ruta pública del sitio. Un baseline se dibuja **al tocar** la ruta (antes de diseñar su cambio), no todos de golpe.

**Estados**: `pendiente` (sin frame) · `dibujado` (frame al día con el commit indicado) · `desactualizado` (el código cambió después del commit indicado) · `n/a` (no lleva baseline).

**Móvil**: todas las rutas públicas llevan frame móvil (390 px) además de escritorio (1440 px).

---

## Rutas

| Frame | Archivo | Estado | Commit | Deuda |
|---|---|---|---|---|
| `PG/index` | `app/[locale]/page.tsx` | dibujado | `b417a7a` | Actualizado el 2026-12-30 desde `CH-inicio-servicios`: títulos cortos, los dos servicios antes del método y del equipo, equipo sin cargos (SEO-021), casos sin etiqueta y «Qué modernizamos» con tres niveles de título (44 / 24 / 20 px; móvil 30 / 22 / 17 px). Estados: tarjeta de servicio en hover y aviso de idioma (escritorio y móvil). Las cifras del caso ancla y «Ver todos los casos» siguen ocultas, igual que en código. Deuda: franja de marcas, tarjetas de servicio, equipo, caso ancla y chips de tecnologías dibujados a mano, sin componente del DS; diagonales del hero con `clip-path` arbitrario en código; falta la versión vectorial de dos logos de la franja. |
| `PG/como-trabajamos` | `app/[locale]/como-trabajamos/page.tsx` (y `how-we-work` en en) | dibujado | `b417a7a` | Actualizado el 2026-12-30, escritorio y móvil, con las secciones y los textos publicados: primera llamada, método en cinco pasos con la ilustración en la sexta celda, equipo con foto y cuatro especialidades, cargo «Director general» (SEO-020), lo que necesitamos de su empresa, área de tecnología, principio, después de entregar, lo que no hacemos y cierre. Diferencia conocida: en «Lo que necesitamos de su empresa», el código pone la negrita y el resto en la misma línea; el frame, en dos. |
| `PG/lo-que-hacemos` | `app/[locale]/lo-que-hacemos/page.tsx` | dibujado | `b417a7a` | Actualizado el 2026-12-30, escritorio y móvil, con los textos publicados y las tarjetas de área ilustradas de `CH-lqh-areas`. Las tarjetas están dibujadas a mano; su hover no tiene frame. |
| `PG/lo-que-hacemos/[area]` | `app/[locale]/lo-que-hacemos/[area]/page.tsx` | dibujado | `b417a7a` | Actualizado el 2026-12-30. Un solo frame para las cinco áreas (dibujado con Modernización de datos). Ciencia de datos no tiene ilustración en el hero; producto digital repite la del hero de Lo que hacemos. Las imágenes viven en `public/capacidades/` y `public/ai-first-move/`. |
| `PG/contact` | `app/[locale]/contact/page.tsx` | dibujado | `claude/contacto-comentarios` | Dibujado el 2026-12-30 desde `CH-contacto-breve` (Propuesta 3), con el campo «Comentarios (opcional)» siempre visible. Estados: base (escritorio y móvil), lista abierta y errores de validación. Sin frame al día: enviando y error general (los de `CH-contacto` muestran el formulario anterior). |
| `PG/contact/gracias` | `app/[locale]/contact/gracias/page.tsx` | dibujado | `claude/contacto-comentarios` | Dibujado el 2026-12-30, escritorio y móvil: calendario y preguntas opcionales (cargo, tecnología y contenido), sin el campo de mensaje, que pasó al formulario. |
| `PG/careers` | `app/[locale]/careers/page.tsx` | pendiente | — | — |
| `PG/careers/[id]` | `app/[locale]/careers/[id]/page.tsx` | pendiente | — | — |
| `PG/posts` | `app/[locale]/posts/page.tsx` | dibujado | `17370b3` | Actualizado el 2026-12-28 con el listado por necesidad del lector (#124): encabezado bajo, artículo más reciente sin portada y cuatro grupos sin miniaturas. Estados: con resultados y sin resultados (escritorio y móvil). El filtro por categoría no tiene frame. |
| `PG/posts/[slug]` | `app/[locale]/posts/[slug]/page.tsx` | dibujado | `23e45f1` | Actualizado el 2026-12-28 con el índice del artículo y el cierre con el autor (#122), el autor con foto, cargo y LinkedIn (#119) y las portadas con palabra clave en "Siga leyendo" (#124). Dibujado con `inversion-en-ia` (artículo truncado). Sin frame: encabezado con imagen (posts con portada) e índice móvil desplegado. `MdxLayout` mantiene tamaños propios de headings (h2 36, h3 30) fuera de la escala global. |
| `PG/privacidad` | `app/[locale]/privacidad/page.tsx` | pendiente | — | — |
| `PG/services` | `app/[locale]/services/page.tsx` | pendiente | — | Hex sueltos en `_components` de services (6 archivos, sin contar ilustraciones). |
| `PG/services/data-consulting` | `app/[locale]/services/data-consulting/page.tsx` | pendiente | — | — |
| `PG/services/data-health-check` | `app/[locale]/services/data-health-check/page.tsx` | pendiente | — | Redirige (301) a `/ruta-de-datos-e-ia` desde 2026-12-23; no requiere baseline |
| `PG/services/digital-product` | `app/[locale]/services/digital-product/page.tsx` | pendiente | — | — |
| `PG/services/product-design-discovery` | `app/[locale]/services/product-design-discovery/page.tsx` | pendiente | — | — |
| `PG/services/application-development` | `app/[locale]/services/application-development/page.tsx` | pendiente | — | — |
| `PG/services/dashboards-analytics-interfaces` | `app/[locale]/services/dashboards-analytics-interfaces/page.tsx` | pendiente | — | — |
| `PG/services/data-engineering` | `app/[locale]/services/data-engineering/page.tsx` | pendiente | — | — |
| `PG/services/custom-ai-agents` | `app/[locale]/services/custom-ai-agents/page.tsx` | pendiente | — | — |
| `PG/services/ai-readiness-assessment` | `app/[locale]/services/ai-readiness-assessment/page.tsx` | pendiente | — | Hex sueltos en `_components`. |
| `PG/ruta-de-datos-e-ia` | `app/[locale]/ruta-de-datos-e-ia/page.tsx` | dibujado | `b417a7a` | Actualizado el 2026-12-30 desde `CH-ruta-de-datos-e-ia`, con el botón de la guía en la portada (solo en español). Estado: barra fija en móvil. Diagrama, tabla de ejemplo, entregables y semanas están dibujados a mano, sin componente del DS. |
| `PG/ai-first-move` | `app/[locale]/ai-first-move/page.tsx` | dibujado | `b417a7a` | Actualizado el 2026-12-30 desde `CH-ai-first-move`, con el botón de la guía en la portada (solo en español). Estado: barra fija en móvil. Las imágenes de la guía muestran el PDF horizontal anterior; el actual es vertical. Datos, tarjetas, ejemplo, pasos y preguntas están dibujados a mano. |

## Cambios

Página `Cambios` del `.pen`. Al 2026-12-30 quedan cuatro propuestas activas, `CH-casos-de-exito`, `CH-habilitadores`, `CH-video-ai-first-move` y `CH-video-ruta-de-datos-e-ia`, y `CH-contacto` como referencia. Se borraron, por estar ya en su baseline, `CH-inicio-servicios`, `CH-ruta-de-datos-e-ia`, `CH-ai-first-move`, `CH-servicios-y-guias`, `CH-contacto-breve` y `CH-lqh-areas` (están en el commit `b417a7a`). El menú «Servicios» abierto y el menú móvil abierto quedan en `Páginas`, contenedor `Menú compartido (todas las páginas)`. Un `CH` se borra cuando su baseline está al día.

| Contenedor | Qué propone | Estado |
|---|---|---|
| `CH-casos-de-exito: pantallas` | Página de un caso de éxito (escritorio y móvil), como modelo para casos futuros: portada con el paso de hojas de cálculo a plataforma y las cifras, ficha del cliente y accesos por lector, situación dentro de una hoja de cálculo, decisión, lo que construimos, definición de métricas con gráfico de ejemplo, antes y hoy, cita, y la arquitectura al final para el área de tecnología (abierta en escritorio, cerrada en móvil). Lleva los textos del primer caso; captura, resultado medido y cita van marcados como `PENDIENTE`. Rediseño aprobado por Walter el 2026-12-29, con los recursos visuales de `CH-ruta-de-datos-e-ia` (titulares con trazo, ilustraciones y fondos alternados). Sin componentes nuevos en el DS: ficha, cifras, hoja de cálculo, plataforma, gráfico, antes y hoy, acordeón y recorrido de datos están dibujados a mano. | En código en `app/[locale]/casos-de-exito/london-media/page.tsx`, sin publicar: responde 404 en producción, con `noindex` y fuera del menú y del sitemap. Walter aprobó subirlo al repositorio el 2026-12-29. Falta la aprobación del cliente y completar lo marcado como `PENDIENTE` para publicarlo. |
| `CH-habilitadores: pantallas` | Página del taller privado «Datos con rumbo» y bloque «Habilitadores» en Inicio, después de «Servicios» (escritorio y móvil). Las imágenes de `images/habilitadores/` son finales (Walter Bonilla, 2026-12-30) y muestran un ejemplo ilustrativo, salvo `facilitador-taller.webp`. Incluye la guía en PDF: botón en la portada, sección de descarga con páginas verticales, enlace en el cierre y en el footer (también en el componente `Footer` y en los móviles). Desde el 2026-12-30 incluye la sección «Video», después de la portada, con el video de 60 segundos. | Implementación aprobada el 2026-12-30 y programada en `/datos-con-rumbo` y en Inicio, solo en español. Publicación autorizada el 2026-12-30; `lib/datos-con-rumbo.ts` permite ocultarla. |
| `CH-video-ai-first-move: pantallas` | Sección «Video» en AI First Move, después de la portada, con el video de 60 segundos (escritorio y móvil, solo en español). En móvil no lleva el botón «Hablar con un experto», porque la barra fija ya lo muestra. Usa el mismo componente que «Datos con rumbo» (`components/service-video/`). | Pedida por Walter Bonilla el 2026-12-30, con el diseño aprobado para «Datos con rumbo». Pendiente de revisión en el PR. |
| `CH-video-ruta-de-datos-e-ia: pantallas` | Sección «Video» en Ruta de Datos e IA, después de la portada, igual que en AI First Move (escritorio y móvil, solo en español). | Pedida por Walter Bonilla el 2026-12-30, con el diseño aprobado para «Datos con rumbo». Pendiente de revisión en el PR. |
| `CH-contacto: pantallas` | Versión anterior del formulario en dos pasos (6M-02.5), los dos correos a 600 px y el banner de cookies (`contacto/cookies/banner/*`). | Histórico: las pantallas del formulario ya no reflejan el sitio; lo vigente está en `PG/contact` y `PG/contact/gracias`. Se conserva por los correos y el banner de cookies, que no tienen otro dibujo. |

## Sin baseline

| Ruta | Motivo |
|---|---|
| `app/[locale]/_disabled-case-studies/*` | Desactivada (prefijo `_`). Dibujar solo si se reactiva. |
| `/services/data-analytics-use-case` | Página retirada el 2026-12-25: 301 a `/ruta-de-datos-e-ia` (SEO-017). |
| `/api/og`, `/api/contact` | Endpoints, no páginas. |
| Nav, footer, menú móvil | Componentes del design system (`Components` → `Layout Blocks`), no rutas. |

## Ilustraciones

Frame `Ilustraciones` del `.pen`: las ilustraciones del home, Ruta IA, AI First Move, las cuatro capacidades y las cinco áreas (`public/home/areas/`, usadas en el home y en `/lo-que-hacemos`; prompts en `design/illustrations/home-areas-light.yaml`), con su uso. Las imágenes del `.pen` apuntan a `design/images/illustrations/` (copias de las de `public/`, incluido el hero del home); si se regenera una, se reemplazan ambas. Estilo y prompts: `design/illustration-style-doodle.yaml` y `design/illustrations/*.yaml`.

`/capacidades` se retiró en web v2 (301 a `/lo-que-hacemos`) y su contenedor `CH-capacidades` se eliminó del `.pen`. Sus ilustraciones siguen en `public/capacidades/` porque las usan las páginas de área.

## Deuda global

Afecta a todo el sitio. Se resuelve con un cambio propio, no al dibujar baselines.

- `h4` usa `--heading-sm-size` / `--heading-sm-line-height`, que no están definidos en `globals.css`.
- Footer compacto (fondo `cabana-dark`): textos en `slate-300`/`slate-400` y divisor `white/10` sin token en el `.pen` (hex sueltos).
- El logo en el `.pen` es texto; falta la imagen del logo real.
- `Nav` y `Footer` del DS al día. Los `PG/...` de escritorio usan `Nav/Con franja de contacto` y los móviles, `Nav Móvil`. Falta la variante móvil de `Footer` como componente: en los frames es una copia suelta, igual en todos.
- Componentes del código sin par en el `.pen`: `Accordion`, `Carousel`, `Drawer`, `Sheet`, `Pagination`, `NavigationMenu`, `DropdownMenu`, `Stat`.

---

Último repaso de la sección Cambios y de las rutas dibujadas: 2026-12-30.
