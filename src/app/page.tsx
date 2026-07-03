import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, HOME, PRODUCTS, getProduct } from "@/CONFIG";
import ScrollStage from "@/components/ScrollStage";
import TiltCard from "@/components/TiltCard";
import AmbientMedia from "@/components/AmbientMedia";

export const metadata: Metadata = {
  title: `${BUSINESS.name} — ${BUSINESS.tagline}`,
  description: `Maroquinerie façonnée main à ${BUSINESS.city}. Explorez nos pièces en 3D, puis venez les toucher en boutique — ${BUSINESS.address}.`,
};

export default function HomePage() {
  const featured = getProduct(HOME.featuredSlug) ?? PRODUCTS[0];

  return (
    <>
      {/* Hero immersif : produit phare épinglé, scroll narratif */}
      <ScrollStage
        steps={HOME.journey}
        accentWord="RIVE"
        color={featured.variants[0].hex}
        modelType={featured.modelType}
        modelSrc={featured.modelSrc}
        finale={
          <div>
            <p className="eyebrow mb-4">Quatre pièces. Un atelier.</p>
            <h2 className="font-display text-4xl font-medium leading-tight md:text-6xl">
              La collection vous attend
            </h2>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/collection" className="btn-primary">
                Découvrir la collection
              </Link>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Venir en boutique
              </a>
            </div>
          </div>
        }
      />

      {/* Aperçu collection */}
      <section className="relative z-20 bg-porcelain py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-3">La collection</p>
              <h2 className="font-display text-3xl font-medium md:text-5xl">
                Quatre pièces, perfectionnées depuis {BUSINESS.founded}
              </h2>
            </div>
            <Link
              href="/collection"
              className="hidden shrink-0 text-sm text-grenat underline-offset-4 hover:underline md:block"
            >
              Tout voir →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {PRODUCTS.map((p) => (
              <TiltCard key={p.slug} className="rounded-3xl">
                <Link
                  href={`/produit/${p.slug}`}
                  className="group block overflow-hidden rounded-3xl border border-ink/10 bg-white/50"
                >
                  <div
                    className="relative flex h-52 items-center justify-center overflow-hidden md:h-64"
                    style={{
                      background: `radial-gradient(120% 120% at 30% 20%, #EDE9E0 0%, ${p.variants[0].hex}22 55%, ${p.variants[0].hex}55 100%)`,
                    }}
                  >
                    <span className="font-display text-6xl italic text-ink/15 transition-transform duration-500 group-hover:scale-110 md:text-7xl">
                      {p.shortName}
                    </span>
                    <span className="absolute bottom-4 right-4 rounded-full bg-ink/80 px-3 py-1.5 text-[10px] uppercase tracking-widest2 text-porcelain">
                      Voir en 3D
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between px-6 py-5">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest2 text-taupe">
                        {p.category}
                      </p>
                      <p className="mt-1 font-display text-xl">{p.name}</p>
                    </div>
                    <p className="font-display text-lg text-grenat">{p.price}</p>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bandeau atelier (asset IA + fallback gradient) */}
      <section className="relative h-[52svh] min-h-[380px] overflow-hidden">
        <AmbientMedia src="/ai-assets/atelier-loop.mp4" className="absolute inset-0 h-full w-full" />
        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest2 text-porcelain/80">
              L&apos;atelier — Vieux Lyon
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium text-porcelain md:text-6xl">
              Venez sentir le cuir.
            </h2>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href={`tel:${BUSINESS.phone}`} className="btn-primary !bg-porcelain !text-ink hover:!bg-laiton">
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !border-porcelain/40 !text-porcelain hover:!border-porcelain hover:!bg-porcelain/10"
              >
                Itinéraire
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
