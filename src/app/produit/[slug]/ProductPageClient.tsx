"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/CONFIG";
import { BUSINESS } from "@/CONFIG";
import ScrollStage from "@/components/ScrollStage";
import ExploreViewer from "@/components/ExploreViewer";

/**
 * Page produit :
 * 1. s'ouvre en scroll immersif (produit épinglé, animation pilotée
 *    par le défilement),
 * 2. puis bascule en mode libre (#explorer) : rotation au doigt,
 *    zoom pincement, hotspots, variantes de couleur en temps réel,
 * 3. fiche produit + CTA locaux (boutique, appel, Instagram),
 * 4. navigation produit précédent / suivant.
 */
export default function ProductPageClient({
  product,
  prev,
  next,
}: {
  product: Product;
  prev: Product;
  next: Product;
}) {
  const [variant, setVariant] = useState(product.variants[0]);

  const scrollToExplore = useCallback(() => {
    const el = document.getElementById("explorer");
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -60 });
    else el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      {/* 1 — Scroll immersif */}
      <ScrollStage
        steps={product.journey}
        accentWord={product.accentWord}
        color={variant.hex}
        modelType={product.modelType}
        modelSrc={product.modelSrc}
        finale={
          <div>
            <p className="eyebrow mb-3">{product.category}</p>
            <p className="font-display text-5xl font-semibold md:text-7xl">
              {product.price}
            </p>
            <p className="mx-auto mt-3 max-w-sm text-sm text-ink/60">
              Prix indicatif — chaque pièce étant faite main, venez la voir et
              la toucher en boutique.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button type="button" onClick={scrollToExplore} className="btn-primary">
                Explorer en 3D
              </button>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Voir en boutique
              </a>
            </div>
          </div>
        }
      />

      {/* 2 — Mode libre : rotation au doigt, hotspots, variantes */}
      <section
        id="explorer"
        className="relative z-20 bg-porcelain py-16 md:py-24"
        aria-label="Exploration 3D libre"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-3">Mode libre</p>
              <h2 className="font-display text-3xl font-medium md:text-5xl">
                Prenez-le en main
              </h2>
            </div>

            {/* Variantes de couleur — changent le matériau 3D en temps réel */}
            <div>
              <p className="mb-2 text-[11px] uppercase tracking-widest2 text-taupe">
                Cuir : {variant.label}
              </p>
              <div className="flex gap-2.5">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariant(v)}
                    aria-label={`Cuir ${v.label}`}
                    aria-pressed={variant.id === v.id}
                    className={`h-9 w-9 rounded-full border-2 transition-all duration-300 ${
                      variant.id === v.id
                        ? "scale-110 border-grenat shadow-md"
                        : "border-transparent hover:scale-105 hover:border-ink/30"
                    }`}
                    style={{ backgroundColor: v.hex }}
                  />
                ))}
              </div>
            </div>
          </div>

          <ExploreViewer
            type={product.modelType}
            color={variant.hex}
            modelSrc={product.modelSrc}
            hotspots={product.hotspots}
          />
        </div>
      </section>

      {/* 3 — Fiche produit + CTA locaux */}
      <section className="border-t border-ink/10 bg-sable/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2 md:px-8">
          <div>
            <p className="eyebrow mb-3">{product.category}</p>
            <h2 className="font-display text-3xl font-semibold md:text-5xl">
              {product.name}
            </h2>
            <p className="mt-2 font-display text-2xl text-grenat">{product.price}</p>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/70">
              {product.description}
            </p>
            <ul className="mt-6 space-y-2.5">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm text-ink/70">
                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-laiton" />
                  {d}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center gap-3 md:pl-10">
            <a
              href={BUSINESS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-between !px-6 !py-5 text-left"
            >
              <span>
                Voir en boutique
                <span className="mt-0.5 block text-xs font-normal opacity-70">
                  {BUSINESS.address}
                </span>
              </span>
              <span aria-hidden>→</span>
            </a>
            <a
              href={`tel:${BUSINESS.phone}`}
              className="btn-secondary w-full justify-between !px-6 !py-5 text-left"
            >
              <span>
                Appeler l&apos;atelier
                <span className="mt-0.5 block text-xs font-normal opacity-60">
                  {BUSINESS.phoneDisplay}
                </span>
              </span>
              <span aria-hidden>→</span>
            </a>
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full justify-between !px-6 !py-5 text-left"
            >
              <span>
                Suivre l&apos;atelier
                <span className="mt-0.5 block text-xs font-normal opacity-60">
                  Instagram {BUSINESS.instagram}
                </span>
              </span>
              <span aria-hidden>→</span>
            </a>
            <p className="mt-2 text-center text-xs text-ink/45">
              Pas de vente en ligne — chaque pièce s&apos;essaie, se touche et
              s&apos;ajuste en boutique.
            </p>
          </div>
        </div>
      </section>

      {/* 4 — Navigation produit précédent / suivant */}
      <nav
        className="grid border-t border-ink/10 md:grid-cols-2"
        aria-label="Autres pièces de la collection"
      >
        {[
          { p: prev, label: "Pièce précédente", align: "left" as const },
          { p: next, label: "Pièce suivante", align: "right" as const },
        ].map(({ p, label, align }) => (
          <Link
            key={label}
            href={`/produit/${p.slug}`}
            className={`group relative overflow-hidden px-6 py-12 transition-colors hover:bg-ink md:px-12 md:py-16 ${
              align === "right" ? "text-right md:border-l md:border-ink/10" : ""
            }`}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.45 }}
            >
              <p className="text-[11px] uppercase tracking-widest2 text-taupe transition-colors group-hover:text-laiton">
                {label}
              </p>
              <p className="mt-2 font-display text-3xl transition-colors group-hover:text-porcelain md:text-4xl">
                {align === "left" && <span aria-hidden>← </span>}
                {p.shortName}
                {align === "right" && <span aria-hidden> →</span>}
              </p>
              <p className="mt-1 text-sm text-ink/50 transition-colors group-hover:text-porcelain/50">
                {p.category} — {p.price}
              </p>
            </motion.div>
          </Link>
        ))}
      </nav>
    </>
  );
}
