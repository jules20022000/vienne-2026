# Déployer Vienne 2026 sur iPhone (en 30 secondes)

Pour installer l'app sur l'écran d'accueil de votre iPhone et activer le mode **hors-ligne (Service Worker)**, elle doit être servie en **HTTPS**.

## Option 1 — Netlify Drop (la plus rapide, 30 s)

1. Ouvrez [https://app.netlify.com/drop](https://app.netlify.com/drop) depuis votre Mac.
2. Glissez-déposez le dossier `vienne-2026` dans la fenêtre.
3. Netlify vous donne immédiatement une URL `https://...netlify.app`.

## Option 2 — GitHub Pages

1. Créez un dépôt GitHub (public ou privé) et poussez le contenu du dossier `vienne-2026`.
2. Allez dans **Settings → Pages → Deploy from a branch** (`main` / `/ (root)`).
3. Ouvrez l'URL `https://<utilisateur>.github.io/<repo>/`.

## Ajouter sur l'écran d'accueil iPhone (Jules & Théo)

1. Ouvrez l'URL HTTPS dans **Safari** sur iPhone (important : utiliser Safari, pas Chrome).
2. Attendez 2 secondes que la page finisse de charger (le cache hors-ligne se remplit automatiquement).
3. Touchez le bouton **Partager** (`↑` en bas de Safari).
4. Faites défiler et touchez **Sur l'écran d'accueil**.
5. Touchez **Ajouter** : l'icône *Vienne 2026* apparaît sur votre écran d'accueil et fonctionne même sans réseau dans le métro ou en avion.
