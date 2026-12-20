---
name: seo-nextjs
description: Optimisation SEO technique, sémantique et locale (Next.js App Router, Metadata, OpenGraph, JSON-LD, Sitemap, Robots, Core Web Vitals).
---
# SKILL SEO — WEBGIVERSE

## 1. Métadonnées & Balises OpenGraph
- Exporter `metadata` (pages statiques) ou `generateMetadata()` (pages dynamiques `/services/[slug]`, `/formations/[slug]`, `/secteurs/[slug]`, `/projets/[slug]`, `/ressources/playbooks/[slug]`).
- Inclure sur chaque page : `title` unique (< 60 caractères), `description` incitative (140–160 caractères), `alternates.canonical`, `openGraph` (`title`, `description`, `url`, `siteName: "Webgiverse"`, `locale: "fr_FR"`, `type: "website"`) et `twitter` (`card: "summary_large_image"`).

## 2. Architecture Sémantique & Maillage Interne
- Respecter strictement **un seul `<h1>` par page**, suivi d'une hiérarchie logique `<h2>` → `<h3>`.
- Utiliser des balises HTML5 sémantiques (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- Assurer un maillage interne dense entre les pages Services, Formations, Secteurs, Projets et Ressources avec des ancres descriptives.

## 3. Fichiers Techniques & Indexation
- Maintenir `src/app/sitemap.ts` à jour avec toutes les URLs statiques et dynamiques générées depuis `src/content/site.ts`.
- Maintenir `src/app/robots.ts` autorisant l'exploration publique (`Allow: /`) et bloquant les zones privées (`Disallow: /espace-client/`, `Disallow: /api/`).

## 4. Données Structurées (Schema.org JSON-LD)
- Injecter un bloc `<script type="application/ld+json">` validé sur :
  - **Accueil (`/`) :** `Organization` + `ProfessionalService` (Webgiverse, fondé par KOUTON Clément, zones desservies : Bénin, Afrique francophone, Europe, International).
  - **Services & Formations :** `Service` / `Course` avec description et prestataire.
  - **Sections FAQ :** `FAQPage` reprenant exactement les questions/réponses visibles à l'écran.

## 5. Accessibilité & Core Web Vitals
- Attributs `aria-label` explicites sur tous les boutons contenant uniquement une icône (bouton thème Lune/Soleil, menu mobile, bouton œil mot de passe).
- Utiliser `next/font/google` avec `display: "swap"` pour éviter tout décalage de mise en page (CLS = 0).
