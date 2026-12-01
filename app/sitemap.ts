import type { MetadataRoute } from "next";
import { SITE } from "./content";
import { guides } from "./guides";
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-01");
  return [
    { url: SITE, lastModified, changeFrequency: "monthly", priority: 1 },
    ...guides.map((g) => ({ url: `${SITE}/${g.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE}/support`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
