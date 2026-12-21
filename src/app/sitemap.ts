import type { MetadataRoute } from "next";
import { caseStudies, formations, playbooks, secteurs, services, siteConfig } from "@/content/site";

/* Sitemap (skill seo-nextjs §3) : toutes les routes statiques publiques + les
   routes dynamiques générées depuis src/content/site.ts. Les zones privées
   (/espace-client/*) et les endpoints (/api/*) en sont volontairement exclues,
   conformément à robots.ts. */

const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/formations", priority: 0.8 },
  { path: "/secteurs", priority: 0.8 },
  { path: "/projets", priority: 0.8 },
  { path: "/ressources", priority: 0.7 },
  { path: "/a-propos", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.url;
  const lastModified = new Date();
  const changeFrequency = "monthly" as const;

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${base}${route.path}`,
    lastModified,
    changeFrequency,
    priority: route.priority,
  }));

  const dynamicEntries: MetadataRoute.Sitemap = [
    ...services.map((item) => ({ url: `${base}/services/${item.slug}`, priority: 0.8 })),
    ...formations.map((item) => ({ url: `${base}/formations/${item.slug}`, priority: 0.7 })),
    ...secteurs.map((item) => ({ url: `${base}/secteurs/${item.slug}`, priority: 0.7 })),
    ...caseStudies.map((item) => ({ url: `${base}/projets/${item.slug}`, priority: 0.7 })),
    ...playbooks.map((item) => ({ url: `${base}/ressources/playbooks/${item.slug}`, priority: 0.6 })),
  ].map((entry) => ({ ...entry, lastModified, changeFrequency }));

  return [...staticEntries, ...dynamicEntries];
}
