"use client";

import { useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { Keyframe, ProductModelType } from "@/CONFIG";
import ProductModel from "./ProductModel";

const DEFAULT_KF: Required<Keyframe> = {
  rotY: 0,
  rotX: 0,
  camZ: 5,
  posY: 0,
  posX: 0,
};

function kf(k: Keyframe): Required<Keyframe> {
  return { ...DEFAULT_KF, ...k };
}

/**
 * Rig piloté par le scroll : interpole rotation / position / zoom
 * entre les keyframes de chaque étape, avec amortissement pour un
 * mouvement soyeux. `progressRef` (0 → 1) est alimenté par ScrollTrigger.
 */
export default function JourneyRig({
  progressRef,
  keyframes,
  type,
  color,
  modelSrc,
  reducedMotion = false,
}: {
  progressRef: MutableRefObject<number>;
  keyframes: Keyframe[];
  type: ProductModelType;
  color: string;
  modelSrc?: string;
  reducedMotion?: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const time = useRef(0);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    time.current += delta;

    const frames = keyframes.length
      ? keyframes.map(kf)
      : [DEFAULT_KF];

    // Position fractionnaire dans la timeline des keyframes
    const p = THREE.MathUtils.clamp(progressRef.current, 0, 1) * (frames.length - 1);
    const i = Math.floor(p);
    const t = p - i;
    const a = frames[i];
    const b = frames[Math.min(i + 1, frames.length - 1)];

    // Easing doux entre deux étapes
    const e = t * t * (3 - 2 * t);

    const targetRotY = THREE.MathUtils.lerp(a.rotY, b.rotY, e);
    const targetRotX = THREE.MathUtils.lerp(a.rotX, b.rotX, e);
    const targetPosY = THREE.MathUtils.lerp(a.posY, b.posY, e);
    const targetPosX = THREE.MathUtils.lerp(a.posX, b.posX, e);
    const targetCamZ = THREE.MathUtils.lerp(a.camZ, b.camZ, e);

    // Flottement subtil (désactivé si prefers-reduced-motion)
    const bob = reducedMotion ? 0 : Math.sin(time.current * 0.9) * 0.03;
    const sway = reducedMotion ? 0 : Math.sin(time.current * 0.6) * 0.02;

    // Cadrage responsive : sur mobile le produit est réduit et abaissé
    // pour laisser respirer la typographie (lisibilité avant tout).
    const width = state.size.width;
    const scale = width < 640 ? 0.58 : width < 1024 ? 0.8 : 1;
    const yShift = width < 640 ? -0.3 : 0;

    const damp = THREE.MathUtils.damp;
    g.rotation.y = damp(g.rotation.y, targetRotY + sway, 4.5, delta);
    g.rotation.x = damp(g.rotation.x, targetRotX, 4.5, delta);
    g.position.y = damp(g.position.y, targetPosY * scale + yShift + bob, 4.5, delta);
    g.position.x = damp(g.position.x, targetPosX * scale, 4.5, delta);
    g.scale.setScalar(damp(g.scale.x, scale, 4, delta));

    state.camera.position.z = damp(state.camera.position.z, targetCamZ, 4, delta);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={group}>
      <ProductModel type={type} color={color} modelSrc={modelSrc} />
    </group>
  );
}
