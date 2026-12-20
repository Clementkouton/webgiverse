---
name: design-webgiverse
description: Charte graphique stricte Webgiverse sans dégradé, contraste élevé Light/Dark mode, responsive grand écran et composants interactifs.
---
# SKILL DESIGN — WEBGIVERSE

## 1. Règle absolue : Zéro Dégradé CSS
- Interdiction stricte d'utiliser `bg-gradient-*`, `linear-gradient`, `radial-gradient`, `conic-gradient`, `from-*`, `via-*`, `to-*`.
- Tous les fonds, boutons, cartes, badges et illustrations vectorielles utilisent exclusivement des **aplats de couleurs unies**.

## 2. Palette officielle Webgiverse
- **Primaire (CTA & Liens actifs) :** `#1D4ED8` (hover `#1E40AF`, texte `#FFFFFF`).
- **Accent (Badges, États secondaires) :** `#5B21B6` (hover `#4C1D95`, texte `#FFFFFF`).
- **Mode Clair (`light`) :** Fond `#FFFFFF`, surface `#F8FAFC` / `#F1F5F9`, texte principal `#0F172A`, texte secondaire `#475569`, bordure `#E2E8F0`.
- **Mode Sombre (`dark`) :** Fond `#090D16`, surface `#0F172A` / `#172554`, texte principal `#F8FAFC`, texte secondaire `#94A3B8`, bordure `#1E293B`.
- **Sémantique (aplat) :** Succès `#15803D` (fond `#DCFCE7`), Alerte `#B45309` (fond `#FEF3C7`), Erreur `#B91C1C` (fond `#FEE2E2`).

## 3. Contraste & Lisibilité (Anti-bug Light/Dark)
- Ne jamais appliquer `text-white` seul sur un titre ou une carte dont le fond change selon le thème : toujours écrire `text-slate-900 dark:text-white`.
- Sur fond sombre (`#090D16`, `#0F172A`, `#172554`), utiliser `text-blue-300` ou `text-blue-400` (jamais `text-blue-700` ni `text-blue-800`).
- Vérifier que `@custom-variant dark (&:where(.dark, .dark *));` est présent dans `src/app/globals.css`.

## 4. Mise en page, Typographie & Icônes
- **Largeur grand écran :** Utiliser `w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16` (jamais `max-w-7xl` qui comprime les grands écrans).
- **Anti-débordement horizontal :** Toujours maintenir `overflow-x-hidden` sur `html, body` et `min-w-0` sur les colonnes Grid/Flex.
- **Navigation responsive :** Basculer le menu desktop à `xl:` (1280px) et afficher le tiroir mobile en dessous (`xl:hidden`).
- **Typographie :** `Bricolage Grotesque` pour les titres (`<h1>`–`<h3>`), `Inter` pour le corps de texte.
- **Icônes :** Utiliser exclusivement `@tabler/icons-react`.
