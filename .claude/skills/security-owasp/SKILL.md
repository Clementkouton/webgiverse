---
name: security-owasp
description: Durcissement de sécurité OWASP pour Next.js App Router, PostgreSQL/Prisma, authentification, paiements/webhooks et protection des données.
---
# SKILL SÉCURITÉ — WEBGIVERSE

## 1. Validation & Protection des entrées (OWASP Injection / XSS)
- Valider 100 % des données entrantes (formulaires, Server Actions, Route Handlers `/api/*`, paramètres dynamiques) avec **Zod** côté serveur.
- Ne jamais utiliser `dangerouslySetInnerHTML` avec du contenu utilisateur non assaini.
- Utiliser exclusivement des requêtes paramétrées via **Prisma** sur PostgreSQL (jamais de `$queryRawUnsafe`).

## 2. Authentification, Sessions & Contrôle d'Accès (RBAC / IDOR)
- Hacher tous les mots de passe avec `bcryptjs` (facteur de coût >= 10) et ne jamais retourner `passwordHash` dans les requêtes ou réponses JSON.
- Configurer les cookies de session avec `httpOnly: true`, `secure: process.env.NODE_ENV === "production"`, `sameSite: "lax"` et `path: "/"`.
- Vérifier systématiquement la session active et le rôle (`CLIENT` ou `ADMIN`) côté serveur dans les layouts protégés (`/espace-client/dashboard`) et avant toute mutation de données.
- Prévenir les failles **IDOR** : filtrer toute lecture ou modification de projet, facture ou message par `userId: session.user.id` (sauf rôle `ADMIN`).

## 3. Protection des APIs, Webhooks & Quotas IA
- Appliquer un limiteur de débit (`rate-limit.ts`) sur `/api/auth`, `/api/leads`, `/api/newsletter` et tout endpoint consommant une API IA.
- Si un webhook externe (ex. Chariow, Stripe) est connecté, vérifier systématiquement sa signature cryptographique et l'idempotence (`WebhookEvent`) avant de valider une licence ou un paiement.

## 4. Secrets, En-têtes HTTP & Déploiement
- Aucune clé API, URL PostgreSQL (`DATABASE_URL`) ou secret JWT en dur dans le code source. Ne jamais préfixer un secret par `NEXT_PUBLIC_`.
- Maintenir les en-têtes de sécurité HTTP dans `next.config.ts` : `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
