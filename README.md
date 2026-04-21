# Arkeotopia App

Mini application Vue.js + Tailwind CSS pour visualiser des monuments et des points d'interet culturels sur une carte.

## Fonctionnalites

- Header avec navigation.
- Footer avec credits.
- Body en deux colonnes : inventaire des monuments et carte.
- Affichage des monuments en liste ou en grille.
- Points d'interet culturels verts et rouges generes aleatoirement au chargement.
- Boutons pour masquer ou afficher les PIC verts et rouges.
- Tooltip avec texte et image au clic sur un marqueur.

## Installation

```bash
npm install
```

## Developpement

```bash
npm run dev
```

## Build

```bash
npm run build
```

Le dossier `dist/` contient la version statique produite par Vite. Le build inline le JavaScript et le CSS dans `dist/index.html`, ce qui permet aussi d'ouvrir directement ce fichier dans un navigateur avec le dossier `dist/images` a cote.
