# Brief para Marketing · fuente de verdad en Google Docs

El brief **no vive en este repo**. La fuente de verdad es el Google Doc:

- **6M-01.2 - Brief para Marketing · Web y plan digital** (v3.5, 31 dic 2026 al 2027-01-01)
- https://docs.google.com/document/d/1ezPrhqou-1OqIFZPuba-j-EsNLwQKbw3s6GhoZ0gw3A/edit
- Document ID: `1ezPrhqou-1OqIFZPuba-j-EsNLwQKbw3s6GhoZ0gw3A`

Decisión de Walter, 2026-12-20 (Q25 en `docs/seo/DECISIONS.md`): se usa el Doc, no una copia en el repo, para que nunca quede desfasada (la copia anterior se quedó en v1.1 mientras el brief iba por v3.0).

## Cómo leerlo

- **Sesión principal (con el conector Google Docs):** `read_doc` con el Document ID. El JSON es grande: extraer el texto a un archivo temporal y leer de ahí.
- **Subagentes sin conector** (`brand-guardian`, `seo-strategist`, `seo-implementer`): no pueden leer el Doc. La sesión que los llama extrae el texto a un archivo temporal y les pasa la ruta en el prompt. Si no reciben esa ruta, lo dicen en su respuesta y no usan una versión de memoria ni del historial git.
- En CI no se lee el brief: las reglas que se pueden verificar viven en `docs/seo/rules.json`.

## Secciones que más se citan (v3.5)

§1.3 precio (no se publica) · §1.4 la marca · §2 a quién le hablamos · §3 Ruta de Datos e IA · §4 AI First Move · §3.4 y §4.5 lo que esas dos páginas NO pueden decir · §4.4 límite de alcance: una persona aprueba · §4 bis taller Datos con rumbo (en el brief desde v3.4) · §5 áreas de impacto · §6 estructura del sitio · §7 captación de leads · §8 plan digital · §10 lo que nunca sale en material público · §11 glosario.

Si el Doc cambia la numeración, actualizar esta lista y las referencias en `.claude/agents/`.
