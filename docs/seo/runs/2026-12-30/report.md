# Corrida SEO · 2026-12-30

Corrida solapada: comparte 5 de 7 días de ventana GSC con la de `2026-12-28`. Etapa actual: **1 · Técnica**. Estado: **igual o mejor en técnica, sin regresiones**; las advertencias de lint suben de 10 a 20, casi todas por las guías en PDF que solo existen en español.

Contexto: corrida pedida por Walter para revisar el sitio después de los cambios del 28 al 30 de diciembre: Ruta de Datos e IA (#126, #127, #128), AI First Move (#132, #133, #134), blog (#117 a #119, #122 a #124), menú, Inicio y Contacto (#135, #136). El último cambio se publicó el mismo día de la corrida.

**Límite de lectura:** la ventana de Search Console termina el 27 de diciembre. Ninguno de esos cambios está dentro, así que esta corrida valida el estado técnico del sitio, no su efecto en búsquedas.

## 1 · KPIs

| Métrica | Anterior | Actual | Meta |
|---|---|---|---|
| Errores de `seo-lint` | 0 | 0 | 0 |
| Advertencias de `seo-lint` (estático + vivo) | 10 | 20 | ≤ 5, todas justificadas |
| Páginas del sitemap con hreflang | 39 de 39 | 39 de 39 | 100 % de las que tienen par |
| Redirects del mapa aplicados | 29/40 | 29/40 | 100 % de los confirmados |
| Páginas objetivo indexadas | 14/15 | 15/15 | 100 % |
| Clics GSC 7 días | 5 | 1 | crecimiento |
| Impresiones GSC 7 días | 384 | 276 | crecimiento |
| Clics no-marca | 0 | 0 | meta inicial 30 / mes |
| Impresiones no-marca | 126 | 44 | crecimiento |
| Posición media (consultas visibles) | 28,4 | 26,2 | top 10 |
| Regresiones de drift | 0 | 0 | 0 |

Los KPIs técnicos se comparan con la corrida del 2026-12-28. Los de GSC, con la fila del 2026-12-20 (ventana 11–17 dic), la última con al menos 7 días de antigüedad. GSC actual: 21–27 dic. La ventana inmediata anterior (14–20 dic) dio 3 clics, 323 impresiones, 82 no-marca y posición 29,2. La fila del 2026-12-28 (19–25 dic) dio 3 clics, 271 impresiones y 48 no-marca.

## 2 · Regresiones

Ninguna. Hay 0 errores de lint, las 15 páginas objetivo responden 200 y están indexadas, y todo el drift tiene un PR que lo explica (§5).

**Advertencias nuevas de lint: 14 `i18n-parity`.** Son claves que existen en español y no en inglés: la descarga de las guías en PDF en `aiFirstMove.guide.*` (4) y `rutaDatosIa.guide.*` (4), sus enlaces en `cta.guideLink` (2) y en `footer.guides.*` (2), y la tarjeta de ejemplo `rutaDatosIa.example.card*` (2). Las guías solo existen en español.

## 3 · Indexación de páginas objetivo

15 de 15 indexadas, con la canónica respetada en todas. Es la primera vez que se cumple con la lista de 15.

| URL | Veredicto | Estado | Último rastreo | Canónica |
|---|---|---|---|---|
| / | PASS | Submitted and indexed | 2026-12-30 | ✓ |
| /en | PASS | Submitted and indexed | 2026-12-27 | ✓ |
| /ruta-de-datos-e-ia | PASS | Submitted and indexed | 2026-12-23 | ✓ |
| /en/ruta-de-datos-e-ia | PASS | Submitted and indexed | 2026-12-28 | ✓ |
| /ai-first-move | PASS | Submitted and indexed | 2026-12-10 | ✓ |
| /en/ai-first-move | PASS | Submitted and indexed | 2026-10-31 | ✓ |
| /lo-que-hacemos | PASS | Submitted and indexed | 2026-12-30 | ✓ |
| /en/lo-que-hacemos | PASS | Submitted and indexed | 2026-11-20 | ✓ |
| /lo-que-hacemos/modernizacion-de-datos | PASS | Submitted and indexed | 2026-12-28 | ✓ |
| /lo-que-hacemos/automatizacion-con-agentes-de-ia | PASS | Submitted and indexed | 2026-12-22 | ✓ |
| /lo-que-hacemos/conocimiento-empresarial | PASS | Submitted and indexed | 2026-12-26 | ✓ |
| /lo-que-hacemos/ciencia-de-datos-y-machine-learning | PASS | Submitted and indexed | 2026-12-21 | ✓ |
| /lo-que-hacemos/productos-digitales | PASS | Submitted and indexed | 2026-12-24 | ✓ |
| /como-trabajamos | PASS | Submitted and indexed | 2026-12-20 | ✓ |
| /en/how-we-work | PASS | Submitted and indexed | 2026-11-30 | ✓ |

- `/en/ruta-de-datos-e-ia` pasa de desconocida a indexada.
- **Google aún muestra versiones anteriores de las páginas que más cambiaron.** `/ai-first-move` (rastreada el 10 dic), `/en/ai-first-move` (31 oct, 60 días) y `/ruta-de-datos-e-ia` (23 dic) se reescribieron después de esas fechas. Pedir la indexación de esas tres URL en Search Console es un paso manual que acelera el rastreo.

**Consulta adicional, fuera del conteo:** `/contact` y `/en/contact` están indexadas (rastreo del 23 dic; `/en/contact` no lo estaba el 29 nov). Las retiradas `/capacidades/consultoria-de-datos` (rastreo del 7 nov) y `/en/capacidades` (31 oct) siguen indexadas porque Google aún no ha visto su 301.

## 4 · Revisión adicional del sitio publicado

Se recorrieron las 39 URL del sitemap y se probaron los 81 destinos internos que enlazan.

- Ningún enlace interno roto.
- Un solo H1 por página y datos estructurados con JSON válido en las 39.
- Todas las imágenes de las 11 páginas revisadas a mano tienen atributo `alt`.
- Las dos guías en PDF responden 200 en `media.cabanadata.com`, y la ruta anterior de AI First Move redirige con 301.
- `/casos-de-exito` responde 404 y no está en el sitemap, como corresponde a una página sin publicar.
- `llms.txt` ya describe los servicios con los textos nuevos.

**Hallazgo nuevo: páginas en inglés con enlaces internos que pasan por una redirección.** No son errores, pero cada una agrega un salto:

| Página | Enlaza a | Redirige a |
|---|---|---|
| `/en/posts` | 12 artículos en `/en/posts/<slug>` | `/posts/<slug>` (solo existen en español) |
| `/en` y `/en/lo-que-hacemos` | `/en/como-trabajamos` | `/en/how-we-work` |

Origen: el `Link` con idioma en `components/posts/post-card.tsx`, y en `method-section.tsx` y `team-section.tsx`.

## 5 · Drift (contra baselines del 2026-12-28)

Los datos estructurados se compararon valor por valor: no se perdió ningún tipo.

| URL | Hallazgos | Explicación |
|---|---|---|
| `/ai-first-move`, `/en/ai-first-move` | WARNING title, meta description y schema; INFO h2 y contenido | Esperado: página nueva (#132) |
| `/ruta-de-datos-e-ia`, `/en/ruta-de-datos-e-ia` | WARNING schema; INFO h2 y contenido | Esperado: textos y preguntas frecuentes nuevos (#126, #127) |
| `/`, `/en` | WARNING schema; INFO h2 y contenido | Esperado: Inicio (#135, #136) |
| Las otras 9 | WARNING schema; INFO contenido | Esperado: el único dato que cambia es el cargo de Walter, "Director general" (#135) |

Baselines nuevas capturadas para las 15 URL el 2026-12-30, todas en 200.

## 6 · Lo que mejoró y advertencias que persisten

- Titles de AI First Move en 60 caracteres, en español y en inglés (#132): se resuelven 4 `title-length`.
- AI First Move ya no contiene la frase "primero conviene un proyecto de Modernización de datos" (#132): revisar el cierre de B-082.
- Primera medición con 15 de 15 páginas objetivo indexadas.

Persisten 6 advertencias: `title-length` de `/como-trabajamos` (64 caracteres; estático y en vivo), `benchmark` en `comoTrabajamos.notDo.items.0`, `sitemap-redirected` en `/posts` y `/en/posts`, y `redirect-temporary` en `/case-studies`.

## 7 · Oportunidades de GSC

Cifras pequeñas y con la semana de Navidad dentro: indican dirección, no tendencia.

- **El cluster de consultoría de datos sigue cayendo en una URL retirada.** `/capacidades/consultoria-de-datos` tiene 40 impresiones, la segunda del sitio: "consultoria de ingenieria de datos" (7 imp., pos. 55,7), "servicios de consultoria de ingenieria de datos" (6; 55,7) "data consulting" (8; 8,5) y "consultoria de arquitectura de datos" (5; 37). Esta última se reparte con `/posts?category=software-architecture` (6; 75,7).
- **"data consulting"**: 8 impresiones en posición 8,5, la consulta no-marca con mejor posición y volumen. La ventana anterior dio 16 en posición 9.
- **"modernización de datos"** no registra impresiones en esta ventana (5 en la anterior, pos. 26). Inicio, que la tiene como término principal (Q24), aún no aparece.
- `/lo-que-hacemos/modernizacion-de-datos` mejora de posición 19,4 a 3,8, con 5 impresiones.
- "ruta ia" (3 imp., pos. 7,7) sigue sin llegar a `/ruta-de-datos-e-ia`; el subdominio `ruta-ai.cabanadata.com` sube de 2 a 8 impresiones.
- `/en` es la página con más impresiones (63 → 82) y pasa de 2 clics a 0.

## 8 · Fuentes sin datos

- Core Web Vitals, DataForSEO y Moz/Bing: sin acceso, igual que en las corridas anteriores (STRATEGY §6). El drift se corrió con `--skip-cwv`. Las páginas cambiaron de imágenes y de diseño, así que su velocidad queda **sin validar**.
- Efecto de los cambios del 28 al 30 de diciembre en búsquedas: la primera ventana de 7 días completos posterior (31 dic–6 ene) se puede consultar desde el 2027-01-09.
