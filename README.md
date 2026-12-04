# CV en ligne de Simon Roux

Site portfolio : https://simon-roux-interactive-cv.vercel.app/

## Stack

React, Vite, TypeScript, Tailwind CSS, shadcn/ui. Formulaire de contact via une fonction Vercel (`api/contact.ts`, service Resend, voir `CONTACT_SETUP.md`).

## Lancer en local

```sh
npm install
npm run dev
```

## Déploiement

Le projet Vercel est relié à ce dépôt : chaque push sur `main` est déployé automatiquement.

## Où modifier le contenu

- Parcours et formation : `src/components/About.tsx`
- Compétences : `src/components/Skills.tsx`
- Projets : `src/components/Projects.tsx`
- Titre et description de la page : `index.html`
