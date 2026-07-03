import type { Metadata } from "next";
import { BUSINESS } from "@/CONFIG";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contacter ${BUSINESS.name} : ${BUSINESS.address}. ${BUSINESS.phoneDisplay} — horaires, itinéraire et formulaire de contact.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <p className="eyebrow mb-4">Contact</p>
      <h1 className="max-w-2xl font-display text-4xl font-semibold leading-tight md:text-6xl">
        Passez nous voir,
        <br />
        <span className="italic text-grenat">le café est offert.</span>
      </h1>

      <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
        {/* Formulaire */}
        <div>
          <h2 className="font-display text-2xl">Écrivez-nous</h2>
          <p className="mt-2 text-sm text-ink/60">
            Une question sur une pièce, une réparation, une commande spéciale ?
            Nous répondons sous 24 h ouvrées.
          </p>
          <ContactForm />
        </div>

        {/* Infos pratiques */}
        <div className="space-y-8">
          <div className="overflow-hidden rounded-3xl border border-ink/10">
            <iframe
              src={BUSINESS.mapsEmbedUrl}
              title={`Plan d'accès — ${BUSINESS.name}, ${BUSINESS.address}`}
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="rounded-3xl border border-ink/10 bg-white/50 p-7">
            <h2 className="font-display text-2xl">La boutique-atelier</h2>
            <address className="mt-3 text-sm not-italic leading-relaxed text-ink/70">
              {BUSINESS.address}
            </address>
            <ul className="mt-5 space-y-2 border-t border-ink/10 pt-5">
              {BUSINESS.hours.map((h) => (
                <li key={h.days} className="flex justify-between text-sm text-ink/70">
                  <span>{h.days}</span>
                  <span className="font-medium text-ink">{h.hours}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={`tel:${BUSINESS.phone}`} className="btn-primary flex-1">
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1"
              >
                Itinéraire
              </a>
            </div>
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 block text-center text-sm text-grenat underline-offset-4 hover:underline"
            >
              Instagram {BUSINESS.instagram} — l&apos;atelier au quotidien
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
