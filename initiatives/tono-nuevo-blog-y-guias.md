---
titulo: Terminar de pasar el blog y las guías al tono nuevo
tipo: contenido
estado: idea
responsable: Walter
acuerdo: 
inicio: 
meta: 
actualizado: 2026-12-24
avance: 
siguiente: 
bloqueo: 
decision: Aprobar los cinco textos propuestos y definir cuándo empezar
tema: 
enlaces: [https://github.com/waltbon/cabana-website/pull/109]
---

## Objetivo

Que ningún texto publicado ni guía del repo use las frases retiradas «la IA propone, su equipo decide» e «IA desde el inicio». Las páginas principales ya cambiaron en el PR 109.

## Entregables principales

- **Textos publicados.** Propuesta, sin aprobar:

| Dónde | Hoy | Propuesta |
|---|---|---|
| `data/blog/index.ts`, título de `agentes-de-ia-supervision-humana` (sale también en el listado del blog y en Google) | Agentes de IA: la IA propone, su equipo decide | Agentes de IA con supervisión humana: su equipo aprueba |
| `content/es/casos-de-uso-de-ia.mdx` | En todos, la IA propone y una persona de su equipo decide: | En todos, una persona de su equipo aprueba antes de actuar: |
| `content/es/piloto-vs-produccion-ia.mdx` | En el primer caso, la IA propone y una persona de su equipo decide antes de cualquier acción con efecto. | En el primer caso, una persona de su equipo aprueba antes de cualquier acción con efecto. |
| `content/es/empresa-lista-para-ia-checklist.mdx` | …para revisar y ajustar lo que la IA propone. | …para revisar y ajustar lo que la IA recomienda. |
| `messages/en.json`, `aiFirstMove.faq.items[5].question` | Why does a person approve what the AI proposes? | Why does a person approve what the AI recommends? |

- **AI First Move, supervisión humana.** El título, el párrafo y la primera tarjeta repiten casi seguido que una persona aprueba. Falta proponer el texto.
- **Revisor automático.** En `docs/seo/rules.json`, la regla del conflicto C10 todavía recomienda usar «la IA propone, su equipo decide».
- **Guías y documentos del repo.** `docs/content/GUIA-TONO.md`, `docs/content/pages/`, `docs/copy-web-v2/`, `docs/seo/` (briefs y mapas de palabras clave) y `design/` todavía citan esas frases. La guía de tono se cambia primero en su fuente, que está fuera de este repo. Los documentos que son historial se marcan como tales, no se reescriben.

## Listo cuando

- [ ] Walter aprobó los textos publicados.
- [ ] Ninguna página publicada contiene «la IA propone» ni su equivalente en inglés.
- [ ] La guía de tono del repo coincide con la vigente.
- [ ] `seo-lint` deja de recomendar esas frases y avisa si alguna de las frases retiradas vuelve a aparecer.

## Bitácora

- 2026-12-24: Walter pide dejarla registrada como iniciativa, después de publicar el tono nuevo en las páginas principales (PR 109).
