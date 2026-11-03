import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const VERDE = "#1B5E3B";
const LIMA = "#A3E635";
const TINTA = "#080D09";

/** Los datos llegan del cliente: nada entra en el HTML sin escapar. */
function esc(v: unknown): string {
  return String(v ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

/** Las cabeceras del correo no admiten saltos de línea: los colamos fuera. */
const cab = (v: unknown): string => String(v ?? "").replace(/[\r\n]+/g, " ").trim();

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.hostinger.com",
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const rows = [
      ["Nombre", data.name],
      ["Empresa", data.company],
      ["Email", data.email],
      data.phone && ["Teléfono", data.phone],
      ["Sector", data.sector],
      ["Equipo", data.size],
      data.checks?.length && ["Intereses", Array.isArray(data.checks) ? data.checks.join(", ") : data.checks],
      data.day && ["Días disponibles", data.day],
      data.slot && ["Franja horaria", data.slot],
    ]
      .filter(Boolean)
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px 16px 8px 0;color:#5E7A68;font-size:13px;white-space:nowrap;vertical-align:top">${esc(k)}</td><td style="padding:8px 0;font-size:14px;color:${TINTA}">${esc(v)}</td></tr>`
      )
      .join("");

    const html = `
<div style="font-family:ui-sans-serif,system-ui,-apple-system,sans-serif;max-width:600px;margin:0 auto;background:#FAFAFA">
  <div style="background:${VERDE};padding:24px 32px;border-radius:12px 12px 0 0">
    <p style="margin:0;color:${LIMA};font-size:11px;text-transform:uppercase;letter-spacing:0.12em">Automatiza tu Empresa</p>
    <h1 style="margin:8px 0 0;color:#fff;font-size:20px;font-weight:500">Nuevo mensaje de ${esc(data.name)}</h1>
  </div>
  <div style="padding:32px;background:#fff;border:1px solid #C5D9CC;border-top:none;border-radius:0 0 12px 12px">
    <table style="width:100%;border-collapse:collapse">${rows}</table>
    ${
      data.msg
        ? `<div style="margin-top:24px;padding:20px;background:#F2F6EF;border-radius:10px;border-left:3px solid ${VERDE}">
        <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.1em;color:#5E7A68">Mensaje</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:${TINTA}">${esc(data.msg)}</p>
      </div>`
        : ""
    }
    <div style="margin-top:28px;padding-top:20px;border-top:1px solid #C5D9CC">
      <a href="mailto:${esc(data.email)}" style="display:inline-block;background:${TINTA};color:#fff;padding:11px 22px;border-radius:999px;font-size:14px;text-decoration:none">Responder a ${esc(data.name)} →</a>
    </div>
  </div>
</div>`;

    await transporter.sendMail({
      from: `"Automatiza tu Empresa" <${process.env.SMTP_USER}>`,
      to: "hablemos@automatizatuempresa.com",
      replyTo: cab(data.email),
      subject: `Nuevo contacto: ${cab(data.name)} — ${cab(data.company)}`,
      html,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact]", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
