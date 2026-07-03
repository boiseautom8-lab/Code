"use client";

import { useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Carte avec micro-effet 3D au survol : légère inclinaison qui suit
 * le pointeur + ombre qui réagit. Neutre au toucher et si
 * prefers-reduced-motion est actif.
 */
export default function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});
  const reduced = useReducedMotion();

  const onMove = (e: React.PointerEvent) => {
    if (reduced || e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setStyle({
      transform: `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) translateY(-4px)`,
      boxShadow: `${(-px * 24).toFixed(0)}px ${(18 - py * 10).toFixed(0)}px 48px -18px rgba(23,19,16,0.35)`,
      transition: "box-shadow 0.15s ease-out",
    });
  };

  const onLeave = () =>
    setStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)",
      boxShadow: "0 10px 30px -18px rgba(23,19,16,0.25)",
      transition: "transform 0.5s cubic-bezier(0.22,1,0.36,1), box-shadow 0.5s ease",
    });

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={style}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
