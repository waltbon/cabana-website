# Corrida semanal SEO · 2026-11-29

Etapa actual: **1 · Técnica**. Estado: **igual**, con un hito: `/contact` ya muestra el formulario nuevo en producción y Google lo tiene indexado.

> **Corrida solapada:** comparte 4 de 7 días de ventana GSC con la del 2026-11-26 (ventana actual 20–26 nov; la anterior fue 17–23 nov). La columna "anterior" de GSC sale de la fila del 2026-11-20 de `metrics.csv` (ventana 11–17 nov, sin solape). Esta fila no cuenta como semana para el criterio de salida de etapa (STRATEGY §2).

Contexto: desde la corrida del 26 se mergearon #94 y #95 (formulario de contacto en dos pasos, banner de cookies, inglés). Esta corrida es la primera con el sitio de producción ya actualizado.

## 1 · KPIs

| Métrica | Anterior | Actual | Meta |
|---|---|---|---|
| Errores de `seo-lint` | 0 | 0 | 0 |
| Advertencias de `seo-lint` | 24 | 22 | ≤ 5, todas justificadas |
| Páginas del sitemap con hreflang | 41 | 41 de 42 | 100 % de las que tienen par |
| Redirects del mapa aplicados | 23/43 | 23/40 | 100 % de los confirmados |
| Páginas objetivo indexadas | 14/14 | 14/14 | 100 % |
| Clics GSC 7 días | 6 | 4 | crecimiento |
| Impresiones GSC 7 días | 296 | 362 | crecimiento |
| Clics no-marca | 0 | 0 | meta inicial 30 / mes |
| Impresiones no-marca | 159 | 188 | crecimiento |
| Posición media (consultas visibles) | 45,7 | 31,3 | top 10 |
| Regresiones de drift | 0 | 0 | 0 |

GSC "anterior" = fila del 2026-11-20. Los demás "anterior" = fila del 2026-11-26. Con la ventana inmediata anterior de esta misma corrida (13–19 nov): 6 clics, 337 impresiones, 169 no-marca, posición 42,8.

Redirects: el total bajó de 43 a 40 porque se quitaron del mapa las tres filas de `/contact` y `/en/contact` (D-013: el formulario queda en `/contact`, sin redirect a `/agendar`). Aplicados siguen 23; pendientes 16; 1 temporal (`/case-studies`, 307).

## 2 · Regresiones

Ninguna.

- **Lint:** 0 errores. Dos advertencias resueltas (`sitemap-redirected` de `/contact` y `/en/contact`, por D-013). Sin advertencias nuevas.
- **Drift:** 14 de 14 páginas con solo `content_hash_changed` (INFO), contra baselines del 2026-11-27. Lo explican #94 y #95, que cambiaron el nav (botón "Agendar una conversación" a `/contact`, sin drawer), el pie y la carga de scripts. No hay cambios de title, description, canonical, H1, robots ni schema. Esperado.
- **Respuestas:** todas las páginas objetivo responden 200.

## 3 · Indexación de páginas objetivo

14 de 14 indexadas (`PASS`, "Submitted and indexed" / "Indexed, not submitted in sitemap"). Sin cambios de robots, indexación ni rastreo. Sin diferencias de canónica detectadas.

Fuera de la lista oficial, por el cambio del formulario:

| URL | Veredicto | Estado | Nota |
|---|---|---|---|
| `/contact` | PASS | Submitted and indexed | Canonical a sí misma, `index, follow`, title nuevo en producción |
| `/en/contact` | NEUTRAL | Crawled - currently not indexed | Contenido en inglés desde #95; esperar nuevo rastreo |
| `/contact/gracias` | NEUTRAL | URL is unknown to Google | Correcto: sin enlaces, `noindex`, fuera del sitemap. Para un rastreador sin cookie responde 307 a `/contact`, así que el `noindex` no llega a leerse (ver backlog) |

## 4 · Lo que mejoró

- Posición media de las consultas visibles: 45,7 → 31,3 (efecto del copy web v2 y de la reindexación de `/lo-que-hacemos`).
- Impresiones no-marca: 159 → 188.
- `/contact` pasó de redirigir a `/agendar` en el mapa a ser página propia indexada (#94, #95, D-013); fila nueva en el keyword map (navegacional, "contacto Cabana Data").
- Advertencias de lint 24 → 22.

## 5 · Oportunidades de GSC (no-marca)

Todas con 0 clics. Cruce con la página objetivo (STRATEGY §3):

- **`data consulting`** (29 imp., posición 12,8) y **`consultora de datos`** (5, 8,6): cercanas a top 10. La página que debería recibirlas es `/lo-que-hacemos/modernizacion-de-datos` (40 imp., posición 17,9). Hoy parte de esa demanda aún cae en `/capacidades/consultoria-de-datos` (101 imp., posición 31,6), que redirige 301: Google sigue mostrando la URL vieja.
- **`modernización de datos`** (23, 21,1) y **`servicios de modernizacion de datos`** (4, 49,5): su página objetivo ya existe.
- **`agentes de ia personalizados`** (14, 56,1) y variantes: `/lo-que-hacemos/automatizacion-con-agentes-de-ia` (es) y su par en inglés (7 imp., posición 5,6) reciben poco. Revisar si `agentes de ia personalizados` aparece como término secundario del brief.
- **`somos una empresa mediana y queremos empezar con ia…`** (5, 4,2) y **`¿dónde puedo encontrar servicios de datos empresariales`** (4, 3,5): consultas largas con posición muy alta y 0 clics; son intención informativa → blog (STRATEGY §3).
- **Canibalización:** `/capacidades/*` y `/capacidades` siguen sumando impresiones (101 + 28 + 18) mientras las páginas nuevas reciben menos. Es la transición de los 301; no es acción nueva.
- `/contact`: 9 impresiones, posición 18,1, 0 clics (navegacional; sin acción).

## 6 · Fuentes sin datos

- **DataForSEO, PageSpeed Insights y Moz/Bing:** sin acceso (STRATEGY §6). Core Web Vitals, top 10 por término y dominios de referencia: sin datos.
- **Leads orgánicos y prospectos fuera del envase:** sin datos. El formulario nuevo ya guarda página de aterrizaje, origen y UTM en ClickUp, pero solo si la persona acepta cookies; no hay aún contactos reales medidos.
- **GA4:** no consultado en esta corrida.
