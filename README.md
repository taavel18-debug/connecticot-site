# Connecticot – Site vitrine

Site vitrine professionnel pour le projet **Connecticot** (poulailler connecté).

## Structure

```
connecticot/
├── index.html              → Accueil
├── a-propos.html           → À propos
├── fonctionnalites.html    → Fonctionnalités
├── comment-ca-marche.html  → Comment ça marche
├── contact.html            → Contact
├── css/style.css           → Styles
├── js/main.js              → Script (menu mobile + formulaire)
├── images/                 → Placez ici votre logo et vos images
└── README.md
```

## Couleurs

- Vert principal : `#2D6A4F`
- Vert foncé : `#1B4332`
- Beige / crème : `#F8F4E8` / `#FAF7F0`

## Comment remplacer le logo

1. Placez votre fichier logo dans le dossier `images/` (ex. : `logo.png`).
2. Dans chaque fichier HTML, remplacez le bloc :

```html
<div class="logo-placeholder">C</div>
```

par :

```html
<img src="images/logo.png" alt="Connecticot">
```

## Hébergement

### Option 1 – GitHub Pages (recommandé)

1. Créez un dépôt GitHub.
2. Uploadez tous les fichiers du dossier `connecticot`.
3. Allez dans **Settings → Pages**.
4. Choisissez la branche `main` (ou `master`) et le dossier `/ (root)`.
5. Votre site sera disponible à l’adresse :  
   `https://votre-pseudo.github.io/nom-du-repo/`

### Option 2 – Netlify / Vercel

- Glissez-déposez le dossier sur [netlify.com](https://www.netlify.com) ou [vercel.com](https://vercel.com).
- Site en ligne en quelques secondes.

### Option 3 – Google Sites

Google Sites n’accepte pas directement du HTML/CSS personnalisé.  
Vous pouvez cependant :
- Utiliser le design et les textes de ce site comme base pour recréer les pages dans Google Sites.
- Ou héberger ce site ailleurs (GitHub Pages / Netlify) et y faire pointer un domaine.

## Formulaire de contact

Le formulaire actuel affiche une alerte de démonstration.  
Pour le rendre fonctionnel, vous pouvez le connecter gratuitement à :
- [Formspree](https://formspree.io)
- [Netlify Forms](https://www.netlify.com/products/forms/)
- Ou un backend de votre choix.

## Personnalisation

Vous pouvez modifier librement les textes, ajouter vos photos dans `images/`, et ajuster les couleurs dans `css/style.css` (variables en haut du fichier).

---

Créé pour le projet Connecticot.