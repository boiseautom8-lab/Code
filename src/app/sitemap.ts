import type { MetadataRoute } from "next";
import { PRODUCTS, SITE_URL } from "@/CONFIG";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, priority: 1 },
    { url: `${SITE_URL}/collection`, lastModified: now, priority: 0.9 },
    ...PRODUCTS.map((p) => ({
      url: `${SITE_URL}/produit/${p.slug}`,
      lastModified: now,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/a-propos`, lastModified: now, priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: now, priority: 0.6 },
  ];
}
