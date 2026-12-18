# Corrida SEO semanal · 2026-12-18

**Estado:** Etapa 1 (técnica), **igual** que la corrida del 2026-11-29. La técnica no se movió (0 errores, 22 advertencias, redirects 23/40, indexación 14/14) porque no hubo PR de SEO en 19 días. Búsqueda levemente mejor en total (impresiones 362 → 422, posición 31.3 → 29.9) pero no-marca baja (188 → 159 impresiones) y sigue en 0 clics.

Corrida anterior: 2026-11-29 (hace 19 días, no solapada). Ventana GSC actual 2026-12-09 → 2026-12-15; previa 2026-12-02 → 2026-12-08. La ventana 2026-11-27 → 2026-12-01 quedó sin medir entre corridas.

## 1 · KPIs

| Métrica | Anterior (2026-11-29) | Actual | Meta |
|---|---|---|---|
| Errores de lint | 0 | 0 | 0 ✅ |
| Advertencias de lint (en vivo) | 22 | 22 | ≤ 5 justificadas |
| Páginas del sitemap con hreflang | 41/42 | 41/42 | 100 % de las que tienen par |
| Redirects aplicados como 301 | 23/40 | 23/40 | 100 % de los confirmados |
| Páginas objetivo indexadas | 14/14 | 14/14 | 100 % ✅ |
| Clics GSC (7 d) | 4 | 5 | — |
| Impresiones GSC (7 d) | 362 | 422 | — |
| Clics no-marca (7 d) | 0 | 0 | 30 / mes |
| Impresiones no-marca (7 d) | 188 | 159 | crecimiento mes a mes |
| Posición media (consultas visibles) | 31.3 | 29.9 | — |
| Regresiones de drift | 0 | 0 | 0 ✅ |

Contra la ventana GSC inmediatamente anterior (2–8 dic, `gsc-summary.txt`): clics 2 → 5, impresiones 392 → 422, no-marca 174 → 159 impresiones, posición no-marca 30.1 → 31.4, marca 25 → 35 impresiones con los 2 primeros clics de marca. Los 5 clics vienen de `/en` (3) y `/` (2).

## 2 · Regresiones

Ninguna.

- **Lint:** mismos 17 hallazgos únicos que la corrida anterior (0 nuevos, 0 resueltos). Todas las páginas del sitemap responden 200.
- **Drift:** 0 CRITICAL, 0 WARNING en las 14 URL. Solo INFO:
  - `content_hash_changed` en las 14 URL: esperado por #96 y #97 (banner de consentimiento y analítica en todo el sitio, campos de contacto).
  - `h2_structure_changed` en `/` y `/en` (7 → 7 H2, cambia el orden): esperado por #97 (sección de equipo después del hero, se quita "Tres frenos").
  - Baselines recapturadas en las 14 URL al cierre de la corrida.
- **Indexación:** ninguna página objetivo dejó de estar indexada.

## 3 · Indexación de páginas objetivo

14/14 `PASS`, todas con `robots_txt_state` ALLOWED, `indexing_state` INDEXING_ALLOWED, `page_fetch_state` SUCCESSFUL y canónica respetada por Google.

| URL | Verdict | Coverage | Último rastreo | Canónica OK |
|---|---|---|---|---|
| `/` | PASS | Submitted and indexed | 2026-12-15 | sí |
| `/en` | PASS | Submitted and indexed | 2026-12-10 | sí |
| `/ruta-ia` | PASS | Submitted and indexed | 2026-12-06 | sí |
| `/ai-first-move` | PASS | Submitted and indexed | 2026-12-10 | sí |
| `/en/ai-first-move` | PASS | Submitted and indexed | 2026-10-31 | sí |
| `/lo-que-hacemos` | PASS | Submitted and indexed | 2026-12-01 | sí |
| `/en/lo-que-hacemos` | PASS | Submitted and indexed | 2026-11-20 | sí |
| `/lo-que-hacemos/modernizacion-de-datos` | PASS | Submitted and indexed | 2026-12-10 | sí |
| `/lo-que-hacemos/automatizacion-con-agentes-de-ia` | PASS | Submitted and indexed | 2026-12-10 | sí |
| `/lo-que-hacemos/conocimiento-empresarial` | PASS | Submitted and indexed | 2026-12-12 | sí |
| `/lo-que-hacemos/ciencia-de-datos-y-machine-learning` | PASS | Submitted and indexed | 2026-11-23 | sí |
| `/lo-que-hacemos/productos-digitales` | PASS | Submitted and indexed | 2026-12-14 | sí |
| `/como-trabajamos` | PASS | Submitted and indexed | 2026-12-01 | sí |
| `/en/how-we-work` | PASS | Submitted and indexed | 2026-11-30 | sí |

`/en/ai-first-move` no se rastrea desde el 31 oct: sin riesgo hoy, vigilar.

## 4 · Lo que mejoró

- Primeros clics de marca y 5 clics totales en la semana (de 2): `/en` sube a 54 impresiones en posición 5.5. No hay PR SEO que lo explique; coincide con #97 en producción (cambio visible del inicio), sin evidencia de causalidad.
- Páginas nuevas de `/lo-que-hacemos` ganan impresiones: `modernizacion-de-datos` 10 → 20 (pos. 15.3), `automatizacion-con-agentes-de-ia` 0 → 6, `productos-digitales` 0 → 3, hub 4 → 9 (pos. 4.1). Efecto acumulado de #79 y la indexación de noviembre.
- `/como-trabajamos` 5 → 9 impresiones en posición 4.8.

## 5 · Oportunidades de GSC (no-marca)

1. **URLs viejas de `/capacidades` siguen recibiendo impresiones pese al 301.** `/capacidades/consultoria-de-datos` tiene 109 impresiones (26 % del sitio, pos. 30.4), `/en/capacidades` 21 (de 6), `/capacidades/producto-digital` 11 (de 0), `/capacidades/ingenieria-de-datos` 7, `/capacidades/agentes-ia-a-medida` 4. Los 301 funcionan (verificado con curl: `/capacidades/consultoria-de-datos` → `/lo-que-hacemos/modernizacion-de-datos`), pero Google sigue mostrando la URL vieja. Conviene inspeccionarlas en GSC y confirmar que el destino concentra las consultas de datos.
2. **"data consulting"**: 29 impresiones (de 23), posición 10.1, 0 clics. Término en inglés cercano al principal de `/en` y `/en/lo-que-hacemos`; sin dimensión página-consulta no se sabe qué URL rankea. Revisar en la próxima corrida con `--dimensions query,page`.
3. **Cluster de consultoría/ingeniería de datos en español** ("modernización de datos" pos. 23.4, "consultoría de datos" 32.7, "consultoría de ingeniería de datos" 54–67, "consultoria de arquitectura de datos" 53.3): impresiones estables y posiciones fuera del top 20. Es la intención de `/lo-que-hacemos/modernizacion-de-datos` (término principal de §3); hoy parte de esas consultas probablemente caen en `/capacidades/consultoria-de-datos` (canibalización con la URL redirigida).
4. **Consultas conversacionales tipo LLM**: "si quiero empezar a usar ia industrial en mi negocio, ¿qué empresas debería mirar primero?" (18 imp., pos. 9.6) y "¿dónde puedo encontrar servicios de datos empresariales de confianza para modernizar almacenes de datos?" (7 imp., pos. 6.3). Señal de visibilidad en respuestas tipo AI Mode; insumo para la etapa GEO.
5. **Blog con buena posición y CTR 0**: `/posts/por-donde-empezar-con-ia` pos. 7.7 (impresiones 65 → 34), `/posts/piloto-vs-produccion-ia` pos. 4.7 (22 imp.). Candidatos a revisar title/description (gate copy).
6. **`/en/services/data-analytics-use-case`** 6 impresiones en pos. 5.2: sigue en el sitemap y el mapa lo redirige (`sitemap-redirected`, redirect `pending`).

## 6 · Fuentes sin datos

- **Core Web Vitals**: sin datos, falta PageSpeed Insights API key (STRATEGY §6).
- **Posiciones top 10 por término principal, volumen y visibilidad en IA**: sin datos, falta DataForSEO.
- **Dominios de referencia**: sin datos, falta Moz o Bing Webmaster.
- **Leads orgánicos calificados**: sin medir en esta corrida.
- **GSC 2026-11-27 → 2026-12-01**: no cubierto por ninguna corrida (19 días entre corridas).
