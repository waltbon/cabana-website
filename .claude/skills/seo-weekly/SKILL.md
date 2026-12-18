---
name: seo-weekly
description: Corrida semanal del ciclo SEO de cabanadata.com. Mide (seo-lint en vivo, Search Console, drift), escribe el reporte en docs/seo/runs/<fecha>/, agrega la fila de KPIs a docs/seo/metrics.csv y actualiza el backlog con el agente seo-strategist. Usar cuando digan "corrida semanal SEO", "/seo-weekly", "¿cómo va el SEO esta semana?" o desde la tarea programada. No cambia código del sitio.
---

# /seo-weekly

Mide, compara con la semana anterior y deja el backlog al día. **No toca código del sitio ni copy.** Los cambios los hace `/seo-fix`.

Lee primero `docs/seo/STRATEGY.md` (metas y definición de no-marca).

## 0 · Preparación

```bash
RUN=docs/seo/runs/$(date +%F)
mkdir -p "$RUN"
SEO=$(ls -d ~/.claude/plugins/cache/agricidaniel-claude-seo/claude-seo/*/ | tail -1)
PY=~/.cache/claude-seo/venv/bin/python
PREV=$(ls -d docs/seo/runs/20*/ | sed 's#.*/runs/##; s#/##' | grep -v "^$(date +%F)$" | tail -1)
DAYS=$(( ( $(date +%s) - $(date -j -f %F "$PREV" +%s) ) / 86400 ))
echo "Corrida anterior: $PREV (hace $DAYS días)"
```

**Corrida solapada (B-059).** Si `DAYS` es menor que 7, la ventana de GSC comparte días con la de `$PREV` y sus cifras no son una semana nueva. La corrida sigue (lint, drift e indexación sí miden el estado de hoy), pero:

- la línea de estado del reporte lo dice primero: "Corrida solapada: comparte N de 7 días de ventana GSC con la de `$PREV`";
- la columna "anterior" de los KPIs de GSC sale de la última fila de `metrics.csv` con al menos 7 días de antigüedad, no de `$PREV`; dilo bajo la tabla;
- la nota de la fila en `metrics.csv` empieza con `SOLAPADA con $PREV;`. Esas filas no cuentan como semana para el criterio de salida de etapa (STRATEGY §2).

Si `$PY` no existe, crea el venv una sola vez:

```bash
python3 -m venv ~/.cache/claude-seo/venv && ~/.cache/claude-seo/venv/bin/pip install -q -r "$SEO/requirements.txt"
```

Si falla una fuente (credenciales, red, cuota), sigue con las demás y anota "sin datos: <motivo>" en el reporte. Nunca estimes un número que no mediste.

## 1 · Recolectar (en paralelo)

**Lint en vivo**: copy, rutas, hreflang, titles y redirects en producción.

```bash
node scripts/seo-lint.mjs --live https://cabanadata.com --json > "$RUN/lint.json"
```

**Search Console**: últimos 7 días completos y los 7 anteriores. GSC tiene ~2 días de retraso, así que termina la ventana hace 3 días.

```bash
END=$(date -v-3d +%F); START=$(date -v-9d +%F)
PEND=$(date -v-10d +%F); PSTART=$(date -v-16d +%F)
for dims in query page; do
  $PY "$SEO/scripts/gsc_query.py" --property sc-domain:cabanadata.com --start-date $START --end-date $END --dimensions $dims --json > "$RUN/gsc-$dims.json"
  $PY "$SEO/scripts/gsc_query.py" --property sc-domain:cabanadata.com --start-date $PSTART --end-date $PEND --dimensions $dims --json > "$RUN/gsc-$dims-prev.json"
done
```

**Drift** de las páginas objetivo contra su última baseline. Usa siempre `scripts/seo-drift.py`, no `drift_compare.py` directo: el plugin envía `Accept-Language: en-US` fijo y, desde Q21, el sitio redirige esas peticiones a `/en/...`. El script manda `es` o `en` según la URL (B-056) y avisa en stderr si una URL redirigió:

```bash
for p in / /en /ruta-ia /ai-first-move /en/ai-first-move /lo-que-hacemos /en/lo-que-hacemos /lo-que-hacemos/modernizacion-de-datos /lo-que-hacemos/automatizacion-con-agentes-de-ia /lo-que-hacemos/conocimiento-empresarial /lo-que-hacemos/ciencia-de-datos-y-machine-learning /lo-que-hacemos/productos-digitales /como-trabajamos /en/how-we-work; do
  SEO="$SEO" $PY scripts/seo-drift.py compare "https://cabanadata.com$p" --skip-cwv
done > "$RUN/drift.txt" 2>&1
```

**URL Inspection** de las páginas objetivo de STRATEGY §3 que existen hoy. Cuando se publique una ruta pendiente de §3 (`/casos`, slugs propios en inglés), agrégala a esta lista y a la de drift. Son 14 consultas; las URLs `/en/lo-que-hacemos/*` se agregan cuando se resuelva B-008; la cuota es de 2000 por día y propiedad.

```bash
printf 'https://cabanadata.com%s\n' / /en /ruta-ia /ai-first-move /en/ai-first-move /lo-que-hacemos /en/lo-que-hacemos /lo-que-hacemos/modernizacion-de-datos /lo-que-hacemos/automatizacion-con-agentes-de-ia /lo-que-hacemos/conocimiento-empresarial /lo-que-hacemos/ciencia-de-datos-y-machine-learning /lo-que-hacemos/productos-digitales /como-trabajamos /en/how-we-work > "$RUN/inspect-urls.txt"
$PY "$SEO/scripts/gsc_inspect.py" --batch "$RUN/inspect-urls.txt" --site-url sc-domain:cabanadata.com --json > "$RUN/gsc-inspect.json"
```

El script termina con código 0 aunque fallen las consultas: revisa `summary.error` y el campo `error` de cada resultado (403 = permisos en la propiedad, 429 = cuota). Si todas fallan, la métrica queda "sin datos".

**URL Inspection de vigilancia** (B-061): URLs que no son páginas objetivo pero que conviene seguir. Va en un archivo aparte y **no cuenta** en `target_indexed` ni en `target_pages`. Hoy son dos grupos:

- URLs redirigidas (301) que siguen con impresiones en GSC: `/capacidades/*` y `/en/capacidades`, que apuntan a `/lo-que-hacemos/*`.
- Posts con posición alta (≤ 10) y CTR 0, para saber si Google ya rastreó el title vigente.

```bash
printf 'https://cabanadata.com%s\n' /capacidades/consultoria-de-datos /capacidades/producto-digital /capacidades/ingenieria-de-datos /capacidades/agentes-ia-a-medida /en/capacidades /posts/por-donde-empezar-con-ia /posts/piloto-vs-produccion-ia > "$RUN/watch-urls.txt"
$PY "$SEO/scripts/gsc_inspect.py" --batch "$RUN/watch-urls.txt" --site-url sc-domain:cabanadata.com --json > "$RUN/gsc-inspect-watch.json"
```

**Altas y bajas de la lista:** mantenla aquí, en este bloque. Agrega una URL cuando una corrida la muestre en `gsc-page.json` con impresiones y un 301 activo en `next.config.ts`, o cuando un post tenga posición media ≤ 10 y CTR 0. Quítala en el mismo PR de la corrida, y dilo en el reporte, cuando se cumpla una de estas condiciones:

- **URL redirigida:** 0 impresiones en `gsc-page.json` en dos corridas no solapadas seguidas, o Google ya consolidó en el destino (`coverage_state` "Page with redirect" y el destino del 301 aparece en `gsc-page.json` con las consultas que antes tenía la URL vieja).
- **Post:** tiene clics (CTR > 0) en una corrida no solapada, o `last_crawl_time` es posterior al último cambio de title y el CTR sigue en 0 en dos corridas no solapadas después de ese rastreo (el problema ya no es de rastreo: pasa a ser un ítem de copy en el backlog).

## 2 · Interpretar

1. **GSC y no-marca:** no calcules a mano. Corre `node scripts/gsc-summary.mjs "$RUN"` (con `--json > "$RUN/gsc-summary.json"` si quieres guardarlo). Da, para las dos ventanas, clics e impresiones del sitio (de `gsc-page.json`), la posición media ponderada por impresiones de las consultas visibles (la API devuelve `totals.position = 0`) y el desglose marca / no-marca (no-marca excluye `cabana`, `ruta ia`, `ruta ai`, `ai first move`). En `metrics.csv`, `gsc_avg_position_7d` es la posición de consultas visibles. Si el script dice "sin datos", la métrica queda vacía.
2. **Drift con contexto:** cruza cada hallazgo de drift con los merges desde la última corrida (`git log --merges --since=<fecha de la corrida anterior> --oneline` y los PR que citan `B-0xx`).
   - Si el cambio vino de un PR intencional, es **esperado**. Al final de la corrida, captura una baseline nueva de esa URL: `SEO="$SEO" $PY scripts/seo-drift.py baseline <url> --skip-cwv`.
   - Si no hay PR que lo explique, es una **regresión**: va al reporte y al backlog como P0.
3. **Lint:** compara `summary` y los hallazgos con el `lint.json` de la corrida anterior: nuevos, resueltos y persistentes. Cuenta las páginas del sitemap con hreflang (`pages[].hreflang`) y los redirects `applied`.
4. **Indexación de páginas objetivo** (`gsc-inspect.json`):
   - Una página cuenta como indexada si su `verdict` es `PASS` (`index_status.coverage_state` "Submitted and indexed" o "Indexed, not submitted in sitemap"). `target_indexed` es ese conteo; `target_pages`, el número de URLs inspeccionadas sin `error`. Compara con la corrida anterior.
   - Es **regresión** (P0) una página objetivo que pasa de indexada a no indexada, o que tiene `robots_txt_state` distinto de `ALLOWED`, `indexing_state` distinto de `INDEXING_ALLOWED` o `page_fetch_state` distinto de `SUCCESSFUL`.
   - Si `canonical.match` es `false`, Google eligió otra canónica: anota `google_canonical` y crúzalo con hreflang y redirects.
   - Las que siguen sin indexar (`NEUTRAL` o `FAIL`, p. ej. "Discovered - currently not indexed", "Crawled - currently not indexed") se reportan con `coverage_state` y `last_crawl_time`.
   - **URLs de vigilancia** (`gsc-inspect-watch.json`): no entran en `target_indexed` ni `target_pages` y no generan regresiones P0. Por cada una, toma `index_status.coverage_state`, `index_status.last_crawl_time` y `canonical.google_canonical`, y crúzalas con sus impresiones, posición y CTR en `gsc-page.json`. En una URL redirigida, lo esperado es "Page with redirect" con un rastreo posterior a la fecha del 301; si Google la sigue mostrando indexada o su canónica elegida es la URL vieja, anótalo como oportunidad. En un post, compara `last_crawl_time` con la fecha del último cambio de title (`git log -p -- data/blog/index.ts`; para los dos posts actuales, B-055, 2026-11-26): si es anterior, Google aún no vio el title vigente. Aplica las reglas de baja de §1.
5. **Oportunidades GSC:** consultas no-marca con posición 4–20 e impresiones crecientes, y páginas con impresiones pero CTR 0. Cruza cada una con la página objetivo de STRATEGY §3; si la consulta cae en la página equivocada, anótalo como canibalización.

## 3 · Escribir

**`$RUN/report.md`**, en este orden y en español:

1. Una línea de estado: etapa actual y si va mejor, igual o peor que la semana anterior. Si la corrida es solapada (§0), empieza por eso.
2. Tabla de KPIs (columnas de `metrics.csv`) con el valor anterior, el actual y la meta.
3. Regresiones (drift sin PR, errores nuevos de lint, páginas que dejaron de responder 200, páginas objetivo que dejaron de estar indexadas).
4. Indexación de páginas objetivo: tabla con URL, `verdict`, `coverage_state`, último rastreo y si Google respeta la canónica. Debajo, en una tabla aparte titulada "URLs de vigilancia (no cuentan en páginas objetivo)": URL, motivo (301 a `<destino>` o post con CTR 0), `coverage_state`, último rastreo, canónica elegida por Google, impresiones y posición de la semana, y si sale de la lista (con la regla de §1 que se cumplió).
5. Lo que mejoró y qué PR lo explica.
6. Oportunidades de GSC.
7. Fuentes sin datos y por qué.

**Una fila en `docs/seo/metrics.csv`** con las mismas columnas del encabezado. Deja vacío lo que no se midió. Si la corrida es solapada, la nota empieza con `SOLAPADA con <fecha>;`.

## 4 · Backlog

Lanza el agente `seo-strategist` con la ruta del reporte:

> Corrida semanal en `docs/seo/runs/<fecha>/`. Lee `report.md` y los JSON de esa carpeta, actualiza `docs/seo/BACKLOG.md` y `docs/seo/DECISIONS.md` según tus instrucciones y devuélveme tu resumen.

## 5 · Cerrar

- Commit en una rama `seo/run-<fecha>` con `docs/seo/runs/<fecha>/`, `metrics.csv`, `BACKLOG.md` y `DECISIONS.md`, y abre un PR titulado `docs(seo): corrida semanal <fecha>`. El PR solo tiene documentación, nunca código.
- Responde al usuario con: estado en una línea, las 3 cifras que más cambiaron, regresiones (si hay), preguntas nuevas para dirección y el próximo ítem que tomaría `/seo-fix`.
