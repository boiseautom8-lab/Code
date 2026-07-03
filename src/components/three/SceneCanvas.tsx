"use client";

import { Suspense, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import StudioEnvironment from "./StudioEnvironment";

/**
 * Canvas 3D partagé : DPR adaptatif (réduit automatiquement la
 * résolution si le framerate chute, notamment sur mobile),
 * fond transparent, loader élégant pendant l'initialisation.
 */
export default function SceneCanvas({
  children,
  interactive = false,
  className = "",
}: {
  children: ReactNode;
  interactive?: boolean;
  className?: string;
}) {
  const [dpr, setDpr] = useState<[number, number]>([1, 1.8]);
  const [ready, setReady] = useState(false);

  return (
    <div
      className={`relative h-full w-full ${className}`}
      style={{
        pointerEvents: interactive ? "auto" : "none",
        touchAction: interactive ? "none" : "auto",
      }}
    >
      {/* Loader élégant tant que le WebGL n'est pas prêt */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-700 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="inline-block h-10 w-10 animate-[spin_1.6s_linear_infinite] rounded-full border border-ink/15 border-t-grenat" />
      </div>

      <Canvas
        dpr={dpr}
        camera={{ position: [0, 0, 5], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={() => setReady(true)}
        style={{ background: "transparent" }}
      >
        <PerformanceMonitor
          onDecline={() => setDpr([0.8, 1.2])}
          onIncline={() => setDpr([1, 1.8])}
        >
          <Suspense fallback={null}>
            <StudioEnvironment />
            {children}
          </Suspense>
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
