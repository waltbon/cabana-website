# Corrida SEO · 2026-12-31

Corrida solapada: comparte 6 de 7 días de ventana GSC con la de `2026-12-30`. Etapa actual: **1 · Técnica**. Estado: **igual en técnica, sin regresiones, y mejor en indexación**: las 16 páginas objetivo están indexadas, incluida la nueva.

**Esta corrida es la línea base del sitio estable.** La pidió Walter porque las páginas se quedan como están por un tiempo. El último cambio se publicó el 30 de diciembre a las 22:46 (#140), así que el 31 es el primer día completo con el sitio actual. Desde la corrida anterior entraron la página Datos con rumbo y el bloque Habilitadores en Inicio (#138), su guía en PDF (#139) y los videos de los tres servicios (#140).

**Límite de lectura:** la ventana de Search Console termina el 28 de diciembre y no incluye ninguno de los cambios del 28 al 30. Sus cifras son el punto de partida, no el efecto. Calendario de medición en §8.

## 1 · KPIs

| Métrica | Anterior | Actual | Meta |
|---|---|---|---|
| Errores de `seo-lint` | 0 | 0 | 0 |
| Advertencias de `seo-lint` (estático + vivo) | 20 | 21 | ≤ 5, todas justificadas |
| Páginas del sitemap con hreflang | 39 de 39 | 40 de 40 | 100 % de las que tienen par |
| Redirects del mapa aplicados | 29/40 | 29/40 | 100 % de los confirmados |
| Páginas objetivo indexadas | 15/15 | 16/16 | 100 % |
| Clics GSC 7 días | 5 | 1 | crecimiento |
| Impresiones GSC 7 días | 384 | 256 | crecimiento |
| Clics no-marca | 0 | 0 | meta inicial 30 / mes |
| Impresiones no-marca | 126 | 52 | crecimiento |
| Posición media (consultas visibles) | 28,4 | 26,3 | top 10 |
| Regresiones de drift | 0 | 0 | 0 |

Los KPIs técnicos se comparan con la corrida del 2026-12-30. Los de GSC, con la fila del 2026-12-20 (ventana 11–17 dic), la última con al menos 7 días de antigüedad. GSC actual: 22–28 dic, con Navidad dentro. La ventana inmediata anterior (15–21 dic) dio 3 clics, 326 impresiones, 64 no-marca y posición 29,6.

## 2 · Regresiones

Ninguna. Hay 0 errores de lint, las 16 páginas objetivo responden 200 y están indexadas, y todo el drift tiene un PR que lo explica (§5).

**Advertencia nueva de lint: 1.** `footer.guides.datos-con-rumbo` existe solo en español, igual que las otras 14 `i18n-parity` de la corrida anterior (B-084). #138 agregó a `rules.json` la lista `spanishOnly`, que ya omite la página nueva y los videos; faltan ahí las claves de las guías en PDF y de la tarjeta de ejemplo.

## 3 · Indexación de páginas objetivo

16 de 16 indexadas, con la canónica respetada en todas. La lista suma `/datos-con-rumbo` (SEO-024). Horas en UTC.

| URL | Veredicto | Último rastreo | ¿Google ya vio la versión actual? |
|---|---|---|---|
| / | PASS | 2026-12-30 04:49 | No: es anterior a #135, #136 y #138 |
| /en | PASS | 2026-12-27 | No: es anterior a #135 y #136 |
| /ruta-de-datos-e-ia | PASS | 2026-12-31 01:53 | Sí, salvo el video |
| /en/ruta-de-datos-e-ia | PASS | 2026-12-31 07:35 | Sí |
| /ai-first-move | PASS | 2026-12-30 16:25 | Sí, salvo el video |
| /en/ai-first-move | PASS | 2026-12-30 16:26 | Sí |
| /datos-con-rumbo | PASS | 2026-12-30 21:18 | Sí, salvo el video |
| /lo-que-hacemos | PASS | 2026-12-30 06:48 | Sí en contenido propio |
| /en/lo-que-hacemos | PASS | 2026-11-20 | No: 41 días sin rastreo |
| /lo-que-hacemos/modernizacion-de-datos | PASS | 2026-12-28 | Sí en contenido propio |
| /lo-que-hacemos/automatizacion-con-agentes-de-ia | PASS | 2026-12-22 | No: es anterior a #112 y #114 |
| /lo-que-hacemos/conocimiento-empresarial | PASS | 2026-12-26 | No: es anterior a #114 |
| /lo-que-hacemos/ciencia-de-datos-y-machine-learning | PASS | 2026-12-21 | No: es anterior a #112 y #114 |
| /lo-que-hacemos/productos-digitales | PASS | 2026-12-24 | No: es anterior a #112 y #114 |
| /como-trabajamos | PASS | 2026-12-20 | No: es anterior a #106 |
| /en/how-we-work | PASS | 2026-11-30 | No: es anterior a #106 |

- `/datos-con-rumbo` quedó indexada el mismo día de su publicación.
- AI First Move, en los dos idiomas, y Ruta de Datos e IA se rastrearon de nuevo después de la corrida anterior, que señalaba que Google tenía versiones viejas.
- **Queda pedir la indexación de nueve URL**, primero Inicio: `/`, `/en`, `/como-trabajamos`, `/en/how-we-work`, `/en/lo-que-hacemos`, `/lo-que-hacemos/conocimiento-empresarial`, `/lo-que-hacemos/ciencia-de-datos-y-machine-learning`, `/lo-que-hacemos/automatizacion-con-agentes-de-ia` y `/lo-que-hacemos/productos-digitales`. Es un paso manual en Search Console.

**Consulta adicional, fuera del conteo:** `/contact` y `/en/contact` siguen indexadas (rastreo del 23 dic). `/capacidades/consultoria-de-datos` (7 nov) y `/en/capacidades` (31 oct) también, porque Google aún no ha visto su 301.

## 4 · Revisión del sitio publicado

Se recorrieron las 40 URL del sitemap y se probaron los 84 destinos internos que enlazan.

- Ningún enlace interno roto, un solo H1 por página y datos estructurados con JSON válido en las 40.
- **`/datos-con-rumbo`**: title de 54 caracteres, description de 137, canónica propia, hreflang `es` y `x-default` (solo existe en español), datos estructurados `Service`, `FAQPage`, `BreadcrumbList` y `VideoObject`, en el sitemap y en `llms.txt`. `/en/datos-con-rumbo` redirige con 307, temporal, lo que corresponde si después habrá versión en inglés.
- **Videos**: los tres responden 200 (2,3 a 2,8 MB) y no se descargan hasta que la persona los reproduce (`preload="none"`). `VideoObject` trae los campos que Google exige (nombre, miniatura y fecha) y también la duración y la URL del archivo. Las tres miniaturas responden 200.
- Las guías en PDF revisadas responden 200. La de Datos con rumbo pesa 6,4 MB.
- `/casos-de-exito` responde 404 y no está en el sitemap, como corresponde a una página sin publicar.

**Observación sobre `/datos-con-rumbo`:** ni el title, ni el H1 ("Datos con rumbo") ni la description contienen el término principal, "taller de estrategia de datos para empresas". SEO-023 ya acepta que el title no lo lleve. En el texto visible de la página tampoco aparece "estrategia de datos". Es un dato para revisar cuando haya cifras, no un cambio propuesto ahora.

**Persiste (B-083):** 12 artículos en `/en/posts`, y Cómo trabajamos en `/en` y `/en/lo-que-hacemos`, se enlazan con una URL que pasa por un 301.

## 5 · Drift (contra baselines del 2026-12-30)

Los datos estructurados se compararon valor por valor: no se perdió ningún tipo.

| URL | Hallazgos | Explicación |
|---|---|---|
| `/ruta-de-datos-e-ia`, `/ai-first-move` | WARNING schema; INFO h2 y contenido | Esperado: sección de video y `VideoObject` (#140) |
| `/` | INFO h2 y contenido | Esperado: bloque Habilitadores (#138) |
| Las otras 12 | INFO contenido | Esperado: cambios compartidos del sitio (#138 a #140); title, H1, description y datos estructurados no cambian |
| `/datos-con-rumbo` | Sin baseline previa | Página nueva (#138): primera baseline |

Baselines nuevas capturadas para las 16 URL el 2026-12-31, todas en 200. **Son la referencia del sitio estable:** mientras no haya cambios, cualquier drift en title, H1, description, canónica o datos estructurados sin un PR es una regresión.

## 6 · Lo que mejoró y advertencias que persisten

- 16 de 16 páginas objetivo indexadas.
- Persisten 6 advertencias que no son `i18n-parity`: `title-length` de `/como-trabajamos` (64 caracteres; estático y en vivo), `benchmark` en `comoTrabajamos.notDo.items.0`, `sitemap-redirected` en `/posts` y `/en/posts`, y `redirect-temporary` en `/case-studies`.

## 7 · Oportunidades de GSC

Cifras pequeñas y con la semana de Navidad dentro: indican dirección, no tendencia.

- **"modernización de datos"** vuelve a aparecer: 4 impresiones en posición 20 (1 en posición 27 en la ventana previa), más "servicios de modernizacion de datos" (2; 28,5). Las recibe `/lo-que-hacemos/modernizacion-de-datos`, no Inicio, que la tiene como término principal (Q24).
- **El cluster de consultoría de datos sigue en una URL retirada.** `/capacidades/consultoria-de-datos` (41 impresiones) recibe "consultoria de ingenieria de datos" (7; 53,7), "data consulting" (7; 8,3), "servicios de consultoria de ingenieria de datos" (6; 55,5), "consultoria de arquitectura de datos" (4; 34) y "data analytics consulting" (3; 9).
- "ruta ia" (3; 7,7) sigue cayendo en `ruta-ai.cabanadata.com`.
- No hay consultas sobre talleres de datos: la página nueva es posterior a la ventana.

## 8 · Calendario de medición del sitio estable

| Ventana | Qué permite ver | Consultable desde |
|---|---|---|
| 31 dic – 6 ene | Primera semana completa con el sitio actual. Incluye Año Nuevo | 2027-01-09 |
| 7 – 13 ene | Primera semana laboral normal, sin solape con la anterior | 2027-01-16 |
| 14 – 20 ene | Tercera semana | 2027-01-23 |
| 21 – 27 ene | Cuarta semana: cuatro ventanas seguidas con el mismo sitio | 2027-01-30 |

Cuatro semanas seguidas son una condición de STRATEGY §2 para dar por cumplida una etapa, pero no la única: la etapa 1 también pide Core Web Vitals, hoy sin acceso (B-015).

Para comparar contra un periodo sin feriados, la referencia es la fila del 2026-12-20 (11–17 dic): 5 clics, 384 impresiones y 126 no-marca.

## 9 · Fuentes sin datos

- Core Web Vitals, DataForSEO y Moz/Bing: sin acceso (STRATEGY §6). El drift se corrió con `--skip-cwv`. La velocidad queda **sin validar** después de sumar videos, ilustraciones y secciones nuevas.
