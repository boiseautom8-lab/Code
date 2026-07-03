"use client";

import { Environment, Lightformer, ContactShadows } from "@react-three/drei";

/**
 * Éclairage "studio" généré localement avec des Lightformers :
 * même rendu qu'un preset HDRI drei, mais sans téléchargement réseau —
 * la démo fonctionne donc aussi avec une connexion capricieuse en boutique.
 */
export default function StudioEnvironment() {
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 4]} intensity={0.7} />
      <Environment resolution={256} frames={1}>
        {/* Softbox principale au-dessus */}
        <Lightformer
          intensity={4}
          position={[0, 4, 0]}
          rotation-x={Math.PI / 2}
          scale={[9, 9, 1]}
        />
        {/* Bandeau chaud côté droit (reflets cuir) */}
        <Lightformer
          intensity={1.6}
          color="#ffe9cf"
          position={[5, 1, 1]}
          rotation-y={-Math.PI / 2}
          scale={[6, 2.5, 1]}
        />
        {/* Contre-jour froid léger côté gauche */}
        <Lightformer
          intensity={1.1}
          color="#dfe8ff"
          position={[-5, 2, -1]}
          rotation-y={Math.PI / 2}
          scale={[6, 3, 1]}
        />
        {/* Rim light arrière */}
        <Lightformer
          intensity={2.2}
          position={[0, 3, -5]}
          scale={[8, 3, 1]}
        />
      </Environment>
      <ContactShadows
        position={[0, -1.25, 0]}
        opacity={0.4}
        scale={7}
        blur={2.6}
        far={3.2}
        resolution={256}
        frames={1}
      />
    </>
  );
}
