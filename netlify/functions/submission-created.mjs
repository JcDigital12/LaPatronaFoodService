/* =========================================================
   Email de cotización con la marca de La Patrona
   ---------------------------------------------------------
   Netlify ejecuta esta función automáticamente cada vez que
   llega una solicitud válida (no spam) del formulario.
   La envía por email con Resend (https://resend.com).

   Variables en Netlify (Project configuration → Environment variables):
     RESEND_API_KEY   (obligatoria) clave de Resend
     NOTIFY_EMAIL     (opcional) a quién avisar. Por defecto: patronafoodservice@gmail.com
     FROM_EMAIL       (opcional) remitente. Por defecto: La Patrona <onboarding@resend.dev>
                      (cuando tengan dominio propio verificado en Resend, cámbienlo,
                       por ejemplo: La Patrona <cotizaciones@lapatronafoodservice.com>)
   ========================================================= */

const SITE = "https://lapatronafoodservice.netlify.app";

const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const val = (d, k, fallback = "—") => {
  const v = (d[k] ?? "").toString().trim();
  return v || fallback;
};

export function buildEmail(data, createdAt = new Date().toISOString()) {
  const nombre = val(data, "Nombre", "Cliente");
  const telefono = val(data, "Teléfono", "");
  const email = val(data, "Email", "");
  const tipo = val(data, "Tipo de evento");
  const fecha = val(data, "Fecha del evento", "Por definir");
  const invitados = val(data, "Invitados", "Por definir");
  const lugar = val(data, "Lugar", "Por definir");
  const servicios = val(data, "Servicios", "No especificó");
  const mensaje = val(data, "Mensaje", "");
  const idioma = val(data, "Idioma del cliente", "Español");
  const enIngles = /ingl/i.test(idioma);

  const digits = telefono.replace(/\D/g, "");
  const waNumber = digits.length === 10 ? "1" + digits : digits;
  const saludo = enIngles
    ? `Hi ${nombre.split(" ")[0]}, this is Chef Dayline from La Patrona Food Service. Thank you for your quote request!`
    : `¡Hola ${nombre.split(" ")[0]}! Te saluda la Chef Dayline de La Patrona Food Service. ¡Gracias por tu solicitud de cotización!`;
  const waLink = waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent(saludo)}` : "";
  const telLink = digits ? `tel:+${waNumber}` : "";
  const mailLink = email
    ? `mailto:${email}?subject=${encodeURIComponent(enIngles ? "Your quote · La Patrona Food Service" : "Tu cotización · La Patrona Food Service")}`
    : "";

  const recibido = new Date(createdAt).toLocaleString("es-PR", {
    timeZone: "America/Puerto_Rico",
    dateStyle: "long",
    timeStyle: "short",
  });

  const row = (k, v) => `
        <tr>
          <td style="padding:12px 0;border-bottom:1px solid #2a241c;color:#b3a896;font:500 11px/1.4 Arial,sans-serif;letter-spacing:2px;text-transform:uppercase;width:38%;vertical-align:top">${k}</td>
          <td style="padding:12px 0;border-bottom:1px solid #2a241c;color:#f3ece0;font:16px/1.5 Georgia,serif;vertical-align:top">${esc(v)}</td>
        </tr>`;

  const button = (href, label, bg, color) =>
    href
      ? `<a href="${esc(href)}" style="display:inline-block;margin:6px 4px;padding:14px 22px;border-radius:4px;background:${bg};color:${color};font:600 13px/1 Arial,sans-serif;letter-spacing:1.5px;text-transform:uppercase;text-decoration:none">${label}</a>`
      : "";

  const html = `<!doctype html>
<html lang="es">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark light"><title>Nueva cotización</title></head>
<body style="margin:0;padding:0;background:#0d0b0a">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0d0b0a;padding:24px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#14110e;border:1px solid #3a3020;border-radius:6px;overflow:hidden">

        <tr><td align="center" style="padding:32px 24px 8px;background:#0d0b0a">
          <img src="${SITE}/assets/img/logo-email.png" width="120" alt="La Patrona Food Service" style="display:block;width:120px;height:auto;border:0">
        </td></tr>
        <tr><td align="center" style="padding:8px 24px 28px;background:#0d0b0a;border-bottom:1px solid #3a3020">
          <div style="color:#d1ad5c;font:600 11px/1.4 Arial,sans-serif;letter-spacing:4px;text-transform:uppercase">Nueva solicitud de cotización</div>
          <div style="color:#f3ece0;font:28px/1.25 Georgia,serif;margin-top:10px">${esc(nombre)}</div>
          <div style="color:#f0d48f;font:italic 18px/1.4 Georgia,serif;margin-top:4px">${esc(tipo)} · ${esc(fecha)}</div>
          ${enIngles ? `<div style="display:inline-block;margin-top:14px;padding:5px 12px;border-radius:30px;background:#2a9db0;color:#fff;font:600 11px/1 Arial,sans-serif;letter-spacing:2px;text-transform:uppercase">Responder en inglés</div>` : ""}
        </td></tr>

        <tr><td align="center" style="padding:24px 20px 8px">
          ${button(waLink, "Responder por WhatsApp", "#1fa855", "#ffffff")}
          ${button(telLink, "Llamar", "#d1ad5c", "#1a1206")}
          ${button(mailLink, "Responder por email", "#2a241c", "#f3ece0")}
        </td></tr>

        <tr><td style="padding:16px 32px 8px">
          <div style="color:#d1ad5c;font:600 11px/1.4 Arial,sans-serif;letter-spacing:3px;text-transform:uppercase;margin-bottom:4px">El evento</div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${row("Tipo de evento", tipo)}
            ${row("Fecha", fecha)}
            ${row("Invitados", invitados)}
            ${row("Lugar", lugar)}
            ${row("Servicios", servicios)}
          </table>
        </td></tr>

        ${mensaje ? `<tr><td style="padding:20px 32px 8px">
          <div style="color:#d1ad5c;font:600 11px/1.4 Arial,sans-serif;letter-spacing:3px;text-transform:uppercase;margin-bottom:10px">Mensaje del cliente</div>
          <div style="border-left:2px solid #d1ad5c;padding:4px 0 4px 16px;color:#f3ece0;font:italic 17px/1.6 Georgia,serif;white-space:pre-line">${esc(mensaje)}</div>
        </td></tr>` : ""}

        <tr><td style="padding:20px 32px 28px">
          <div style="color:#d1ad5c;font:600 11px/1.4 Arial,sans-serif;letter-spacing:3px;text-transform:uppercase;margin-bottom:4px">Contacto</div>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${row("Nombre", nombre)}
            ${row("Teléfono", telefono || "—")}
            ${row("Email", email || "—")}
            ${row("Idioma", idioma)}
          </table>
        </td></tr>

        <tr><td align="center" style="padding:20px 24px 28px;background:#0d0b0a;border-top:1px solid #3a3020">
          <div style="color:#f0d48f;font:italic 18px/1.4 Georgia,serif">Sabor y Fe en cada plato</div>
          <div style="color:#7d7466;font:12px/1.6 Arial,sans-serif;margin-top:8px">Recibido el ${esc(recibido)} desde ${SITE.replace("https://", "")}</div>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = [
    `NUEVA SOLICITUD DE COTIZACIÓN — ${nombre}`,
    "",
    `Tipo de evento: ${tipo}`,
    `Fecha: ${fecha}`,
    `Invitados: ${invitados}`,
    `Lugar: ${lugar}`,
    `Servicios: ${servicios}`,
    mensaje ? `\nMensaje:\n${mensaje}\n` : "",
    `Nombre: ${nombre}`,
    `Teléfono: ${telefono || "—"}`,
    `Email: ${email || "—"}`,
    `Idioma del cliente: ${idioma}`,
    waLink ? `\nWhatsApp: ${waLink}` : "",
  ].join("\n");

  const subject = `Nueva cotización: ${tipo} · ${fecha} · ${nombre}`;
  return { subject, html, text, replyTo: email || undefined };
}

export const handler = async (event) => {
  let payload;
  try {
    payload = JSON.parse(event.body).payload;
  } catch {
    return { statusCode: 400, body: "Bad payload" };
  }
  if (payload?.form_name !== "cotizacion") return { statusCode: 200, body: "Ignored" };

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log("RESEND_API_KEY no está configurada; no se envía el email con diseño.");
    return { statusCode: 200, body: "No key" };
  }

  const { subject, html, text, replyTo } = buildEmail(payload.data || {}, payload.created_at);
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.FROM_EMAIL || "La Patrona <onboarding@resend.dev>",
      to: [process.env.NOTIFY_EMAIL || "patronafoodservice@gmail.com"],
      subject,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  const body = await res.text();
  if (!res.ok) {
    console.error("Resend error", res.status, body);
    return { statusCode: 502, body: "Email failed" };
  }
  console.log("Email enviado", body);
  return { statusCode: 200, body: "Sent" };
};
