import type { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS, BUSINESS } from "@/CONFIG";
import TiltCard from "@/components/TiltCard";

export const metadata: Metadata = {
  title: "Collection",
  description: `Les quatre pièces de ${BUSINESS.name} : sac, cabas, portefeuille et ceinture, façonnés main à ${BUSINESS.city}. Chaque pièce est explorable en 3D.`,
};

export default function CollectionPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-28 md:px-8 md:pt-36">
      <p className="eyebrow mb-4">La collection</p>
      <h1 className="max-w-2xl font-display text-4xl font-semibold leading-tight md:text-6xl">
        Peu de pièces.
        <br />
        <span className="italic text-grenat">Aucun compromis.</span>
      </h1>
      <p className="mt-5 max-w-lg text-base leading-relaxed text-ink/65 md:text-lg">
        Quatre modèles, dessinés une fois et perfectionnés depuis{" "}
        {BUSINESS.founded}. Touchez-les en 3D ici — puis en cuir, en boutique.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {PRODUCTS.map((p, i) => (
          <TiltCard key={p.slug} className="rounded-3xl">
            <Link
              href={`/produit/${p.slug}`}
              className="group block overflow-hidden rounded-3xl border border-ink/10 bg-white/50"
            >
              <div
                className="relative flex h-64 items-center justify-center overflow-hidden md:h-80"
                style={{
                  background: `radial-gradient(130% 120% at ${i % 2 === 0 ? "25%" : "75%"} 15%, #EDE9E0 0%, ${p.variants[0].hex}26 50%, ${p.variants[0].hex}66 100%)`,
                }}
              >
                <span
                  aria-hidden
                  className="absolute font-display text-[9rem] font-semibold leading-none text-ink/[0.06] md:text-[12rem]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative font-display text-5xl italic text-ink/25 transition-all duration-500 group-hover:scale-110 group-hover:text-ink/40 md:text-6xl">
                  {p.shortName}
                </span>
                <span className="absolute bottom-4 right-4 rounded-full bg-ink/80 px-3.5 py-1.5 text-[10px] uppercase tracking-widest2 text-porcelain opacity-90 transition-opacity group-hover:opacity-100">
                  Explorer en 3D
                </span>
                {/* Pastilles variantes */}
                <span className="absolute bottom-5 left-5 flex gap-1.5">
                  {p.variants.map((v) => (
                    <span
                      key={v.id}
                      title={v.label}
                      className="h-3.5 w-3.5 rounded-full border border-white/50"
                      style={{ backgroundColor: v.hex }}
                    />
                  ))}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 px-6 py-6">
                <div>
                  <p className="text-[11px] uppercase tracking-widest2 text-taupe">
                    {p.category}
                  </p>
                  <p className="mt-1.5 font-display text-2xl">{p.name}</p>
                  <p className="mt-1.5 line-clamp-2 max-w-xs text-sm leading-relaxed text-ink/55">
                    {p.description}
                  </p>
                </div>
                <p className="shrink-0 font-display text-xl text-grenat">{p.price}</p>
              </div>
            </Link>
          </TiltCard>
        ))}
      </div>

      <div className="mt-16 rounded-3xl bg-ink px-6 py-10 text-center text-porcelain md:py-14">
        <p className="font-display text-2xl md:text-4xl">
          Le cuir, ça se touche.
        </p>
        <p className="mx-auto mt-3 max-w-md text-sm text-porcelain/60">
          Chaque pièce est exposée en boutique, {BUSINESS.address}. Nous coupons
          et ajustons devant vous.
        </p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={`tel:${BUSINESS.phone}`} className="btn-primary !bg-porcelain !text-ink hover:!bg-laiton">
            Appeler la boutique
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
  );
}
