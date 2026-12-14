# RecipeI7

Application React construite avec Vite.

## Développement

Avec Node.js 24 :

```sh
npm ci
npm run dev
```

Ouvrir l'adresse affichée par Vite, sous `/RecipeI7/`.

## Publication sur GitHub Pages

1. Dans le dépôt GitHub, ouvrir **Settings → Pages** et sélectionner
   **GitHub Actions** comme source dans **Build and deployment**.
2. Committer les modifications et les pousser sur la branche `main`.
3. Attendre la réussite du workflow **Deploy to GitHub Pages** dans **Actions**.

Adresse du site après le premier déploiement :
https://ColasAdrienPro.github.io/RecipeI7/

Le workflow `.github/workflows/deploy.yml` installe les dépendances, construit
`dist` et publie le site à chaque push sur `main`. Il peut aussi être lancé
manuellement depuis l'onglet **Actions**.

La configuration Vite utilise `base: '/RecipeI7/'` pour les ressources.
Le `HashRouter` conserve les routes après `#`, par exemple
`/RecipeI7/#/planning`, afin de permettre le rechargement et l'accès direct
aux pages sur cet hébergement statique.

Pour vérifier le build localement :

```sh
npm run build
npm run preview
```

Ouvrir http://localhost:4173/RecipeI7/.

Référence : [déploiement Vite sur GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages).
