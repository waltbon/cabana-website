# BASELINES

Registro de los baselines de página de `design/design-system.pen` (reglas en `DESIGN-RULES.md`, sección 1.2).

Cada fila es una ruta pública del sitio. Un baseline se dibuja **al tocar** la ruta (antes de diseñar su cambio), no todos de golpe.

**Estados**: `pendiente` (sin frame) · `dibujado` (frame al día con el commit indicado) · `desactualizado` (el código cambió después del commit indicado) · `n/a` (no lleva baseline).

**Móvil**: todas las rutas públicas llevan frame móvil (390 px) además de escritorio (1440 px).

---

## Rutas

| Frame | Archivo | Estado | Commit | Deuda |
|---|---|---|---|---|
| `PG/index` | `app/[locale]/page.tsx` | desactualizado | `feat/inicio-marcas-equipo` | Actualizado el 2026-12-25, escritorio y móvil, con el copy vigente de `es.json`: hero; franja de ocho marcas; Dos puertas (opción B, con una fila en estado hover); equipo con foto a todo el ancho; método con el enlace en el encabezado; IA (#ia) con el principio en degradado verde y Ruta de Datos e IA; casos con introducción; tecnologías; para quién es; CTA final sobre fondo blanco. H2 con trazo verde en la palabra clave. Las cifras del caso ancla y "Ver todos los casos" siguen ocultas, igual que en código. Pendiente de confirmar: autorización de MadGroup, Orson y Zeta Fluid; versión vectorial de los logos de MadGroup (179 × 79 px) y Orson (165 × 40 px); orden y lista de logos en el Google Doc 6M-02.0. Las marcas no van junto a los casos, que son anónimos. Deuda: Dos puertas, franja de marcas, equipo, caso ancla y chips de tecnologías dibujados a mano, sin componente del DS. Diagonales del hero con `clip-path` arbitrario en código. El Footer móvil es una copia suelta y no la versión compacta (ver commit `4c219f5`). Aviso de idioma (#92, Q22): `PG/index · Aviso de idioma` y su versión móvil dibujan `Language Suggestion` (Components → Overlays) sobre el hero anterior (v2), sin actualizar; el aviso sale en todas las páginas en español salvo `/posts/[slug]`. 2026-12-25 (después del dibujo): textos más formales (MKT-067); el frame muestra los anteriores. Salen la cita de los dos bloques y la etiqueta sobre el título de casos, y la frase de los dos servicios deja la cursiva. |
| `PG/como-trabajamos` | `app/[locale]/como-trabajamos/page.tsx` (y `how-we-work` en en) | desactualizado | `web-v2` | Web v2 (copy 6M-02.4): recorrido de tres etapas, método, equipo, área de tecnología, principio, lo que no hacemos y CTA de tres puertas. Usa `Feature Item` (Numbered). El frame móvil se derivó del de escritorio. `/about` retirado con 301 (D-009). 2026-12-21, copy v3: el frame muestra la v2. Faltan primera llamada, lo que necesitamos de su empresa, después de entregar, especialidades del equipo, foto real y CTA sin puertas; salen el recorrido y el panel lateral del método (la ilustración pasa a la sexta celda). 2026-12-25: textos más formales (solo texto). |
| `PG/lo-que-hacemos` | `app/[locale]/lo-que-hacemos/page.tsx` | desactualizado | `web-v2` | Tarjetas de área en fila (número, momento → cambio, panel oscuro con la cifra) dibujadas a mano. Bloque de tecnologías con la lista de `/capacidades` hasta la decisión de logos (LEEME 5). 2026-12-21: cambian la línea de IA del método, los botones y el cierre (solo texto). 2026-12-25: H1, subtítulo y títulos más formales (solo texto). |
| `PG/lo-que-hacemos/[area]` | `app/[locale]/lo-que-hacemos/[area]/page.tsx` | desactualizado | `web-v2` | Un solo frame para las cinco áreas (dibujado con Modernización de datos). Ciencia de datos no tiene ilustración en el hero; producto digital repite la del hero de Lo que hacemos. Las imágenes viven en `public/capacidades/` y `public/ai-first-move/`. 2026-12-21: cambian los botones y el texto del cierre (solo texto). 2026-12-25: H1 y títulos más formales; el cierre es "Cuéntenos qué necesita lograr" en las cinco (solo texto). |
| `PG/contact` | `app/[locale]/contact/page.tsx` | pendiente | — | Dibujar estados del formulario: base, enviando, enviado, error. |
| `PG/careers` | `app/[locale]/careers/page.tsx` | pendiente | — | — |
| `PG/careers/[id]` | `app/[locale]/careers/[id]/page.tsx` | pendiente | — | — |
| `PG/posts` | `app/[locale]/posts/page.tsx` | dibujado | `17370b3` | Actualizado el 2026-12-28 con el listado por necesidad del lector (#124): encabezado bajo, artículo más reciente sin portada y cuatro grupos sin miniaturas. Estados: con resultados y sin resultados (escritorio y móvil). El filtro por categoría no tiene frame. El Footer móvil es una copia suelta (ver Deuda global). |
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
| `PG/ruta-ia` | `app/[locale]/ruta-de-datos-e-ia/page.tsx` | desactualizado | `web-v2` | En español e inglés desde el 2026-12-25 (`/en/ruta-de-datos-e-ia`), con el mismo diseño. Usa el Nav y Footer compartidos. Copy web v2 (6M-02.1) con "Plazo y alcance claros" (tres tarjetas, sin precio) y "Cuánto tiempo pide a su equipo" con el rol en línea. Deuda: el frame no tiene el hero dividido ni las ilustraciones (hero, Promise, card destacado de Deliverables) que sí están en código; referencia en el frame `Ilustraciones`. Hex y gradientes en línea en 5 archivos. 2026-12-21: cambian los botones y el texto del cierre (solo texto). 2026-12-23: la página pasa a Ruta de Datos e IA (`/ruta-de-datos-e-ia`); falta renombrar el frame a `PG/ruta-de-datos-e-ia` y rehacerlo: copy nuevo, siete entregables, preparación más tres semanas en el proceso y tercera tarjeta de alcance en lugar del crédito, y "Lo que la dirección sabe" en dos columnas (lista numerada e ilustración). 2026-12-25: situación y cierre más formales (solo texto). 2026-12-28, estructura y copy nuevos (MKT-073 de marketing), sin frame `CH`: entran el ejemplo en tabla (tarjetas en móvil), la tarjeta de resultado como imagen (solo en español; versión de escritorio desde `lg`), la descarga de la guía (oculta hasta tener el PDF), la evidencia y, solo en teléfono, una barra fija con «Hablar con un experto»; el tiempo del equipo pasa al bloque del proceso; salen "Lo que la dirección sabe al terminar" y "Plazo y alcance claros"; quedan cuatro entregables. 2026-12-28, copy v3: etiqueta (`Badge` `pretitle`) encima del título en siete secciones, sección nueva "La solución" con seis viñetas, "El problema" con viñetas, y "Qué recibe" antes del ejemplo, con el reporte ejecutivo como card destacado. 2026-12-28, diseño nuevo implementado desde `CH-ruta-de-datos-e-ia: pantallas` (`Landing`, `Landing (móvil)` y `Barra fija (móvil)`): portada a todo el ancho con las cifras, diagrama de arquitectura, entregables numerados, resultados con etiqueta de color, semanas en línea de tiempo, tiempo del equipo en su propia sección y preguntas siempre visibles. Token nuevo `--color-cabana-lime`. 2026-12-29: se activa la descarga de la guía en PDF (solo en español), con la portada y la página de la ruta de inversión del archivo final. Deuda: falta pasar las pantallas a `PG/ruta-de-datos-e-ia`. |
| `PG/ai-first-move` | `app/[locale]/ai-first-move/page.tsx` | desactualizado | `web-v2` | Copy web v2 (6M-02.2) con "Plazo y alcance claros" (dos tarjetas, sin precio). Deuda: el frame no tiene el hero dividido ni las ilustraciones (hero, Promise, card destacado de Deliverables) que sí están en código; referencia en el frame `Ilustraciones`. 2026-12-21: cambian los botones y el texto del cierre (solo texto). 2026-12-25: situación, primera pregunta y cierre más formales (solo texto). |

## Cambios

Página `Cambios` del `.pen`. Al 2026-12-29 hay dos propuestas activas, `CH-casos-de-exito` y `CH-ai-first-move`, y el 2026-12-30 se suma `CH-servicios-y-guias`; los otros contenedores ya están en producción. Los de Inicio (`puertas`, `equipo` y `marcas`) se borraron al pasar a `PG/index`, y los del blog (`posts-slug`, `blog-cta` y `blog-listado`) al pasar a `PG/posts` y `PG/posts/[slug]`. Un `CH` se borra cuando su baseline está al día.

| Contenedor | Qué propone | Estado |
|---|---|---|
| `CH-casos-de-exito: pantallas` | Página de un caso de éxito (escritorio y móvil), como modelo para casos futuros: portada con el paso de hojas de cálculo a plataforma y las cifras, ficha del cliente y accesos por lector, situación dentro de una hoja de cálculo, decisión, lo que construimos, definición de métricas con gráfico de ejemplo, antes y hoy, cita, y la arquitectura al final para el área de tecnología (abierta en escritorio, cerrada en móvil). Lleva los textos del primer caso; captura, resultado medido y cita van marcados como `PENDIENTE`. Rediseño aprobado por Walter el 2026-12-29, con los recursos visuales de `CH-ruta-de-datos-e-ia` (titulares con trazo, ilustraciones y fondos alternados). Sin componentes nuevos en el DS: ficha, cifras, hoja de cálculo, plataforma, gráfico, antes y hoy, acordeón y recorrido de datos están dibujados a mano. | En código en `app/[locale]/casos-de-exito/london-media/page.tsx`, sin publicar: responde 404 en producción, con `noindex` y fuera del menú y del sitemap. Walter aprobó subirlo al repositorio el 2026-12-29. Falta la aprobación del cliente y completar lo marcado como `PENDIENTE` para publicarlo. |
| `CH-ai-first-move: pantallas` | Página nueva de `/ai-first-move` (MKT-081 de marketing), escritorio y móvil: portada a todo el ancho con la ilustración actual y tres datos, problema, solución con tres puntos y un ejemplo ilustrativo rotulado, tres entregables, tres pasos con el equipo y otra solución construida, tres preguntas y cierre. 2026-12-29: se agregan la descarga de la guía en PDF, después de «Cómo funciona», y su enlace en el cierre, copiados de `CH-ruta-de-datos-e-ia` (solo en español). Sigue los recursos visuales de `CH-ruta-de-datos-e-ia`; no es copia de `PG/ai-first-move`, que está desactualizado. Sin componentes nuevos en el DS: datos, tarjetas, ejemplo, lista numerada, pasos y preguntas están dibujados a mano. | Diseño aprobado por Walter el 2026-12-29. En producción (#132), con la descarga de la guía (#133). 2026-12-30: se agrega la barra fija en móvil, copiada de `CH-ruta-de-datos-e-ia` (diseño aprobado por Walter; en producción, #134). Las imágenes de la guía muestran el PDF horizontal anterior; el actual es vertical. Falta actualizar `PG/ai-first-move`; después, borrar el `CH`. |
| `CH-servicios-y-guias: pantallas` | Acceso a los dos servicios y a sus guías desde todo el sitio: menú «Servicios» con desplegable (agrupado en el menú móvil), footer con columnas Servicios, Recursos y Empresa, y botón «Descargar la guía» en la portada de `/ruta-de-datos-e-ia` y `/ai-first-move`. En inglés no salen las guías. `Nav` y `Footer` del DS ya están al día. | Diseño aprobado por Walter el 2026-12-30. En código, falta publicarlo. Deuda: los footers móviles de los `PG/...` están dibujados a mano y siguen con el diseño anterior. |
| `CH-lqh-areas: pantallas` | `/lo-que-hacemos`, tarjetas de área: ilustración a la izquierda, momento → cambio al centro y panel oscuro con la cifra a la derecha. Hover dibujado en la 02. | En producción (#88). Falta actualizar `PG/lo-que-hacemos`; después, borrar el `CH`. |
| `CH-contacto: pantallas` | Formulario de contacto en dos pasos (6M-02.5): paso 1 en `/contact` (escritorio, móvil y cinco estados), paso 2 en `/contact/gracias` (escritorio, móvil y cuatro estados) los dos correos a 600 px y el banner de cookies (`contacto/cookies/banner/*`, texto propuesto). Componentes nuevos en `Components → Contact Form Kit`. `PG/contact` no se dibuja: la página se reemplaza completa. | En producción (#94, #95, #96). Falta crear `PG/contact` y `PG/contact/gracias` con lo que quedó en código; después, borrar el `CH`. |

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
- `Nav` y `Footer` del DS actualizados en web v2 (Inicio, Cómo trabajamos, Lo que hacemos, Blog, Contacto; footer con Ruta IA). Falta una variante móvil de `Nav` como componente; los frames móviles usan una instancia recortada. Falta también la variante móvil de `Footer`; su diseño estaba en `CH-footer-compacto`, borrado el 2026-12-25 (está en el commit `4c219f5`).
- Componentes del código sin par en el `.pen`: `Accordion`, `Carousel`, `Drawer`, `Sheet`, `Pagination`, `NavigationMenu`, `DropdownMenu`, `Stat`.

---

Último repaso de la sección Cambios: 2026-12-29 (casos de éxito). Último repaso de las rutas: web v2 (2026-11-20).
