"use client";

import { RoundedBox } from "@react-three/drei";
import type { ProductModelType } from "@/CONFIG";
import {
  useLeatherMaterial,
  useBrassMaterial,
  useDarkTrimMaterial,
} from "./materials";

/**
 * Modèles procéduraux élégants qui ÉVOQUENT chaque produit
 * (formes composées + matériaux PBR) — remplacés plus tard par de
 * vrais scans .glb via <ProductModel modelSrc="..." />.
 */

type ModelProps = { color: string };

/* ------------------------------ Sac ------------------------------ */

function BagModel({ color }: ModelProps) {
  const leather = useLeatherMaterial(color);
  const brass = useBrassMaterial();
  const trim = useDarkTrimMaterial();

  return (
    <group position={[0, -0.15, 0]}>
      {/* Corps */}
      <RoundedBox args={[1.5, 1.02, 0.52]} radius={0.14} smoothness={4} material={leather} />
      {/* Rabat */}
      <RoundedBox
        args={[1.5, 0.62, 0.1]}
        radius={0.05}
        smoothness={4}
        position={[0, 0.28, 0.24]}
        rotation={[-0.08, 0, 0]}
        material={leather}
      />
      {/* Ligne de tranche sous le rabat */}
      <mesh position={[0, -0.05, 0.27]} material={trim}>
        <boxGeometry args={[1.44, 0.015, 0.012]} />
      </mesh>
      {/* Poignée */}
      <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]} material={leather}>
        <torusGeometry args={[0.42, 0.05, 20, 48, Math.PI]} />
      </mesh>
      {/* Fermoir */}
      <mesh position={[0, 0.05, 0.31]} material={brass}>
        <cylinderGeometry args={[0.075, 0.075, 0.05, 32]} />
      </mesh>
      <mesh position={[0, 0.05, 0.345]} material={brass}>
        <cylinderGeometry args={[0.028, 0.028, 0.04, 24]} />
      </mesh>
      {/* Pieds laiton */}
      {[
        [-0.55, -0.55, 0.16],
        [0.55, -0.55, 0.16],
        [-0.55, -0.55, -0.16],
        [0.55, -0.55, -0.16],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} material={brass}>
          <sphereGeometry args={[0.045, 16, 16]} />
        </mesh>
      ))}
    </group>
  );
}

/* ----------------------------- Cabas ------------------------------ */

function ToteModel({ color }: ModelProps) {
  const leather = useLeatherMaterial(color, 0.55);
  const brass = useBrassMaterial();
  const trim = useDarkTrimMaterial();

  return (
    <group position={[0, -0.1, 0]}>
      {/* Corps haut */}
      <RoundedBox args={[1.35, 1.35, 0.5]} radius={0.1} smoothness={4} material={leather} />
      {/* Bord supérieur (tranche) */}
      <mesh position={[0, 0.68, 0]} material={trim}>
        <boxGeometry args={[1.3, 0.02, 0.44]} />
      </mesh>
      {/* Anses */}
      <mesh position={[0, 0.95, 0.14]} rotation={[Math.PI / 2, 0, 0]} material={leather}>
        <torusGeometry args={[0.4, 0.042, 18, 44, Math.PI]} />
      </mesh>
      <mesh position={[0, 0.95, -0.14]} rotation={[Math.PI / 2, 0, 0]} material={leather}>
        <torusGeometry args={[0.4, 0.042, 18, 44, Math.PI]} />
      </mesh>
      {/* Rivets */}
      {[
        [-0.4, 0.5, 0.26],
        [0.4, 0.5, 0.26],
        [-0.4, 0.5, -0.26],
        [0.4, 0.5, -0.26],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]} material={brass}>
          <sphereGeometry args={[0.035, 16, 16]} />
        </mesh>
      ))}
      {/* Fond renforcé */}
      <RoundedBox
        args={[1.37, 0.16, 0.52]}
        radius={0.05}
        smoothness={3}
        position={[0, -0.66, 0]}
        material={trim}
      />
    </group>
  );
}

/* --------------------------- Portefeuille -------------------------- */

function WalletModel({ color }: ModelProps) {
  const leather = useLeatherMaterial(color, 0.42);
  const brass = useBrassMaterial();
  const trim = useDarkTrimMaterial();

  return (
    <group rotation={[0.15, 0, 0]}>
      {/* Deux volets légèrement ouverts, comme un livre */}
      <group rotation={[0, 0.32, 0]} position={[-0.02, 0, 0]}>
        <RoundedBox
          args={[0.72, 1.05, 0.07]}
          radius={0.035}
          smoothness={4}
          position={[-0.36, 0, 0]}
          material={leather}
        />
        {/* Fentes cartes */}
        {[0.22, 0.02, -0.18].map((y, i) => (
          <mesh key={i} position={[-0.36, y, 0.038]} material={trim}>
            <boxGeometry args={[0.56, 0.012, 0.008]} />
          </mesh>
        ))}
      </group>
      <group rotation={[0, -0.32, 0]} position={[0.02, 0, 0]}>
        <RoundedBox
          args={[0.72, 1.05, 0.07]}
          radius={0.035}
          smoothness={4}
          position={[0.36, 0, 0]}
          material={leather}
        />
        {/* Poche billets suggérée */}
        <mesh position={[0.36, 0.28, 0.038]} material={trim}>
          <boxGeometry args={[0.56, 0.012, 0.008]} />
        </mesh>
      </group>
      {/* Dos / charnière */}
      <mesh material={leather}>
        <cylinderGeometry args={[0.045, 0.045, 1.05, 24]} />
      </mesh>
      {/* Bouton pression laiton */}
      <mesh position={[0.62, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]} material={brass}>
        <cylinderGeometry args={[0.045, 0.045, 0.03, 24]} />
      </mesh>
    </group>
  );
}

/* ----------------------------- Ceinture ---------------------------- */

function BeltModel({ color }: ModelProps) {
  const leather = useLeatherMaterial(color, 0.38);
  const brass = useBrassMaterial();

  return (
    <group rotation={[Math.PI / 2.4, 0, 0]}>
      {/* Lanière enroulée (tore aplati) */}
      <mesh material={leather} scale={[1, 1, 0.42]}>
        <torusGeometry args={[0.82, 0.16, 24, 72]} />
      </mesh>
      <mesh material={leather} scale={[0.82, 0.82, 0.5]} position={[0, 0, 0.02]}>
        <torusGeometry args={[0.8, 0.14, 22, 64]} />
      </mesh>
      {/* Boucle : cadre laiton */}
      <group position={[0, 0.86, 0.18]} rotation={[0.5, 0, 0]}>
        <mesh material={brass}>
          <torusGeometry args={[0.19, 0.032, 16, 4]} />
        </mesh>
        {/* Ardillon */}
        <mesh position={[0, -0.02, 0]} rotation={[0, 0, Math.PI / 2]} material={brass}>
          <cylinderGeometry args={[0.016, 0.01, 0.36, 12]} />
        </mesh>
      </group>
      {/* Bout de lanière qui dépasse */}
      <mesh position={[0.35, 0.78, 0.16]} rotation={[0.4, 0.3, -0.5]} material={leather}>
        <boxGeometry args={[0.5, 0.15, 0.035]} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */

export default function ProceduralModel({
  type,
  color,
}: {
  type: ProductModelType;
  color: string;
}) {
  switch (type) {
    case "bag":
      return <BagModel color={color} />;
    case "tote":
      return <ToteModel color={color} />;
    case "wallet":
      return <WalletModel color={color} />;
    case "belt":
      return <BeltModel color={color} />;
  }
}
