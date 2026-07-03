"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

/**
 * Matériau "cuir" PBR dont la couleur transite en douceur
 * vers la teinte de la variante sélectionnée.
 */
export function useLeatherMaterial(hex: string, roughness = 0.48) {
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(hex),
        roughness,
        metalness: 0.04,
        envMapIntensity: 0.9,
      }),
    // Créé une seule fois : la couleur est ensuite interpolée à chaque frame.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const target = useRef(new THREE.Color(hex));
  target.current.set(hex);

  useFrame((_, delta) => {
    const t = 1 - Math.exp(-6 * delta);
    material.color.lerp(target.current, t);
  });

  return material;
}

/** Laiton brossé pour fermoirs, rivets et boucles. */
export function useBrassMaterial() {
  return useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#B08D57"),
        roughness: 0.28,
        metalness: 1,
        envMapIntensity: 1.1,
      }),
    []
  );
}

/** Cuir sombre secondaire (tranches, doublures). */
export function useDarkTrimMaterial() {
  return useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#17110c"),
        roughness: 0.6,
        metalness: 0.02,
      }),
    []
  );
}
