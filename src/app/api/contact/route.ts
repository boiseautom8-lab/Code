import { NextResponse } from "next/server";
import { BUSINESS } from "@/CONFIG";

export const runtime = "nodejs";

/**
 * Formulaire de contact — envoi via Resend (https://resend.com).
 * Clés dans .env.local :
 *   RESEND_API_KEY   — clé API Resend
 *   CONTACT_TO_EMAIL — destinataire (défaut : email de CONFIG.ts)
 *   CONTACT_FROM_EMAIL — expéditeur vérifié chez Resend
 *
 * Sans RESEND_API_KEY (mode démo), la soumission est acceptée et
 * simplement journalisée côté serveur, pour que la démo reste fluide.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: { name?: unknown; email?: unknown; message?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  const email = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
  const message =
    typeof body.message === "string" ? body.message.trim().slice(0, 4000) : "";

  if (!name || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Champs invalides." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // Mode démo : pas de clé configurée, on accepte sans envoyer.
    console.log(`[contact][demo] ${name} <${email}> : ${message.slice(0, 200)}`);
    return NextResponse.json({ ok: true, simulated: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from:
        process.env.CONTACT_FROM_EMAIL ??
        `${BUSINESS.name} <onboarding@resend.dev>`,
      to: [process.env.CONTACT_TO_EMAIL ?? BUSINESS.email],
      reply_to: email,
      subject: `[Site] Message de ${name}`,
      text: `Nom : ${name}\nEmail : ${email}\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text());
    return NextResponse.json({ error: "Envoi impossible." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
