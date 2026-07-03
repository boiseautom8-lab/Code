"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { OrbitControls, Html } from "@react-three/drei";
import type { Hotspot, ProductModelType } from "@/CONFIG";
import ProductModel from "@/components/three/ProductModel";

const SceneCanvas = dynamic(() => import("@/components/three/SceneCanvas"), {
  ssr: false,
});

/**
 * Mode libre : l'objet se fait tourner au doigt / à la souris
 * (OrbitControls avec inertie douce), zoom molette / pincement,
 * hotspots cliquables qui ouvrent une bulle d'information.
 */
export default function ExploreViewer({
  type,
  color,
  modelSrc,
  hotspots,
}: {
  type: ProductModelType;
  color: string;
  modelSrc?: string;
  hotspots: Hotspot[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const [interacted, setInteracted] = useState(false);

  return (
    <div className="relative h-[70svh] min-h-[420px] w-full overflow-hidden rounded-3xl border border-ink/10 bg-sable/60">
      <SceneCanvas interactive>
        <group>
          <ProductModel type={type} color={color} modelSrc={modelSrc} />
          {hotspots.map((h) => (
            <Html
              key={h.id}
              position={h.position}
              center
              zIndexRange={[40, 0]}
              style={{ pointerEvents: "auto" }}
            >
              <div className="relative">
                <button
                  type="button"
                  aria-label={h.title}
                  onClick={() =>
                    setActive((cur) => (cur === h.id ? null : h.id))
                  }
                  className={`flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur transition-all duration-300 ${
                    active === h.id
                      ? "scale-110 border-grenat bg-grenat text-porcelain"
                      : "border-ink/20 bg-porcelain/80 text-ink hover:border-grenat hover:text-grenat"
                  }`}
                >
                  <span className="text-sm leading-none">+</span>
                </button>
                {active === h.id && (
                  <div className="absolute left-1/2 top-9 w-56 -translate-x-1/2 rounded-2xl border border-ink/10 bg-porcelain/95 p-4 text-left shadow-xl shadow-ink/10 backdrop-blur">
                    <p className="font-display text-sm font-semibold">{h.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink/65">{h.text}</p>
                  </div>
                )}
              </div>
            </Html>
          ))}
        </group>
        <OrbitControls
          enablePan={false}
          enableDamping
          dampingFactor={0.07}
          minDistance={2.4}
          maxDistance={8}
          minPolarAngle={Math.PI * 0.15}
          maxPolarAngle={Math.PI * 0.85}
          autoRotate={!interacted}
          autoRotateSpeed={0.9}
          onStart={() => setInteracted(true)}
        />
      </SceneCanvas>

      {/* Hint */}
      <div
        className={`pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-ink/70 px-4 py-2 text-[11px] tracking-wide text-porcelain backdrop-blur transition-opacity duration-700 ${
          interacted ? "opacity-0" : "opacity-100"
        }`}
      >
        Faites tourner du doigt · pincez pour zoomer · touchez les +
      </div>
    </div>
  );
}
