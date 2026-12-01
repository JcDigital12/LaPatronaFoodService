# La Patrona Food Service · Chef Dayline Valle

Página web de una sola página (HTML + CSS + JS, sin dependencias).

```
index.html          Página principal
gracias.html        Página que se muestra tras enviar el formulario
assets/css/         Estilos
assets/js/main.js   Menú, animaciones y Google Analytics
assets/img/         Fotos optimizadas (WebP) y logo transparente
```

## Publicar (Netlify, gratis)
1. Entra a https://app.netlify.com → **Add new site → Import an existing project** → conecta este repositorio de GitHub.
2. No necesita "build command". Publish directory: `/` (raíz).
3. Opcional: **Domain management** → conecta un dominio propio (ej. `lapatronafoodservice.com`).

## Formulario de cotización
- Publicado en https://lapatronafoodservice.netlify.app (Netlify, conectado a esta rama).
- La detección de formularios debe estar activada en Netlify (Forms → Enable form detection).
- Usa **Netlify Forms** (ya configurado en `index.html`, formulario `cotizacion`).
- Las solicitudes se ven en Netlify → **Forms**.
- Para recibirlas por email: Netlify → **Site configuration → Forms → Form notifications → Add notification → Email** → `patronafoodservice@gmail.com`.
- Se pueden exportar a CSV o conectar a Google Sheets (vía Zapier/Make).

## Estadísticas (Google Analytics 4)
1. Crea una propiedad en https://analytics.google.com y copia el ID de medición (`G-XXXXXXX`).
2. Pégalo en `assets/js/main.js` → `const GA_ID = "G-XXXXXXX";`
3. Ya se registran como eventos los clics en: Llamar, WhatsApp, Email, Facebook, Cotizar y envío del formulario (atributo `data-track`).

## Idiomas (ES / EN)
- El español está en `index.html`; el inglés está en `assets/js/i18n.js`.
- Si cambias un texto en español, cambia también su traducción en `i18n.js`.
- Enlace directo en inglés: `index.html?lang=en`. La página recuerda el idioma elegido.
- El formulario envía el campo "Idioma del cliente" (Español/Inglés) para saber en qué idioma responder.

## Pendientes
- Historia real de Dayline para la sección "La Chef".
