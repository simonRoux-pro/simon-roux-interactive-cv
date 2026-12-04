# Guide de déploiement

Ce guide vous explique comment mettre en ligne votre CV interactif sur différentes plateformes.

## Option 1 : Vercel (Recommandé - Gratuit et rapide)

### Méthode 1 : Via l'interface web

1. Allez sur [vercel.com](https://vercel.com) et créez un compte (ou connectez-vous avec GitHub)
2. Cliquez sur "Add New Project"
3. Importez votre repository GitHub
4. Vercel détectera automatiquement Vite et configurera le projet
5. Cliquez sur "Deploy"
6. Votre site sera en ligne en quelques secondes !

### Méthode 2 : Via la CLI

```bash
# Installer Vercel CLI
npm i -g vercel

# Dans le dossier du projet
vercel

# Suivez les instructions
# Pour la production
vercel --prod
```

## Option 2 : Netlify (Gratuit)

### Méthode 1 : Via l'interface web

1. Allez sur [netlify.com](https://netlify.com) et créez un compte
2. Cliquez sur "Add new site" > "Import an existing project"
3. Connectez votre repository GitHub
4. Configurez :
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Cliquez sur "Deploy site"

### Méthode 2 : Via la CLI

```bash
# Installer Netlify CLI
npm i -g netlify-cli

# Dans le dossier du projet
netlify login
netlify init
netlify deploy --prod
```

## Option 3 : GitHub Pages (Gratuit)

1. Installez `gh-pages` :
```bash
npm install --save-dev gh-pages
```

2. Ajoutez dans `package.json` :
```json
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}
```

3. Configurez la base dans `vite.config.ts` :
```typescript
export default defineConfig({
  base: '/nom-de-votre-repo/',
  // ... reste de la config
})
```

4. Déployez :
```bash
npm run deploy
```

5. Activez GitHub Pages dans les paramètres du repository :
   - Settings > Pages
   - Source: `gh-pages` branch
   - Votre site sera sur : `https://votre-username.github.io/nom-de-votre-repo/`

## Option 4 : Autres plateformes

### Cloudflare Pages
1. Connectez votre repo GitHub à Cloudflare Pages
2. Build command: `npm run build`
3. Output directory: `dist`

### Render
1. Créez un nouveau "Static Site" sur Render
2. Connectez votre repo GitHub
3. Build command: `npm run build`
4. Publish directory: `dist`

## Configuration du domaine personnalisé

### Vercel
1. Allez dans Project Settings > Domains
2. Ajoutez votre domaine
3. Suivez les instructions DNS

### Netlify
1. Allez dans Site settings > Domain management
2. Ajoutez votre domaine personnalisé
3. Configurez les enregistrements DNS selon les instructions

## Notes importantes

- Assurez-vous que votre build fonctionne localement : `npm run build`
- Vérifiez que le dossier `dist` est bien généré
- Pour les routes React Router, toutes les plateformes ci-dessus sont configurées pour rediriger vers `index.html`

## Support

En cas de problème, vérifiez :
- Les logs de build sur la plateforme choisie
- Que toutes les dépendances sont installées
- Que le build fonctionne en local
