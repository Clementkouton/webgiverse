# Skill : PostgreSQL + Prisma — Webgiverse

## Modele de donnees (6 modeles)
- `User` (CLIENT | ADMIN) — authentification bcrypt, email unique
- `Project` — suivi des projets client (statut AUDIT | IN_PROGRESS | DEPLOYED, progression, livrables JSON)
- `LeadRequest` — demandes de contact qualifies (statut NEW | CONTACTED | QUALIFIED)
- `CaseStudy` — etudes de cas publiees (slug unique, metriques JSON, stack[])
- `AiTool` — annuaire d'outils IA (categorie indexee)
- `NewsletterSubscriber` — emails uniques

## Regles Prisma
- Client unique en singleton : `src/lib/prisma.ts` avec `globalThis` en dev pour eviter l'epuisement de connexions.
- Toujours filtrer par `userId` dans l'espace client ; relations avec `onDelete: Cascade` sur Project.
- Index sur toutes les colonnes filtreees : `Project.userId`, `LeadRequest.status`, `LeadRequest.createdAt`, `AiTool.category`.
- Erreurs : intercepter `P2002` (contrainte unique) et renvoyer un message metier en francais ; les autres erreurs deviennent "Erreur serveur".
- JSON : `deliverables` = tableau de chaines, `metrics` = objet cle/valeur, toujours valorises par defaut.

## Workflow
1. Modifier `prisma/schema.prisma`
2. `npm run db:migrate -- --name < changement >` (ou `db:push` en prototypage)
3. `npm run db:seed` pour les donnees de demonstration
4. `npm run db:studio` pour inspecter

## Connexion
- PostgreSQL local via Docker : `docker run --name webgiverse-db -e POSTGRES_USER=webgiverse -e POSTGRES_PASSWORD=webgiverse -e POSTGRES_DB=webgiverse -p 5432:5432 -d postgres:16`
- Ou base managed (Neon / Supabase) : copier l'URL dans `DATABASE_URL`.
