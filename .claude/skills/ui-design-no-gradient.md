# Skill : UI Design Webgiverse — Zéro dégradé, aplats purs

## Règle absolue
Aucun dégradé CSS n'est autorisé dans le projet Webgiverse. Ceci inclut :

- `linear-gradient(...)` / `radial-gradient(...)` / `conic-gradient(...)`
- Les classes Tailwind `bg-gradient-to-*`, `from-*`, `via-*`, `to-*`
- Les masques de type `mask-image` avec dégradés (effet fondu de marquee)
- Les `background-blend` reposant sur des dégradés

## Alternative imposee
Utiliser exclusivement des aplats de couleur pleins (solid colors).

- Un effet de fondu sur un marquee se remplace par un cadre net (`border-line`) ou une absence de masque.
- Une texture pointillée se remplace par une surface pleine (`bg-surface`, `bg-surface-alt`).
- Une "profondeur" visuelle s'obtient par superposition de surfaces pleines + bordures (`border-line`) + ombres légères.

## Palette officielle Webgiverse (source unique)
Interdiction d'utiliser toute autre valeur de marque (notamment #0754e2, #0A0A0A, #141414, #262626, #f59e0b, #ea580c).

| Rôle | Light | Dark |
| --- | --- | --- |
| Fond | `#FFFFFF` | `#090D16` |
| Surface | `#F8FAFC` | `#0F172A` |
| Surface alternative | `#F1F5F9` | `#172554` |
| Texte principal | `#0F172A` | `#F8FAFC` |
| Texte secondaire | `#475569` | `#94A3B8` |
| Bordures | `#E2E8F0` | `#1E293B` |

Couleurs d'accent (identiques dans les deux thèmes) :

- Bleu Électrique : `#1D4ED8` (hover `#1E40AF`) — actions principales, liens, focus
- Violet Profond : `#5B21B6` (hover `#4C1D95`) — accents secondaires, tags, dégradé de marque par aplats
- Bleu Nuit : `#172554` / `#0F172A` — cartes CTA, footer, sections sombres
- Succès : `#15803D` (fond `#DCFCE7`)
- Alerte : `#B45309` (fond `#FEF3C7`)

## Typographie et iconographie
- Titres : Bricolage Grotesque (via `next/font/google`, variable `--font-bricolage`)
- Corps : Inter (variable `--font-inter`)
- Icônes : `@tabler/icons-react` uniquement
- Aucune image externe : les visuels sont construits en HTML/CSS/SVG purs

## Checklist avant tout commit UI
1. `grep -ri "gradient" src/` retourne zero resultat
2. Toutes les couleurs proviennent des tokens (`bg-background`, `bg-surface`, `bg-surface-alt`, `text-foreground`, `text-muted`, `border-line`, `bg-electric`, `bg-violet`, `bg-navy`...)
3. Chaque composant supporte le theme clair ET le theme sombre
4. Contraste AA minimum sur tous les textes
