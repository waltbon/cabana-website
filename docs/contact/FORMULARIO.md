# Formulario de contacto de Cabana Data

Formulario en dos pasos para que una persona pida una conversación de 30 minutos. Vive en `/contact` (paso 1) y `/contact/gracias` (paso 2). Guía técnica: [`README.md`](README.md).

## Cómo funciona

1. **Paso 1** (`/contact`): la persona deja nombre, correo, empresa y qué quiere resolver. Al enviar se crea un contacto en ClickUp, se le manda un correo de confirmación y el equipo recibe un aviso interno.
2. **Paso 2** (`/contact/gracias`): la persona elige un horario de 30 minutos en el calendario de Google y, si quiere, responde dos preguntas opcionales (cargo y área de tecnología) que actualizan el mismo contacto. Ninguna respuesta bloquea el calendario.

Notas:
- Los datos se guardan al terminar el paso 1, aunque la persona no continúe.
- El paso 2 solo se abre si se pasó por el paso 1 (cookie firmada de 7 días). Si falta, redirige a `/contact`.
- Funciona sin JavaScript. Hay protección contra spam (campo oculto y tiempo mínimo de llenado), sin captcha visible.
- No se pide teléfono ni industria, y no se bloquean correos personales (solo se etiquetan).

## Campos que ve la persona

| Campo | Paso | Obligatorio | Qué es | Valores |
|---|---|---|---|---|
| Nombre completo | 1 | Sí | Nombre de quien escribe. El primer nombre se usa en el saludo del paso 2 y de los correos | Texto libre (2 a 120 caracteres) |
| Correo de trabajo | 1 | Sí | Correo para responderle. No se comparte ni se agrega a listas | Correo válido |
| Empresa | 1 | Sí | Empresa de la persona | Texto libre (2 a 160 caracteres) |
| ¿Qué quiere resolver? | 1 | Sí | Una sola opción. Orienta qué servicio proponer | Ver tabla "Valores desplegables" |
| Mensaje | 1 | No | Una o dos frases sobre lo que tiene en mente | Texto libre (hasta 1500 caracteres) |
| Contenido ocasional | 1 | No | Casilla sin marcar para recibir contenido de Cabana Data | Marcada o no |
| Su cargo | 2 | No | Cargo de la persona | Texto libre (hasta 120 caracteres) |
| ¿Participa su área de tecnología? | 2 | No | Si el área de tecnología ya está al tanto | Ver tabla "Valores desplegables" |

Al enviar el paso 1 la persona acepta el aviso de privacidad (el texto está debajo del botón). Se guarda la fecha y la versión del texto.

## Valores desplegables

**¿Qué quiere resolver?** (también llega a ClickUp como `Interés` y `Ruta sugerida`)

| Valor guardado | Lo que ve la persona | Servicio |
|---|---|---|
| `ruta-datos-ia` | Queremos avanzar con datos e IA y definir el mejor camino | Ruta de Datos e IA |
| `ai-first-move` | La dirección ya eligió una idea y queremos llevarla a producción | AI First Move |
| `area` | Tenemos un tema concreto de datos, conocimiento, automatización o software | Una de las áreas de "Lo que hacemos" |
| `otro` | Otra cosa: prefiero explicarlo en la conversación | A conversar |

**¿Participa su área de tecnología?**

| Valor guardado | Lo que ve la persona |
|---|---|
| `al-tanto` | Sí, ya está al tanto |
| `no-involucrada` | Aún no la hemos involucrado |
| `sin-area` | No tenemos un área de tecnología |

## Datos que se guardan solos

La persona no los ve ni los llena.

| Dato | De dónde sale | Para qué sirve |
|---|---|---|
| `Estado del formulario` | El sistema: `nuevo` al crear, `respondido` al guardar el paso 2, `reservado` (se cambia a mano en ClickUp) | Seguimiento del contacto |
| `Ruta sugerida` | Igual a la opción elegida en "¿Qué quiere resolver?" | Saber con qué servicio responder |
| `Correo personal` | Casilla marcada si el dominio es gmail, hotmail, outlook, yahoo u otro de uso personal | Priorizar. No se bloquea el envío |
| UTM source, medium, campaign, term y content | La URL con la que llegó a su primera visita | Saber qué anuncio o campaña trajo el contacto |
| `Origen` | `?origen=` de la URL (en los artículos del blog es el nombre del artículo) | Saber qué contenido trajo el contacto |
| `Página de aterrizaje` | Primera página que visitó | Saber qué página genera contactos |
| `Referrer` | De qué sitio venía | Saber de dónde llegó |
| `Aceptó aviso de privacidad` y `Versión del aviso` | Fecha y versión del texto que aceptó | Constancia del consentimiento |
| `Origen del Lead` | `Google Ads` si `utm_source=google` y `utm_medium=cpc`; `Blog` si llegó con `?origen=`; si no, `Formulario web` | Clasificar el lead |
| `Servicio Comercial` | Según "¿Qué quiere resolver?": `ruta-datos-ia` → Ruta de Datos e IA, `ai-first-move` → AI First Move, `area` y `otro` → Sin definir | Servicio a proponer |
| `Campaña Origen` | `utm_campaign`; si falta, el `origen` | Saber qué campaña o contenido trajo el contacto |

La atribución (UTM, origen, página de aterrizaje y referrer) solo se guarda si la persona aceptó las cookies. Si las rechazó, el contacto se guarda sin esos datos.

## Campos de la lista de Leads en ClickUp

Los nombres deben ser exactos. Si falta alguno, el dato se omite y queda en la descripción de la tarea.

| Campo en ClickUp | Tipo | Qué recibe |
|---|---|---|
| Contacto principal | Texto corto (compartido) | Nombre completo |
| Correo del contacto | Email (compartido) | Correo de trabajo |
| Empresa | Texto corto | Empresa |
| Interés | Texto corto | Opción de "¿Qué quiere resolver?" |
| Mensaje | Texto largo | Mensaje (si lo escribió) |
| Cargo | Texto corto | Cargo (paso 2) |
| Tecnología | Desplegable | `al-tanto`, `no-involucrada` o `sin-area` |
| Ruta sugerida | Desplegable | `ruta-datos-ia`, `ai-first-move`, `area` u `otro` |
| Estado del formulario | Desplegable (compartido) | `nuevo`, `respondido` o `reservado` |
| Correo personal | Casilla | Si el correo es personal |
| Acepta contenido | Casilla | Si marcó el contenido ocasional |
| Aceptó aviso de privacidad | Fecha | Cuándo aceptó |
| Versión del aviso | Texto corto | Versión del texto aceptado |
| UTM source, UTM medium, UTM campaign, UTM term, UTM content | Texto corto | Parámetros UTM |
| Origen | Texto corto | Origen del enlace |
| Página de aterrizaje | URL | Primera página visitada |
| Referrer | URL | Sitio de procedencia |
| Origen del Lead | Desplegable (compartido) | `Google Ads`, `Blog` o `Formulario web` |
| Servicio Comercial | Desplegable (compartido) | `Ruta de Datos e IA`, `AI First Move` o `Sin definir` |
| Campaña Origen | Texto corto (compartido) | `utm_campaign` o, si falta, el origen |

La tarea se llama `<Empresa> – <nombre>` (el Asistente la ajusta a `<SIGLA> – <nombre corto>` al convertir el contacto) y lleva etiquetas: `website-lead`, `interes-<valor>` y `correo-personal` (si aplica).

## Enlaces que llevan al formulario

| Desde | Enlace |
|---|---|
| Ruta de Datos e IA | `/contact?interes=ruta-datos-ia` |
| AI First Move | `/contact?interes=ai-first-move` |
| Lo que hacemos y cada área | `/contact?interes=area` |
| Inicio, Cómo trabajamos y el menú | `/contact` |
| Artículos del blog | `/contact?origen=<slug>` (más `interes=` si el artículo es de un servicio) |

`?interes=` solo acepta los cuatro valores de la tabla; cualquier otro se ignora. Los enlaces antiguos con `ruta-ia` se leen como `ruta-datos-ia`. `?origen=` acepta letras minúsculas, números y guion, hasta 60 caracteres.

## Correos

| Correo | Cuándo sale | Estado |
|---|---|---|
| Confirmación (correo 1) | Al terminar el paso 1 | Activo |
| Aviso interno a `service@cabanadata.com` | Con cada contacto nuevo | Activo |
| Preparación (correo 2) | Al reservar un horario | Sin activar: Google Calendar no avisa al reservar |

Salen desde `service@notification.cabanadata.com` (nombre de remitente: Walter Bonilla), con respuesta a `service@cabanadata.com`, en el idioma de la página.
