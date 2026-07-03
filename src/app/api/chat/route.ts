import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { BUSINESS, PRODUCTS, ENABLE_AI_ASSISTANT } from "@/CONFIG";

export const runtime = "nodejs";

/**
 * Assistant « Conseiller boutique » — API Anthropic.
 * Clé dans .env.local : ANTHROPIC_API_KEY
 * Modèle surchargeable via ANTHROPIC_MODEL (défaut : claude-sonnet-4-6).
 */

const MODEL = process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-6";

function buildSystemPrompt(): string {
  const catalogue = PRODUCTS.map(
    (p) =>
      `- ${p.name} (${p.category}) — ${p.price}. ${p.description} Détails : ${p.details.join(
        " ; "
      )}. Cuirs disponibles : ${p.variants.map((v) => v.label).join(", ")}.`
  ).join("\n");

  return `Tu es le conseiller de ${BUSINESS.name}, ${BUSINESS.tagline} (${BUSINESS.address}).
Tu accueilles les visiteurs du site comme tu le ferais en boutique : chaleureux, précis, jamais insistant.

Catalogue actuel :
${catalogue}

Informations pratiques :
- Téléphone : ${BUSINESS.phoneDisplay}
- Horaires : ${BUSINESS.hours.map((h) => `${h.days} : ${h.hours}`).join(" / ")}
- Instagram : ${BUSINESS.instagram}
- Le site ne vend PAS en ligne : ton objectif est de conseiller puis d'inviter à venir en boutique (ou à appeler) pour voir, toucher et essayer les pièces.

Règles :
- Réponds en français, en 2 à 5 phrases, sans listes à puces sauf si on te demande un comparatif.
- Ne cite que les produits du catalogue ci-dessus, sans inventer de stock, de délais ni de remises.
- Si on te demande un prix, donne le prix indicatif du catalogue et précise qu'il est confirmé en boutique.
- Termine naturellement, quand c'est pertinent, par une invitation à passer rue des Tanneurs ou à appeler.`;
}

type IncomingMessage = { role: unknown; content: unknown };

export async function POST(req: Request) {
  if (!ENABLE_AI_ASSISTANT) {
    return NextResponse.json({ error: "Assistant désactivé." }, { status: 404 });
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY manquante côté serveur." },
      { status: 503 }
    );
  }

  let body: { messages?: IncomingMessage[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON invalide." }, { status: 400 });
  }

  const raw = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
  const messages = raw
    .filter(
      (m): m is { role: "user" | "assistant"; content: string } =>
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.length > 0 &&
        m.content.length <= 2000
    )
    .map((m) => ({ role: m.role, content: m.content }));

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "Message utilisateur requis." }, { status: 400 });
  }

  try {
    const client = new Anthropic();
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 512,
      system: buildSystemPrompt(),
      messages,
    });

    const reply = response.content
      .filter((block): block is Anthropic.TextBlock => block.type === "text")
      .map((block) => block.text)
      .join("")
      .trim();

    return NextResponse.json({ reply });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) {
      return NextResponse.json(
        { error: "Trop de demandes, réessayez dans un instant." },
        { status: 429 }
      );
    }
    if (error instanceof Anthropic.APIError) {
      return NextResponse.json(
        { error: "Le conseiller est momentanément indisponible." },
        { status: 502 }
      );
    }
    return NextResponse.json({ error: "Erreur inattendue." }, { status: 500 });
  }
}
