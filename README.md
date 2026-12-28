# Portfolio — Aboubacar Mamane Ibrahim

Portfolio personnel de développeur full-stack, en React 18, TypeScript, Vite et Tailwind CSS.

## Voir le portfolio

- **Aperçu direct** : ouvrir `index.html` à la racine (ou `dist/index.html`). C'est un build autonome : le JavaScript, le CSS, la police et les images sont intégrés dans le fichier, aucun serveur n'est nécessaire.
- **Développement** :

```bash
pnpm install
pnpm dev
```

La racine du serveur Vite redirige automatiquement vers l'entrée source `app.html`.

Autres commandes :

```bash
pnpm sync:github # synchronise tes dépôts GitHub taggés "portfolio" dans src/data/github.generated.json
pnpm build       # vérifie les types, compile et régénère index.html + dist/index.html
pnpm preview     # sert le dossier dist/
pnpm lint        # ESLint
```

## Structure

```
index.html           aperçu compilé autonome (généré par pnpm build)
dist/index.html      même build, sortie de production
app.html             entrée Vite de l'application (source)
src/
  App.tsx            assemblage des sections et palette de commandes ⌘K
  index.css          jetons de design (thèmes sombre et clair), composants et animations
  assets/            icônes SVG, images (src/assets/images) et police
  components/        navigation, palette ⌘K, canvas moléculaire, tuiles stack, frise scroll-linked, archives…
  data/
    content.ts       source unique de vérité (profil, disponibilité, compétences, parcours, projets)
    github.generated.json  snapshot optionnel généré par pnpm sync:github
  lib/hooks.ts       thème (View Transitions), reveal, magnétique, spotlight/tilt 3D, text scramble, timeline scroll
  sections/          hero, compétences (tableau périodique), parcours, projets
scripts/
  finalize-build.mjs intègre CSS/JS/assets dans un seul fichier HTML
  sync-github.mjs    synchronise les dépôts publics GitHub au moment du build
```

## Tenir le portfolio à jour facilement

Tout se pilote depuis `src/data/content.ts` :

- **Disponibilité & e-mail** : modifier `PROFILE.availability` (`available` | `open` | `employed`) et renseigner `PROFILE.email` pour activer le bouton « Copier l'e-mail ».
- **Dates & compteurs automatiques** : l'année du portfolio, le copyright, l'ancienneté depuis `careerStartYear` (2022) et les compteurs de sections sont calculés automatiquement.
- **Ajouter un projet phare** : ajouter une entrée dans `FEATURED_PROJECTS` (avec support optionnel des détails techniques `highlights`) ou tagger un dépôt GitHub avec le topic `portfolio` puis lancer `pnpm sync:github`.
- **Compétences** : éditer `SKILL_ELEMENTS` et `STACK_REACTIONS` (les filtres et réactions en chaîne s'adaptent automatiquement).

Après une modification, relancer `pnpm build` pour mettre à jour `index.html` et `dist/index.html`.

## Choix techniques

- **Direction artistique Shōnen Manga / Anime** : thème sombre *Aura Ki* (obsidienne, or Ki, lavande Ultra-Violet) et thème clair *Manga Papier / Tankōbon* (papier ivoire, encrage franc, trames halftone, orange Kame).
- **Aucune librairie d'animation lourde** : CSS moderne, hooks React légers et `<canvas>` Ki & moléculaire mis en pause hors viewport, avec bouton interactif *« Charger le Ki »* et Scouter HUD.
- **Accessibilité** : respect strict de `prefers-reduced-motion`, navigation clavier complète (dont le Capsule Terminal `⌘K` / `Ctrl+K`), thèmes sombre et clair persistants.
- **Performance** : logo vectoriel (`logo1.svg`) et orbes techniques en SVG léger pour un build autonome compact (< 1 Mo).
