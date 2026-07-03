"use client";

import { Suspense, Component, type ReactNode } from "react";
import { useGLTF } from "@react-three/drei";
import type { ProductModelType } from "@/CONFIG";
import ProceduralModel from "./ProceduralModels";

/**
 * <ProductModel /> — affiche le vrai scan .glb du produit s'il existe
 * (photogrammétrie Polycam / Luma AI déposée dans /public/models),
 * sinon le modèle procédural correspondant.
 *
 * Pour brancher un vrai scan : renseigner `modelSrc: "/models/xxx.glb"`
 * sur le produit dans CONFIG.ts. Rien d'autre à changer.
 */

function GLTFModel({ src }: { src: string }) {
  const { scene } = useGLTF(src);
  return <primitive object={scene} />;
}

class ModelErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export default function ProductModel({
  type,
  color,
  modelSrc,
}: {
  type: ProductModelType;
  color: string;
  modelSrc?: string;
}) {
  const procedural = <ProceduralModel type={type} color={color} />;

  if (!modelSrc) return procedural;

  return (
    <ModelErrorBoundary fallback={procedural}>
      <Suspense fallback={procedural}>
        <GLTFModel src={modelSrc} />
      </Suspense>
    </ModelErrorBoundary>
  );
}
