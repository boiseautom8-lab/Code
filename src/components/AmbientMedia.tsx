"use client";

import { useState } from "react";

/**
 * Emplacement pour vidéo d'ambiance IA (Higgsfield / Runway) avec
 * fallback gradient tant que l'asset n'est pas généré.
 * Déposer le fichier listé dans AI-ASSETS-TODO.md dans /public/ai-assets
 * et il sera lu automatiquement.
 */
export default function AmbientMedia({
  src,
  poster,
  className = "",
  overlay = true,
}: {
  src: string;
  poster?: string;
  className?: string;
  overlay?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`} aria-hidden>
      {/* Fallback : dégradé cuir / lumière d'atelier */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 20% 10%, #e9e4da 0%, #d9d0c0 34%, #b39a78 62%, #6e4a2c 88%, #43121B 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-40 mix-blend-multiply"
        style={{
          background:
            "radial-gradient(60% 50% at 75% 80%, rgba(94,27,38,0.55) 0%, transparent 70%)",
        }}
      />
      {!failed && (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          onError={() => setFailed(true)}
        />
      )}
      {overlay && <div className="absolute inset-0 bg-ink/20" />}
    </div>
  );
}
