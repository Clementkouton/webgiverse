import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

/* Robots (skill seo-nextjs §3) : exploration publique autorisée, zones privées
   bloquées (/espace-client/ : portail client ; /api/ : endpoints), sitemap déclaré. */

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.url;
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/espace-client/", "/api/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
