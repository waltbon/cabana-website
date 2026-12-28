# Corrida semanal SEO · 2026-12-28

Etapa actual: **1 · Técnica**. Estado: **mejor en técnica, peor en búsqueda**. El lint baja de 26 a 10 advertencias y no hay regresiones, pero las impresiones caen 29 % (384 → 271) y las no-marca, 62 % (126 → 48). Son cifras pequeñas y la ventana incluye la semana de Navidad: con una sola semana no se puede atribuir la caída a los cambios de copy.

Contexto: 8 días desde la corrida del 2026-12-20, sin solape. La corrida se hizo en dos partes el mismo día (lint primero; Search Console, indexación, drift, brief y PR después). Desde la anterior se mergearon, entre otros: Ruta de Datos e IA en lugar de Ruta IA (#107, #113), copy v3 y "hablar con un experto" (#106), tono nuevo (#109), títulos más formales (#112), textos de Lo que hacemos (#114), Inicio con marcas y equipo (#111), H2 e ilustraciones (#104, #105) y alineación SEO con la guía v3.0 (#103).

**PR abiertos:** ninguno al 2026-12-28. Todo lo revisado está en `main` y en producción.

## 1 · KPIs

| Métrica | Anterior (2026-12-20) | Actual | Meta |
|---|---|---|---|
| Errores de `seo-lint` | 0 | 0 | 0 |
| Advertencias de `seo-lint` (estático + vivo) | 26 | 10 | ≤ 5, todas justificadas |
| Páginas del sitemap con hreflang | 41 de 42 | 39 de 39 | 100 % de las que tienen par |
| Redirects del mapa aplicados | 23/40 | 29/40 | 100 % de los confirmados |
| Páginas objetivo indexadas | 14/14 | 14/15 | 100 % |
| Clics GSC 7 días | 5 | 3 | crecimiento |
| Impresiones GSC 7 días | 384 | 271 | crecimiento |
| Clics no-marca | 0 | 0 | meta inicial 30 / mes |
| Impresiones no-marca | 126 | 48 | crecimiento |
| Posición media (consultas visibles) | 28,4 | 28,5 | top 10 |
| Regresiones de drift | 0 | 0 | 0 |

GSC actual: 19–25 dic. Anterior: fila del 2026-12-20 (11–17 dic). La ventana inmediata anterior (12–18 dic) dio 4 clics, 370 impresiones, 107 no-marca y posición 29,9 (`node scripts/gsc-summary.mjs`).

La ventana incluye 5 días (21–25 dic) con el title v3 de Inicio. La primera ventana de 7 días completos con ese title (21–27 dic) se puede consultar desde el 2026-12-30.

## 2 · Regresiones

Ninguna. Todo el drift tiene PR que lo explica (§4), hay 0 errores de lint, las 15 páginas objetivo responden 200 y ninguna página que estaba indexada dejó de estarlo.

Hallazgos nuevos de lint (ambos `title-length`, el mismo title): `/como-trabajamos`, "Cómo trabajamos con su empresa, de principio a fin | Cabana Data", 64 caracteres (máx. 60).

## 3 · Indexación de páginas objetivo

14 de 15 indexadas, con la canónica respetada en las 14. La lista pasa de 14 a 15 URL: sale `/ruta-ia` y entran las dos de Ruta de Datos e IA.

| URL | Veredicto | Estado | Último rastreo | Canónica |
|---|---|---|---|---|
| / | PASS | Submitted and indexed | 2026-12-28 | ✓ |
| /en | PASS | Submitted and indexed | 2026-12-27 | ✓ |
| /ruta-de-datos-e-ia | PASS | Submitted and indexed | 2026-12-23 | ✓ |
| /en/ruta-de-datos-e-ia | NEUTRAL | URL is unknown to Google | nunca | — |
| /ai-first-move | PASS | Submitted and indexed | 2026-12-10 | ✓ |
| /en/ai-first-move | PASS | Submitted and indexed | 2026-10-31 | ✓ |
| /lo-que-hacemos | PASS | Submitted and indexed | 2026-12-21 | ✓ |
| /en/lo-que-hacemos | PASS | Submitted and indexed | 2026-11-20 | ✓ |
| /lo-que-hacemos/modernizacion-de-datos | PASS | Submitted and indexed | 2026-12-28 | ✓ |
| /lo-que-hacemos/automatizacion-con-agentes-de-ia | PASS | Submitted and indexed | 2026-12-22 | ✓ |
| /lo-que-hacemos/conocimiento-empresarial | PASS | Submitted and indexed | 2026-12-26 | ✓ |
| /lo-que-hacemos/ciencia-de-datos-y-machine-learning | PASS | Submitted and indexed | 2026-12-21 | ✓ |
| /lo-que-hacemos/productos-digitales | PASS | Submitted and indexed | 2026-12-24 | ✓ |
| /como-trabajamos | PASS | Submitted and indexed | 2026-12-20 | ✓ |
| /en/how-we-work | PASS | Submitted and indexed | 2026-11-30 | ✓ |

- `/en/ruta-de-datos-e-ia` no es una regresión: es nueva (#113, mergeado el 2026-12-26), responde 200, está en el sitemap y enlazada desde `/en`. Google aún no la descubre.
- Google aún no ha visto los textos nuevos de varias páginas, porque su último rastreo es anterior al cambio: `/como-trabajamos` y `/en/how-we-work` (#106, 2026-12-21), `/ai-first-move` (rastreada el 2026-12-10) y `/en/ai-first-move` (58 días sin rastreo), y `/lo-que-hacemos`, `/en/lo-que-hacemos`, ciencia de datos, automatización y productos digitales (#112 y #114, 2026-12-25 y 26).

**URLs retiradas que Google no ha vuelto a rastrear** (consulta adicional, fuera del conteo de páginas objetivo):

| URL | Veredicto | Último rastreo | Canónica elegida por Google |
|---|---|---|---|
| /capacidades/consultoria-de-datos | PASS | 2026-11-07 | ella misma |
| /en/capacidades | PASS | 2026-10-31 | ella misma |

Siguen indexadas porque su último rastreo es anterior al 301. Por eso no consolidan en `/lo-que-hacemos/*`: Google aún no ha visto la redirección.

## 4 · Drift (contra baselines del 2026-12-20)

| URL | Hallazgos | Explicación |
|---|---|---|
| `/como-trabajamos`, `/en/how-we-work` | CRITICAL `h1_changed`; WARNING title, meta description y schema; INFO h2 y contenido | Esperado: Cómo trabajamos v3 (#106) |
| `/`, `/en` | WARNING meta description y schema; INFO h2 y contenido | Esperado: description del tono nuevo (#109); en el schema solo cambia Ruta IA por Ruta de Datos e IA (#107) |
| `/ai-first-move`, `/en/ai-first-move` | WARNING schema; INFO h2 y contenido | Esperado: preguntas frecuentes reescritas (#107, #109, #112) |
| `/lo-que-hacemos`, `/en/lo-que-hacemos`, `/lo-que-hacemos/modernizacion-de-datos` | WARNING schema; INFO h2 y contenido | Esperado: respuestas de las preguntas frecuentes (#112, #114) |
| Las otras 4 áreas | INFO h2 y contenido | Esperado: títulos y textos (#112, #114) |
| `/ruta-de-datos-e-ia`, `/en/ruta-de-datos-e-ia` | Sin baseline previa | Páginas nuevas (#107, #113): primera baseline |

El schema se comparó valor por valor: no se perdió ningún tipo. Baselines nuevas capturadas para las 15 URL el 2026-12-28, todas en 200.

## 5 · Lo que mejoró y advertencias que persisten

- Redirects aplicados 23 → 29 de 40; quedan 10 pendientes y 1 temporal (`/case-studies`, 307).
- hreflang completo: ya no está `/ruta-ia` sin par; `/en/ruta-de-datos-e-ia` publicada (#113).
- `sitemap-redirected`: de 6 a 2 (`/posts` y `/en/posts`).
- Resueltos: `i18n-parity` (4), `precio-publicado` (2), `ruta-ia-validada`, `marca-consultoria-ia`, `ia-prueba-de-orden`, 2 de 3 `benchmark` y el title largo de `/en/how-we-work`.
- `/ruta-de-datos-e-ia` indexada a los pocos días de publicarse (#107).

Persisten 10 advertencias: `title-length` en `/ai-first-move`, `/en/ai-first-move` y `/como-trabajamos` (6, estático y en vivo), `benchmark` en `comoTrabajamos.notDo.items.0`, `sitemap-redirected` en `/posts` y `/en/posts`, y `redirect-temporary` en `/case-studies`.

## 6 · Oportunidades de GSC

Se consultó también `query` + `page` juntas (`gsc-query-page.json`), para saber qué URL recibe cada consulta.

- **"modernización de datos" no se reparte entre dos páginas.** En las dos ventanas solo la recibe `/lo-que-hacemos/modernizacion-de-datos` (7 imp., pos. 24,3 → 1 imp., pos. 27). Inicio, que la tiene como término principal (Q24), aún no aparece. Con 1 impresión no es concluyente.
- **El cluster "ingeniería / arquitectura de datos" cae en una URL retirada.** `/capacidades/consultoria-de-datos` recibe "consultoría de ingeniería de datos" (7 imp., pos. 57,7), "servicios de consultoría de ingeniería de datos" (6; 60,2), "consultoría de arquitectura de datos" (6; 40), "consultora data" (4; 40,2) y "data consulting" (4; 9,2). Ninguna página de servicio vigente recibe esas consultas.
- **"consultoría de arquitectura de datos" sí se reparte**: además de la anterior, `/posts?category=software-architecture` (7 imp., pos. 77,1), una URL de filtro del blog.
- **"ruta ia" y "ruta ai" las recibe `ruta-ai.cabanadata.com`** (3 imp., pos. 7,7, y 1, pos. 9), no `/ruta-de-datos-e-ia`. El subdominio pasa de 2 a 10 impresiones (9 en su portada y 1 en `/evaluation`).
- **De dónde sale la caída** (12–18 dic → 19–25 dic): `/capacidades/consultoria-de-datos` 76 → 42, `/capacidades/producto-digital` 16 → 0, `/posts/piloto-vs-produccion-ia` 24 → 8, `/posts/por-donde-empezar-con-ia` 19 → 5, Inicio 37 → 22 (con mejor posición, 15,6 → 4,5). `/en` sube 59 → 76.
- Preguntas largas con buena posición y sin clics: "¿cuál es un buen punto de partida para aprender sobre ia…?" (3 imp., pos. 4) y "¿cuánto demora la modernización de datos…?" (1 imp., pos. 1).

## 7 · Contraste con el brief de Marketing (v3.3, 25 dic 2026)

Leído del Google Doc el 2026-12-28. Se revisó el texto visible de las 39 URL del sitemap con una búsqueda de frases que el brief retira o prohíbe; no es una revisión completa de copy.

**Coincide:** ninguna página muestra precio; las páginas de servicio y de área en español no usan las frases retiradas; la duración de la llamada solo aparece en Contacto; las cinco áreas y Ruta de Datos e IA cierran con "Cuéntenos qué necesita lograr"; cada área muestra su caso con cifra en español.

**No coincide:**

1. **Mensajes retirados que siguen publicados.** El title "Invertir en IA sin ordenar sus datos sale caro" (`/posts/inversion-en-ia`) choca con §1.4 y §11 (los datos no son condición previa); el resumen y la tesis del artículo dicen lo mismo. "La IA propone, su equipo decide", retirada en §1.4, sigue en el title de `/posts/agentes-de-ia-supervision-humana`, en tres posts más (`casos-de-uso-de-ia`, `empresa-lista-para-ia-checklist` y `piloto-vs-produccion-ia`) y en una pregunta de `/en/ai-first-move`. Esa frase ya tiene textos propuestos, sin aprobar, en `initiatives/tono-nuevo-blog-y-guias.md`; los otros dos casos no están en la iniciativa. `/posts/roi-de-ia` cierra con "Si aún no sabe por dónde empezar", que §2 y §11 piden evitar.
2. **Privacidad** presenta Ruta de Datos e IA como ejemplo de "diagnósticos" (`/privacidad`); §3.4 pide no llamarla diagnóstico. Es texto legal: no se toca sin aprobación.
3. **Título SEO de Inicio:** el brief §6 lo da por pendiente, pero Q24 ya lo decidió y está publicado. Falta actualizar el Doc.
4. **Puntero del repo desactualizado:** `docs/content/BRIEF-MARKETING.md` cita la v3.0 y la sección de Ruta IA; el Doc va por v3.3 con Ruta de Datos e IA.
5. **Términos por definir:** el brief confirma que los de Ruta de Datos e IA salen de la investigación SEO de este repo, y que "consultoría de IA Costa Rica" no es término principal.

## 8 · Fuentes sin datos

- Core Web Vitals, DataForSEO y Moz/Bing: sin acceso, igual que en las corridas anteriores (STRATEGY §6). El drift se corrió con `--skip-cwv`.
