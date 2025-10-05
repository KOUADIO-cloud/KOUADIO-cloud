# Welcome to your Dyad app

## Déploiement

### Déploiement sur Vercel (Recommandé)

1. Poussez votre code sur GitHub
2. Allez sur [vercel.com](https://vercel.com)
3. Connectez-vous avec votre compte GitHub
4. Cliquez sur "New Project"
5. Sélectionnez votre dépôt GitHub
6. La configuration est automatique (Vite est détecté)
7. Cliquez sur "Deploy"

Votre application sera déployée et vous recevrez une URL comme : `https://votre-app.vercel.app`

### Déploiement sur Netlify

1. Poussez votre code sur GitHub
2. Allez sur [netlify.com](https://netlify.com)
3. Connectez-vous avec votre compte GitHub
4. Cliquez sur "New site from Git"
5. Sélectionnez votre dépôt
6. Configurations :
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Cliquez sur "Deploy site"

### Déploiement local

```bash
npm run build
npm run preview
```

## Scripts disponibles

- `npm run dev` - Démarre le serveur de développement
- `npm run build` - Build pour la production
- `npm run preview` - Preview du build de production
- `npm run lint` - Lint du code