import Link from "next/link";
import { BUSINESS, PRODUCTS } from "@/CONFIG";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-porcelain">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4 md:px-8 md:py-20">
        <div className="md:col-span-2">
          <p className="font-display text-3xl">
            Atelier <span className="italic text-laiton">Rive</span>
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-porcelain/60">
            {BUSINESS.tagline}. Chaque pièce est coupée, cousue et signée dans
            notre atelier du Vieux Lyon depuis {BUSINESS.founded}.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`tel:${BUSINESS.phone}`}
              className="rounded-full border border-porcelain/25 px-5 py-2.5 text-sm transition-colors hover:border-laiton hover:text-laiton"
            >
              {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-porcelain/25 px-5 py-2.5 text-sm transition-colors hover:border-laiton hover:text-laiton"
            >
              Instagram {BUSINESS.instagram}
            </a>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest2 text-laiton">
            La collection
          </p>
          <ul className="mt-4 space-y-2.5">
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/produit/${p.slug}`}
                  className="text-sm text-porcelain/70 transition-colors hover:text-porcelain"
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest2 text-laiton">
            La boutique
          </p>
          <address className="mt-4 text-sm not-italic leading-relaxed text-porcelain/70">
            {BUSINESS.address}
          </address>
          <ul className="mt-4 space-y-1.5">
            {BUSINESS.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4 text-sm text-porcelain/70">
                <span>{h.days}</span>
                <span>{h.hours}</span>
              </li>
            ))}
          </ul>
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm text-laiton underline-offset-4 hover:underline"
          >
            Itinéraire →
          </a>
        </div>
      </div>

      <div className="border-t border-porcelain/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-porcelain/40 md:flex-row md:items-center md:justify-between md:px-8">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}
          </p>
          <p>{BUSINESS.legalNote}</p>
        </div>
      </div>
    </footer>
  );
}
