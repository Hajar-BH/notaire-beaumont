# Beaumont & Associés - Site Notarial

> Site vitrine d'une étude notariale développé dans le cadre d'un test technique pour le poste de développeur web chez **THE CR.....WEB**.  
> Développé par **Hajar Boumezgane**.

🌐 **Démo live :** [https://hajar-bh.github.io/notaire-beaumont/](https://hajar-bh.github.io/notaire-beaumont/)

---

## Présentation du projet

J'ai conçu et développé de bout en bout un site vitrine professionnel et bilingue (FR / EN) pour l'étude notariale **Beaumont & Associés**, basée à Lyon. L'objectif était de produire un site complet, accessible, optimisé SEO et déployable en statique, sans base de données ni back-end.

Le projet couvre : architecture multi-pages, design system cohérent, composants JavaScript interactifs, simulateur de frais notariaux en React, optimisation SEO/accessibilité, et intégration d'une carte OpenStreetMap avec recherche d'adresse.

---

## Stack technique

| Couche | Technologie |
|---|---|
| Structure | HTML5 sémantique, balises `hreflang` FR / EN |
| Style | CSS3 (custom properties, Grid, Flexbox, responsive) |
| Interactivité | JavaScript ES6+ (vanilla, sans framework) |
| Simulateur de frais | React 18 (via CDN, `React.createElement`) |
| Carte | OpenStreetMap + API Adresse (`api-adresse.data.gouv.fr`) |
| Hébergement | GitHub Pages |
| Versioning | Git |
| SEO structuré | Schema.org JSON-LD (`Notary`), `sitemap.xml`, `robots.txt` |
| Accessibilité | Skip-link, `:focus-visible`, ARIA, contrastes WCAG AA |

---

## Architecture des fichiers

```text
notaire-beaumont/
│
├── index.html                  # Page d'accueil complète (FR)
├── tarifs.html                 # Page Tarifs & simulateur (React)
├── mentions-legales.html       # Mentions légales & cookies
├── 404.html                    # Page d'erreur personnalisée
│
├── style.css                   # Design system global
├── script.js                   # JavaScript principal
├── hero-carousel.js            # Carrousel photos du bandeau d'accueil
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
│   ├── loi-finances-2025-immobilier.html
│   ├── anticiper-succession.html
│   └── pacs-ou-mariage.html
│
├── en/                         # Version anglaise (FR / EN)
│   ├── index.html
│   ├── tarifs.html
│   ├── mentions-legales.html
│   ├── 404.html
│   ├── services/index.html
│   └── actualites/index.html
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

### `index.html` - Page d'accueil

La page principale est organisée en sections distinctes :

- **Barre d'information & navigation** : coordonnées en en-tête, barre blanche fixe avec monogramme SVG `B&A`, menu hamburger mobile et sélecteur de langue FR / EN
- **Hero** : bandeau institutionnel pleine largeur avec carrousel de 3 photos et accès rapides
- **Présentation** : histoire du cabinet, repères clés et engagements de l'étude
- **Compétences** : grille de 6 domaines d'expertise avec mise en relief au survol et lien vers chaque fiche dédiée
- **Équipe** : 3 notaires avec photo, présentation détaillée en superposition au survol, et prise de RDV avec pré-remplissage du formulaire (`?notaire=X`)
- **Engagements** : méthode de travail de l'étude
- **Actualités** : 3 articles récents avec lien vers la rubrique complète
- **Tarifs & simulateur** : répartition des frais notariaux, simulateur interactif React 18 et modale de demande d'estimation
- **Contact & carte** : formulaire avec validation temps réel et case RGPD, carte OpenStreetMap avec recherche d'adresse et bouton recentrer
- **Footer** : liens légaux, réseaux, coordonnées, copyright

### `tarifs.html` & `#tarifs` - Simulateur de frais notariaux

Intégration d'un composant **React 18** chargé via CDN (sans build) pour proposer un simulateur interactif de frais d'acquisition :

- `useState` pour gérer le prix du bien et le type d'acquisition (ancien ou neuf / VEFA)
- `useMemo` pour recalculer les droits et taxes, émoluments par tranches dégressives (+ TVA 20 %) et débours en temps réel
- `useEffect` pour synchroniser les valeurs avec la modale de demande d'estimation (récapitulatif + validation + confirmation)

### `services/` - 6 pages de domaines

Chaque page service est structurée avec :
- Un en-tête dédié à la spécialité
- Le détail des prestations associées
- Un encart CTA qui pré-remplit le formulaire de contact via paramètre URL (`index.html?sujet=immobilier#contact`)
- La navigation et le footer communs

### `actualites/` - Blog filtrable

La page `actualites/index.html` embarque un filtre par catégorie en JavaScript vanilla :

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
- Gestionnaire de préférences cookies (accepter / refuser / réinitialiser)

---

## Design system

Toutes les couleurs, typographies et espacements sont définis en **CSS custom properties** au niveau `:root` :

```css
:root {
  --navy:       #1d2b3a;
  --navy-dark:  #141e29;
  --gold:       #c9a84c;
  --gold-dark:  #6d5734;
  --cream:      #f6f7f9;
  --white:      #ffffff;
  --border:     #e2e6ec;

  --ff-serif: 'Spectral', Georgia, serif;
  --ff-sans:  'Source Sans 3', system-ui, -apple-system, sans-serif;

  --transition: 0.2s ease;
  --shadow-md: 0 4px 16px rgba(20,30,41,0.08);
  --radius-md: 3px;
}
```

Ces tokens sont également exportés en `design-tokens.json` au format **Figma Tokens Studio**.

---

## JavaScript - Fonctionnalités

Le fichier `script.js` gère l'ensemble de l'interactivité sans dépendance externe :
- **Navigation & menu mobile** : classe `.scrolled` au scroll, lien actif selon la section visible, menu hamburger accessible (`aria-expanded`)
- **Pré-remplissage du formulaire** : lecture des paramètres `URLSearchParams` (`?sujet=...&notaire=...`) et validation en temps réel
- **Gestion des cookies RGPD** : mémorisation du consentement dans `localStorage` avant chargement des statistiques
- **Carte OpenStreetMap** : recherche d'adresse asynchrone (`fetch`) via `api-adresse.data.gouv.fr` et bouton de recentrage sur l'étude

---

## SEO & Accessibilité

- **Schema.org JSON-LD (`Notary`)** dans le `<head>` de `index.html`
- **Accessibilité** : skip-link en début de page, attributs `alt` descriptifs, `:focus-visible`, rôles ARIA, contrastes vérifiés WCAG AA
- **Fichiers SEO** : `sitemap.xml`, `robots.txt` et balises `hreflang` FR / EN

---

## Thème WordPress (bonus)

Un thème WordPress sur mesure est inclus dans `wordpress-theme/beaumont-notaires/` (non déployé sur GitHub Pages) :
- `functions.php` : enregistrement du thème, CPTs `service` et `notaire`, chargement des assets, JSON-LD
- `front-page.php`, `single-service.php`, `page-tarifs.php`, `header.php`, `footer.php`

---

## Déploiement

Le site est hébergé sur **GitHub Pages** (branche `main`, dossier racine), sans étape de compilation :

```bash
git add .
git commit -m "Site etude notariale Beaumont & Associes"
git push -u origin main
```

---

## Auteure

**Hajar Boumezgane**  
Développeuse web | [GitHub @Hajar-BH](https://github.com/Hajar-BH)
