# Contacto en dos pasos (6M-02.5)

Copy: `docs/copy-web-v2/6M-02.5-contact.md` · Diseño: `PG/contact` y `PG/contact/gracias`; los correos y el banner de cookies, en `CH-contacto: pantallas`, en `design/design-system.pen`.

## Flujo

1. `/contact` (servidor, sin scripts de terceros). `POST /api/contact` crea la tarea en ClickUp, encola el Correo 1 y el aviso interno (Mailgun) y redirige a `/contact/gracias` con la cookie firmada `cabana_contacto` (7 días).
2. `/contact/gracias` exige esa cookie (si falta, redirige a `/contact`). Muestra el calendario (Google Calendar, solo aquí, con carga diferida y espacio reservado) y las preguntas opcionales (`POST /api/contact/preguntas`): cargo, tecnología y casilla de contenido. El paso 1 pide nombre, empresa, correo e interés, y comentarios opcionales (`mensaje`), que llegan a ClickUp y al aviso interno por correo.
3. `POST /api/agenda` (webhook, cabecera `x-webhook-secret`) marca el contacto `reservado` y envía el Correo 2.

URLs: `?interes=ruta-datos-ia|ai-first-move|area|otro` y `?origen=<a-z0-9->{1,60}` se validan; cualquier otro valor se ignora (`ruta-ia`, de enlaces antiguos, se lee como `ruta-datos-ia`). Con parámetros, el canonical sigue siendo `/contact`.

## Variables de entorno

Ver `.env.example`. Mailgun envía desde `notification.cabanadata.com` (SPF y MX verificados); Reply-To `service@cabanadata.com`.

## Campos de ClickUp (lista de leads)

Los nombres deben ser exactos; si falta alguno, el sistema lo omite y deja el dato en la descripción de la tarea.

| Campo | Tipo | Valores |
|---|---|---|
| Contacto principal | Texto corto (compartido) | — |
| Correo del contacto | Email (compartido) | — |
| Empresa | Texto corto | — |
| Interés | Desplegable | ruta-datos-ia, ai-first-move, area, otro |
| Mensaje | Texto largo | — |
| Cargo | Texto corto | — |
| Tecnología | Desplegable | al-tanto, no-involucrada, sin-area |
| Ruta sugerida | Desplegable | ruta-datos-ia, ai-first-move, area, otro |
| Correo personal | Casilla | — |
| Estado del formulario | Desplegable (compartido) | nuevo, respondido, reservado |
| Aceptó aviso de privacidad | Fecha | — |
| Versión del aviso | Texto corto | — |
| Acepta contenido | Casilla | — |
| UTM source, UTM medium, UTM campaign, UTM term, UTM content | Texto corto | — |
| Origen | Texto corto | — |
| Página de aterrizaje | URL | — |
| Referrer | URL | — |
| Origen del Lead | Desplegable (compartido) | Google Ads, Blog, Formulario web |
| Servicio Comercial | Desplegable (compartido) | Ruta de Datos e IA, AI First Move, Sin definir |
| Campaña Origen | Texto corto (compartido) | utm_campaign u origen |

`ruta_sugerida` es igual a la opción elegida: la pregunta "quién decide" se quitó del paso 2.

## Webhook de agenda

Decisión (opción A): no se automatiza la reserva. Google ya envía su confirmación con el enlace de Meet y de cambio de horario. Por eso el Correo 2, el estado `reservado` automático y la pantalla "Su conversación quedó reservada" no se activan; `/api/agenda` queda listo y sin uso. El estado se cambia a mano en ClickUp. Si más adelante se quiere automatizar: Apps Script, Zapier/Make o Cal.com.

Google Calendar no avisa por webhook cuando alguien reserva una cita. Opciones: un Google Apps Script con un activador sobre el calendario que llame a `POST /api/agenda`, o cambiar de herramienta. Cuerpo esperado:

```json
{
  "email": "persona@empresa.com",
  "fecha": "…", "hora": "…", "zona": "…",
  "enlaceVideollamada": "https://…", "enlaceCambio": "https://…"
}
```

## Cookies

Banner (`components/consent/cookie-banner.tsx`, copy en `contacto.cookies.*`). GA4 se carga por defecto con Consent Mode v2: sin aceptar, `analytics_storage` está denegado (sin cookies, sin señales de publicidad); al aceptar pasa a `granted`. Apollo y la cookie de atribución `cabana_origen` solo existen tras aceptar. Aceptar guarda `cabana_consent=granted` y la atribución de esa visita; Rechazar guarda solo `cabana_consent=denied`, borra `cabana_origen` y las cookies `_ga*`. Vercel Analytics no usa cookies y sigue activo. Las cookies necesarias (`cabana_contacto`, `NEXT_LOCALE`) no dependen de la elección. Un contacto de quien rechazó se guarda sin UTM, referrer ni página de aterrizaje. GA4 sin consentimiento es debatible en la UE, Chile y Colombia: lo debe revisar el asesor legal.

## Eventos (GA4)

`contacto_inicio`, `contacto_paso1_enviado` (parámetros `interes` y `origen`), `contacto_paso2_guardado`. Nunca llevan nombre, correo ni empresa. `contacto_reserva` queda pendiente: requiere el webhook de agenda y el Measurement Protocol de GA4.

Fuera del formulario: `guia_descarga`, al descargar una guía en PDF, con `guia` (qué guía, `ruta-datos-ia` o `ai-first-move`) y `seccion` (`portada`, `guia`, `cierre`, `barra` o `footer`). Una descarga no crea un lead.

También fuera del formulario: `video_inicio`, cada vez que se reproduce un video desde su portada, y `video_fin`, al llegar al final. Las dos llevan `video` (qué video, `ruta-datos-ia`, `ai-first-move` o `datos-con-rumbo`).

## Pendientes

Límite de envíos por IP: el de `lib/contact/rate-limit.ts` es de memoria y en Vercel casi no actúa. Si aparece spam, agregar una regla de rate limit en Vercel Firewall sobre `/api/contact`.

Texto de WhatsApp, banner de cookies, copy en inglés, revisión legal del consentimiento.
