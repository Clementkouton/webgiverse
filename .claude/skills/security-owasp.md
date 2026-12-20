# Skill : Sécurité OWASP — Webgiverse

## Validation des entrees
- Toute entree utilisateur (formulaires, Server Actions, routes API) est validee avec **Zod** (`src/lib/validators.ts`).
- Message d'erreur en francais, jamais de detail technique expose au client.
- Rejeter les champs inconnus (`.strict()`) et limiter les longueurs (email 254, message 2000...).

## Authentification et sessions
- Mots de passe hashes avec **bcryptjs** (10 rounds). Jamais de mot de passe en clair, jamais de hash logge.
- Session = cookie `webgiverse_session` httpOnly, sameSite `lax`, secure en production, duree 7 jours.
- Token : payload JSON base64url + HMAC-SHA256 signe avec `AUTH_SECRET`. Comparaison a temps constant (`crypto.timingSafeEqual`).
- Verification de session cote serveur uniquement (`src/lib/auth.ts`), jamais cote client.

## Autorisation (RBAC)
- Roles : `CLIENT` et `ADMIN` (enum Prisma).
- L'espace client ne renvoie que les projets du user authentifie (filtre `where: { userId }`).
- Toute Server Action reverifie la session avant d'ecrire en base.

## Protection applicative
- **CSRF** : Server Actions Next.js verifient l'Origin ; cookies sameSite ; aucune mutation via GET.
- **XSS** : React echappe par defaut ; interdiction de `dangerouslySetInnerHTML` sur des donnees utilisateur (seule exception : le script de theme, statique).
- **Injection SQL** : exclusivement des requetes Prisma parametrees ; aucune chaine SQL concatenee.
- **En-tetes** : CSP, X-Frame-Options DENY, nosniff, HSTS, Referrer-Policy, Permissions-Policy (`next.config.ts`).
- **Rate-limit** (simple, en memoire) sur les routes publiques : contact, newsletter, connexion.

## Donnees
- `.env` jamais committe ; `.env.example` documente les variables.
- Logs sans PII ; erreurs Prisma converties en messages generiques ("Erreur serveur, reessayez").
- Aucune donnee client n'est utilisee pour entraîner des modeles tiers (clause affichee sur le site).
