# Beaumont & Associés : site notarial

> Site vitrine d'une étude notariale fictive développé dans le cadre d'un test technique pour le poste de développeur web chez **THE CREATORWEB** (David Laverne).  
> Développé par **Hajar Boumezgane**.

🌐 **Démo live :** [https://hajar-bh.github.io/notaire-beaumont/](https://hajar-bh.github.io/notaire-beaumont/)

---

## Présentation du projet

J'ai conçu et développé de bout en bout un site vitrine professionnel pour une étude notariale fictive, **Beaumont & Associés**, basée à Lyon. L'objectif était de produire un site complet, accessible, optimisé SEO et déployable en statique, sans base de données ni back-end.

Le projet couvre : architecture multi-pages, design system cohérent, composants JavaScript interactifs, simulateur de frais notariaux en React, optimisation SEO/accessibilité, et intégration d'une carte OpenStreetMap.

---

## Stack technique

| Couche | Technologie |
|---|---|
| Structure | HTML5 sémantique |
| Style | CSS3 (custom properties, Grid, Flexbox, animations) |
| Interactivité | JavaScript ES6+ (vanilla, sans framework) |
| Simulateur de frais | React 18 (via CDN, Babel standalone) |
| Carte | OpenStreetMap + iframe |
| Hébergement | GitHub Pages |
| Versioning | Git |
| SEO structuré | Schema.org JSON-LD |
| Accessibilité | RGAA : skip-link, focus-visible, contrastes WCAG AA |

---

## Architecture des fichiers

```
notaire-beaumont/
│
├── index.html                  # Page d'accueil complète
├── tarifs.html                 # Simulateur de frais (React)
├── mentions-legales.html       # Mentions légales & cookies
├── 404.html                    # Page d'erreur personnalisée
│
├── style.css                   # Design system global
├── script.js                   # JavaScript principal
│
├── services/
│   ├── droit-immobilier.html
│   ├── droit-famille.html
│   ├── successions.html
│   ├── donations-testament.html
│   ├── droit-societes.html
│   └── droit-international.html
│
├── actualites/
│   ├── index.html              # Blog filtrable par catégorie
│   ├── loi-finances.html
│   ├── anticiper-succession.html
│   └── pacs-ou-mariage.html
│
├── wordpress-theme/
│   └── beaumont-notaires/      # Thème WordPress (portfolio)
│       ├── style.css
│       ├── functions.php
│       ├── header.php
│       ├── footer.php
│       ├── front-page.php
│       ├── single-service.php
│       ├── page-tarifs.php
│       └── 404.php
│
├── design-tokens.json          # Tokens Figma (Tokens Studio)
├── sitemap.xml
├── robots.txt
└── .gitignore
```

---

## Pages développées

### `index.html`  : Page d'accueil

La page principale est organisée en sections distinctes :

- **Navigation**  : barre fixe avec logo, menu hamburger mobile, lien "Prendre RDV" en CTA doré
- **Hero**  : fond navy en dégradé CSS (sans image pour de meilleures performances), titre principal + accroche, deux boutons d'action
- **Présentation :** histoire du cabinet, chiffres clés animés au scroll (39 ans, 3 notaires, 1200+ dossiers, 98% satisfaction)
- **Services :** grille de 6 cartes de domaines d'expertise, chacune linkée vers sa page dédiée
- **Équipe**  : 3 notaires avec photo Unsplash, spécialité, et bouton de prise de RDV avec pré-remplissage du formulaire via paramètre URL (`?notaire=X`)
- **Valeurs :** section éditoriale sur le positionnement du cabinet
- **Actualités**  : 3 articles récents en cards, avec lien vers le blog
- **Contact**  : formulaire avec sélecteur de notaire, type de demande, case RGPD obligatoire
- **Carte**  : iframe OpenStreetMap pointant sur Lyon 2e
- **Footer**  : liens légaux, réseaux, coordonnées, copyright

### `tarifs.html`  : Simulateur de frais notariaux

J'ai intégré un composant **React 18** chargé via CDN (sans Node.js ni webpack) pour proposer un simulateur interactif de frais notariaux :

```html
<script src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
```

Le composant `SimulatorApp` utilise :
- `useState` pour gérer les champs du formulaire et l'état de la modal
- `useMemo` pour recalculer les frais à chaque changement de valeur
- `useEffect` pour le focus trap dans la modal et la gestion clavier (Escape)

La modal affiche un récapitulatif complet avec case RGPD et état de succès après envoi.

### `services/`  : 6 pages de domaines

Chaque page service est structurée avec :
- Un header hero propre à la spécialité
- Le détail des prestations associées
- Un encart CTA qui pré-remplit le formulaire de contact via paramètre URL :
  ```
  index.html?sujet=immobilier&notaire=beaumont
  ```
- La navigation et le footer communs

### `actualites/`  : Blog filtrable

La page `actualites/index.html` embarque un système de filtre par catégorie entièrement en JavaScript vanilla :

```javascript
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const category = btn.dataset.filter;
    document.querySelectorAll('.article-card').forEach(card => {
      card.style.display =
        category === 'all' || card.dataset.category === category
          ? 'block' : 'none';
    });
  });
});
```

### `mentions-legales.html`

Page complète comprenant :
- Identification SELARL (SIREN, CRPCEN, Chambre des Notaires du Rhône, CSN)
- Éditeur et hébergeur
- Politique de confidentialité RGPD
- Gestionnaire de préférences cookies (accepter/refuser les traceurs analytiques)

---

## Design system

Toutes les couleurs, typographies et espacements sont définis en **CSS custom properties** au niveau `:root` :

```css
:root {
  --navy:    #1a2744;   /* couleur principale */
  --gold:    #c9a84c;   /* accent doré */
  --cream:   #faf8f3;   /* fond clair */
  --white:   #ffffff;
  --gray-light: #f5f5f5;

  --font-serif: 'Playfair Display', Georgia, serif;
  --font-sans:  'Inter', system-ui, sans-serif;

  --transition: 0.3s ease;
  --shadow-md: 0 4px 20px rgba(0,0,0,0.1);
  --radius-lg: 12px;
}
```

Ces tokens sont également exportés en `design-tokens.json` au format **Figma Tokens Studio** pour une éventuelle intégration dans un workflow design-dev.

---

## JavaScript : Fonctionnalités

Le fichier `script.js` gère l'ensemble de l'interactivité sans dépendance externe :

### Navigation
```javascript
// Navbar qui change de style au scroll
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Menu hamburger mobile
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded',
    navMenu.classList.contains('open'));
});
```

### Animations au scroll (Intersection Observer)
```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
```

### Compteurs animés
```javascript
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString('fr-FR');
  }, 16);
}
```

### Pré-remplissage du formulaire de contact
```javascript
const params = new URLSearchParams(window.location.search);
if (params.get('sujet'))   document.getElementById('sujet').value   = params.get('sujet');
if (params.get('notaire')) document.getElementById('notaire').value = params.get('notaire');
```

### Gestion des cookies RGPD
```javascript
// Le bandeau s'affiche uniquement si aucun choix n'est enregistré
if (!localStorage.getItem('cookie-consent')) {
  cookieBanner.style.display = 'flex';
}

btnAccept.addEventListener('click', () => {
  localStorage.setItem('cookie-consent', 'accepted');
  cookieBanner.style.display = 'none';
  loadAnalytics(); // charge GA4/Matomo après consentement
});
```

---

## SEO & Accessibilité

### Schema.org JSON-LD
```json
{
  "@context": "https://schema.org",
  "@type": "Notary",
  "name": "Beaumont & Associés",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12 Rue du Président Édouard Herriot",
    "addressLocality": "Lyon",
    "postalCode": "69002",
    "addressCountry": "FR"
  },
  "telephone": "+33 4 72 00 00 00",
  "url": "https://hajar-bh.github.io/notaire-beaumont/"
}
```

### Accessibilité RGAA
- Skip-link en début de page pour les lecteurs d'écran
- Toutes les images ont un attribut `alt` descriptif
- Focus visible via `:focus-visible` (pas de `outline: none` global)
- Contraste couleurs vérifié WCAG AA (navy #1a2744 sur blanc)
- Rôles ARIA sur le menu hamburger (`aria-expanded`, `aria-controls`)
- Formulaire avec `<label>` associés et messages d'erreur accessibles

### Fichiers SEO
- `sitemap.xml`  : liste toutes les pages avec `<lastmod>` et `<priority>`
- `robots.txt` : autorise tous les crawlers et pointe vers le sitemap

---

## Thème WordPress (bonus)

J'ai également développé un thème WordPress complet dans `wordpress-theme/beaumont-notaires/`, non déployé mais inclus pour démontrer la maîtrise des deux environnements :

- `functions.php` : enregistrement du thème, CPTs `service` et `notaire`, enqueueing des assets, JSON-LD dynamique
- `front-page.php`  : template homepage avec WP_Query pour les services et notaires
- `single-service.php`  : template article de service
- `page-tarifs.php`  : template page tarifs avec React embarqué
- `header.php` / `footer.php`  : composants réutilisables

---

## Déploiement

Le site est hébergé sur **GitHub Pages** (branche `main`, dossier racine). Aucune compilation n'est nécessaire. Tous les fichiers sont en HTML/CSS/JS natif.

---

## Auteure

**Hajar Boumezgane**  
Développeuse web | [GitHub @Hajar-BH](https://github.com/Hajar-BH)

*Projet réalisé dans le cadre d'un test technique pour THE CREATORWEB - novembre 2026*
