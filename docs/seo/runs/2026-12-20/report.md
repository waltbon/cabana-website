# Corrida semanal SEO · 2026-12-20

Etapa actual: **1 · Técnica**. Estado: **igual**, con 0 errores e indexación 14/14. Es la **línea base** del cambio de título de Inicio (Q24, #102, desplegado el 2026-12-20).

Contexto: primera corrida desde el 2026-11-29 (21 días, sin solape). Desde entonces se mergearon #95–#98 (contacto, analítica sin cookies, baseline Inicio/equipo), #101 (guía de tono v3.0) y #102 (Inicio v3: título "Modernización de datos en Costa Rica | Cabana Data", `footer.tagline` de Q23). Producción ya sirve el título nuevo (verificado con curl).

**Cómo leer esta línea base.** La ventana GSC (11–17 dic) es anterior al título nuevo: mide el sitio con el título v2. El efecto del cambio se verá desde la ventana que empiece el 2026-12-21 (corrida del 2026-12-30 o posterior). El lint se corrió con las reglas de la rama `feat/seo-guia-v3` (reglas v3 nuevas y posts sin precio); ver §5.

## 1 · KPIs

| Métrica | Anterior (2026-11-29) | Actual | Meta |
|---|---|---|---|
| Errores de `seo-lint` | 0 | 0 | 0 |
| Advertencias de `seo-lint` (estático + vivo) | 22 | 26 | ≤ 5, todas justificadas |
| Páginas del sitemap con hreflang | 41 de 42 | 41 de 42 | 100 % de las que tienen par |
| Redirects del mapa aplicados | 23/40 | 23/40 | 100 % de los confirmados |
| Páginas objetivo indexadas | 14/14 | 14/14 | 100 % |
| Clics GSC 7 días | 4 | 5 | crecimiento |
| Impresiones GSC 7 días | 362 | 384 | crecimiento |
| Clics no-marca | 0 | 0 | meta inicial 30 / mes |
| Impresiones no-marca | 188 | 126 | crecimiento |
| Posición media (consultas visibles) | 31,3 | 28,4 | top 10 |
| Regresiones de drift | 0 | 0 | 0 |

GSC anterior = fila del 2026-11-29 (ventana 20–26 nov). Ventana inmediata anterior de esta corrida (4–10 dic): 1 clic, 402 impresiones, 159 no-marca, posición 31,4 (`node scripts/gsc-summary.mjs`).

Advertencias: +4 netas. Suben por las reglas nuevas (`ia-prueba-de-orden` 1, `marca-consultoria-ia` 1 al ampliarla a todo el sitio, `precio-publicado` 2 restantes tras corregir su patrón) y bajan por los 9 precios retirados de los posts. Detalle en §5.

## 2 · Regresiones

Ninguna. Todo el drift tiene PR que lo explica.

## 3 · Indexación de páginas objetivo

14/14 `PASS` ("Submitted and indexed"), canónica respetada en todas. `/` rastreada el 2026-12-19 (antes del título nuevo); `/como-trabajamos` el 2026-12-20. `/en/ai-first-move` lleva sin rastrear desde el 2026-10-31.

| URL | Veredicto | Último rastreo | Canónica |
|---|---|---|---|
| / | PASS | 2026-12-19 | ✓ |
| /en | PASS | 2026-12-10 | ✓ |
| /ruta-ia | PASS | 2026-12-06 | ✓ |
| /ai-first-move | PASS | 2026-12-10 | ✓ |
| /en/ai-first-move | PASS | 2026-10-31 | ✓ |
| /lo-que-hacemos | PASS | 2026-12-01 | ✓ |
| /en/lo-que-hacemos | PASS | 2026-11-20 | ✓ |
| /lo-que-hacemos/modernizacion-de-datos | PASS | 2026-12-10 | ✓ |
| /lo-que-hacemos/automatizacion-con-agentes-de-ia | PASS | 2026-12-10 | ✓ |
| /lo-que-hacemos/conocimiento-empresarial | PASS | 2026-12-12 | ✓ |
| /lo-que-hacemos/ciencia-de-datos-y-machine-learning | PASS | 2026-11-23 | ✓ |
| /lo-que-hacemos/productos-digitales | PASS | 2026-12-14 | ✓ |
| /como-trabajamos | PASS | 2026-12-20 | ✓ |
| /en/how-we-work | PASS | 2026-11-30 | ✓ |

## 4 · Drift (contra baselines del 2026-12-18)

| URL | Hallazgos | Explicación |
|---|---|---|
| `/`, `/en` | CRITICAL `h1_changed`; WARNING `title_changed`, `meta_description_changed`, `schema_modified`; INFO h2, contenido | Esperado: Inicio v3 (#102, Q24) |
| Las otras 12 | WARNING `schema_modified` (11), INFO `content_hash_changed` (12) | Esperado: la `description` de la Organization sale de `footer.tagline`, que cambió en #102 (Q23). Verificado en `/como-trabajamos`: "Cabana Data moderniza los datos y la tecnología…" |

Baselines nuevas capturadas al cierre de esta corrida para las 14 URL.

## 5 · Lint con las reglas v3 (rama `feat/seo-guia-v3`)

- `marca-consultoria-ia` ampliada a todo el sitio en español (messages + posts) y `contacto` sumado a los namespaces revisados: **1 hit**, `contacto.meta.description` ("Cabana Data es una consultoría de IA en Costa Rica…"). Sigue en warning.
- `ia-prueba-de-orden` (nueva): **1 hit**, `areasImpacto.modernizacion-de-datos.change.items.4` ("Una base que acelera la IA que venga después…"). 0 en posts.
- `precio-publicado`: el patrón `USD ?[0-9]` no detectaba cifras de más de un dígito; corregido a `USD ?[0-9][0-9.,]*`. Quedan **2 hits** (`rutaIa.pricing.price` y `.tax` en inglés), pendientes de Walter.
- Persisten: `benchmark` 3 (D-002), `title-length` 3+3 (C20 y `/en/how-we-work`), `i18n-parity` 4, `ruta-ia-validada` 1 (D-003), `sitemap-redirected` 6, `hreflang-missing` `/ruta-ia` (Q20), `/case-studies` 307.

## 6 · Oportunidades de GSC

- **"modernización de datos"**: 7 impresiones, posición 24,3 (anterior 9 imp., 22,8). Es el término nuevo de Inicio; hoy no se puede saber qué URL las recibe (la API se consultó por consulta y por página por separado). `/lo-que-hacemos/modernizacion-de-datos` tuvo 17 impresiones en posición 14,3. Vigilar canibalización (C22).
- **Cluster "ingeniería de datos"**: "consultoría de ingeniería de datos" (6 imp., 56), "servicios de consultoría de ingeniería de datos" (6 imp., 39,7), "consultoría en ingeniería de datos" (5 imp., 67), y en la ventana previa "ingeniería de datos" y "contratar ingenieros de datos costa rica". Ninguna página lo tiene como término principal: respalda la opción A de C22.
- Preguntas largas tipo LLM con posición 1–6 ("¿cuánto demora la modernización de datos…?", "¿dónde puedo encontrar servicios de datos empresariales…?").
- `/capacidades/consultoria-de-datos` sigue con 88 impresiones (posición 29,7) aunque redirige a `/lo-que-hacemos`: Google aún no consolida.
- Posts con posición buena y CTR 0: `/posts/piloto-vs-produccion-ia` (26 imp., 4,5) y `/posts/por-donde-empezar-con-ia` (23 imp., 8,1).

## 7 · Fuentes sin datos

- DataForSEO, PageSpeed, Moz/Bing: sin acceso (STRATEGY §6). Core Web Vitals sin medir (`--skip-cwv`).
