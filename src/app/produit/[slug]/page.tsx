import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProduct, getAdjacentProducts, BUSINESS } from "@/CONFIG";
import ProductPageClient from "./ProductPageClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProduct(params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.description} ${product.price} — à découvrir en boutique, ${BUSINESS.address}.`,
    openGraph: {
      title: `${product.name} — ${BUSINESS.name}`,
      description: product.description,
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const { prev, next } = getAdjacentProducts(product.slug);

  return <ProductPageClient product={product} prev={prev} next={next} />;
}
