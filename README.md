# Simon Roux - CV Interactif

Portfolio professionnel interactif de Simon Roux, développeur Full Stack.

## Technologies utilisées

Ce projet est construit avec :

- **Vite** - Build tool rapide et moderne
- **TypeScript** - Typage statique pour JavaScript
- **React** - Bibliothèque UI
- **shadcn-ui** - Composants UI modernes
- **Tailwind CSS** - Framework CSS utilitaire
- **React Router** - Routage côté client
- **Framer Motion** - Animations fluides

## Installation et développement local

### Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn

### Installation

```sh
# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

Le site sera accessible sur `http://localhost:8080`

### Scripts disponibles

- `npm run dev` - Démarrer le serveur de développement
- `npm run build` - Construire l'application pour la production
- `npm run preview` - Prévisualiser le build de production
- `npm run lint` - Lancer le linter ESLint

## Déploiement

### Vercel (Recommandé)

1. Installez Vercel CLI : `npm i -g vercel`
2. Connectez votre projet GitHub à Vercel
3. Vercel détectera automatiquement Vite et configurera le déploiement

Ou utilisez le bouton "Deploy" sur [vercel.com](https://vercel.com)

### Netlify

1. Installez Netlify CLI : `npm i -g netlify-cli`
2. Connectez votre projet GitHub à Netlify
3. Configurez les paramètres de build :
   - Build command: `npm run build`
   - Publish directory: `dist`

### GitHub Pages

1. Installez `gh-pages` : `npm install --save-dev gh-pages`
2. Ajoutez dans `package.json` :
   ```json
   "scripts": {
     "deploy": "npm run build && gh-pages -d dist"
   }
   ```
3. Exécutez : `npm run deploy`

## Structure du projet

```
src/
├── components/     # Composants React réutilisables
├── pages/          # Pages de l'application
├── hooks/          # Hooks React personnalisés
├── lib/            # Utilitaires et helpers
└── main.tsx        # Point d'entrée de l'application
```

## Licence

Ce projet est privé et personnel.
