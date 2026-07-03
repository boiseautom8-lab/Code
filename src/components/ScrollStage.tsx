"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import type { JourneyStep, ProductModelType } from "@/CONFIG";
import JourneyRig from "@/components/three/JourneyRig";

const SceneCanvas = dynamic(() => import("@/components/three/SceneCanvas"), {
  ssr: false,
});

/**
 * L'EXPÉRIENCE SIGNATURE — scroll immersif :
 * le produit 3D est épinglé au centre de l'écran (position sticky),
 * le défilement pilote la rotation / le zoom du modèle via GSAP
 * ScrollTrigger (scrub), pendant que les sections de texte glissent
 * autour de lui et qu'une typographie display géante se déplace en
 * parallaxe à l'arrière-plan.
 */
export default function ScrollStage({
  steps,
  accentWord,
  color,
  modelType,
  modelSrc,
  finale,
}: {
  steps: JourneyStep[];
  accentWord: string;
  color: string;
  modelType: ProductModelType;
  modelSrc?: string;
  /** Contenu du dernier écran (prix + CTA). Compte comme une étape. */
  finale?: ReactNode;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const reduced = useReducedMotion() ?? false;
  const [mounted, setMounted] = useState(false);

  const slabCount = steps.length + (finale ? 1 : 0);
  // La finale réutilise la keyframe "hero" pour revenir de face.
  const keyframes = [
    ...steps.map((s) => s.keyframe),
    ...(finale ? [{ ...steps[0].keyframe, rotY: steps[0].keyframe.rotY + Math.PI * 2 }] : []),
  ];

  useEffect(() => {
    setMounted(true);
    gsap.registerPlugin(ScrollTrigger);
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const st = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    // Typo géante en parallaxe, scrubée par le scroll
    let wordTween: gsap.core.Tween | undefined;
    if (wordRef.current && !reduced) {
      wordTween = gsap.fromTo(
        wordRef.current,
        { xPercent: 6, yPercent: 14 },
        {
          xPercent: -6,
          yPercent: -14,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
          },
        }
      );
    }

    return () => {
      st.kill();
      wordTween?.scrollTrigger?.kill();
      wordTween?.kill();
    };
  }, [reduced, slabCount]);

  return (
    <section ref={wrapperRef} className="relative" aria-label="Présentation immersive">
      {/* Scène épinglée */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Mot géant en parallaxe */}
        <div
          ref={wordRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <span className="select-none whitespace-nowrap font-display text-[26vw] font-semibold leading-none tracking-tight text-ink/[0.05] md:text-[20vw]">
            {accentWord}
          </span>
        </div>

        {/* Produit 3D */}
        <div className="absolute inset-0">
          {mounted && (
            <SceneCanvas>
              <JourneyRig
                progressRef={progressRef}
                keyframes={keyframes}
                type={modelType}
                color={color}
                modelSrc={modelSrc}
                reducedMotion={reduced}
              />
            </SceneCanvas>
          )}
        </div>

        {/* Indice de scroll (visible au début seulement, s'estompe via CSS) */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col items-center gap-2 text-ink/40"
          >
            <span className="text-[10px] uppercase tracking-widest2">Faites défiler</span>
            <span className="block h-8 w-px animate-pulse bg-ink/30" />
          </motion.div>
        </div>
      </div>

      {/* Sections de texte qui glissent par-dessus la scène épinglée */}
      <div className="relative z-10" style={{ marginTop: "-100svh" }}>
        {steps.map((step, i) => (
          <StepSlab key={i} step={step} />
        ))}
        {finale && (
          <div className="flex min-h-[100svh] items-center justify-center px-5">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.4, once: false }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto rounded-3xl bg-porcelain/75 px-6 py-8 text-center ring-1 ring-ink/5 backdrop-blur-md md:px-10"
            >
              {finale}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}

function StepSlab({ step }: { step: JourneyStep }) {
  const align = step.align ?? "left";
  const alignClass =
    align === "center"
      ? "justify-center text-center"
      : align === "right"
        ? "justify-end text-left"
        : "justify-start text-left";

  return (
    <div
      className={`flex h-[100svh] px-5 md:px-16 ${alignClass} ${
        step.hero
          ? "items-start pt-[13svh] md:items-center md:pt-0"
          : "items-center"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 46 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ amount: 0.45, once: false }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto ${
          step.hero
            ? "max-w-3xl"
            : "max-w-sm rounded-3xl bg-porcelain/75 p-6 ring-1 ring-ink/5 backdrop-blur-md md:max-w-md md:p-8"
        }`}
      >
        {step.eyebrow && <p className="eyebrow mb-3">{step.eyebrow}</p>}
        {step.hero ? (
          <h1 className="font-display text-[16vw] font-semibold leading-[0.95] tracking-tight md:text-8xl">
            {step.title}
          </h1>
        ) : (
          <h2 className="font-display text-3xl font-medium leading-tight md:text-5xl">
            {step.title}
          </h2>
        )}
        {step.text && (
          <p
            className={`mt-4 text-base leading-relaxed text-ink/65 md:text-lg ${
              step.hero ? "mx-auto max-w-md" : ""
            }`}
          >
            {step.text}
          </p>
        )}
      </motion.div>
    </div>
  );
}
