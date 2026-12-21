import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

/* Helpers SEO partagés (skill .claude/skills/seo-nextjs/SKILL.md) :
   - buildMetadata : title/description + canonical + OpenGraph + Twitter sur chaque page
   - JSON-LD : Organization + ProfessionalService (accueil) et FAQPage (sections FAQ)
   Les données injectées en JSON-LD proviennent uniquement de src/content/* (jamais
   d'une entrée utilisateur) ; jsonLdString échappe « < » pour neutraliser toute
   fermeture prématurée de balise <script>. */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? siteConfig.url;

type BuildMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function buildMetadata({ title, description, path }: BuildMetadataInput): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/* Graph Organization + ProfessionalService pour la page d'accueil :
   fondateur KOUTON Clément, zones desservies Bénin / Afrique francophone /
   Europe / International (skill seo-nextjs §4). */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: SITE_URL,
        email: siteConfig.email,
        ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
        founder: {
          "@type": "Person",
          name: siteConfig.founder.name,
          jobTitle: siteConfig.founder.role,
          alumniOf: "IFRI — Institut de Formation et de Recherche Informatique (Bénin)",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.cities[0],
          addressCountry: "BJ",
        },
        areaServed: ["Bénin", "Afrique francophone", "Europe", "International"],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#professionalservice`,
        name: siteConfig.name,
        url: SITE_URL,
        description: siteConfig.description,
        email: siteConfig.email,
        ...(siteConfig.phone ? { telephone: siteConfig.phone } : {}),
        priceRange: "$$",
        areaServed: ["Bénin", "Afrique francophone", "Europe", "International"],
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function faqJsonLd(entries: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}

export function jsonLdString(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
