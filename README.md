# Beaumont & Associés - Site d'étude notariale

Site vitrine d'une étude notariale réalisé dans le cadre d'un test technique pour **THE CR.....WEB**.  
Développé par **Hajar Boumezgane**.

- **Site en ligne :** https://hajar-bh.github.io/notaire-beaumont/
- **Version anglaise :** https://hajar-bh.github.io/notaire-beaumont/en/

---

## Présentation du projet

Conception et intégration d'un site vitrine complet et bilingue (FR / EN) pour une étude notariale lyonnaise, **Beaumont & Associés**.  
L'objectif était de proposer une interface sobre et institutionnelle fidèle aux codes du notariat français, tout en intégrant des outils pratiques pour les visiteurs : simulateur de frais d'acquisition, recherche d'adresse sur carte et prise de rendez-vous pré-remplie.

---

## Stack technique

| Couche | Technologie |
|---|---|
| Structure | HTML5 sémantique, balises `hreflang` FR / EN |
| Style | CSS3 (variables CSS, Grid, Flexbox, responsive) |
| Interactivité | JavaScript ES6+ vanilla (`script.js`, `hero-carousel.js`) |
| Simulateur de frais | React 18 (`React.createElement` via CDN, sans build) |
| Carte & géocodage | OpenStreetMap + API Adresse (`api-adresse.data.gouv.fr`) |
| SEO & données structurées | Schema.org JSON-LD (`Notary`), `sitemap.xml`, `robots.txt` |
| Accessibilité | Skip-link, `:focus-visible`, ARIA, contrastes vérifiés |
| Hébergement | GitHub Pages |

---

## Arborescence du projet

```text
notaire-beaumont/
├── index.html                  # Accueil FR (présentation, compétences, équipe, tarifs, contact)
├── tarifs.html                 # Page dédiée Tarifs & simulateur
├── mentions-legales.html       # Mentions légales, RGPD & gestion des cookies
├── 404.html                    # Page d'erreur personnalisée
├── style.css                   # Charte graphique et styles globaux
├── script.js                   # Navigation, formulaire, cookies, carte OpenStreetMap
├── hero-carousel.js            # Carrousel photos du bandeau d'accueil
│
├── services/                   # 6 fiches de domaines d'expertise (FR)
│   ├── droit-immobilier.html
│   ├── droit-famille.html
│   ├── successions.html
│   ├── donations-testament.html
│   ├── droit-societes.html
│   └── droit-international.html
│
├── actualites/                 # Veille juridique & fiches pratiques (FR)
│   ├── index.html              # Liste filtrable par catégorie
│   ├── loi-finances-2025-immobilier.html
│   ├── anticiper-sa-succession.html
│   └── pacs-ou-mariage.html
│
├── en/                         # Version anglaise complète
│   ├── index.html
│   ├── tarifs.html
│   ├── mentions-legales.html
│   ├── 404.html
│   ├── services/index.html
│   └── actualites/index.html
│
├── wordpress-theme/
│   └── beaumont-notaires/      # Structure de thème WordPress sur mesure (portfolio)
│
├── design-tokens.json
├── sitemap.xml
└── robots.txt
```

---

## Fonctionnalités principales

### 1. Identité institutionnelle & navigation bilingue (FR / EN)
- Barre supérieure d'informations (adresse à Lyon 2e, horaires, téléphone, courriel).
- En-tête blanc fixe avec monogramme SVG `B&A` et sélecteur de langue **FR / EN** avec balises `hreflang`.
- Mise en page pleine largeur (`--page-gutter`) avec bandeau d'accès rapides.

### 2. Carrousel photo & fiches équipe interactives
- **Bandeau principal :** galerie de 3 photographies avec légende dynamique mise à jour en direct (`hero-carousel.js`).
- **Compétences :** 6 cartes avec mise en relief au survol (`:hover`) et lien vers chaque fiche détaillée.
- **Équipe :** 3 portraits avec affichage d'une présentation détaillée en superposition bleue translucide au survol (`:hover` et `:focus-within`), plus pré-remplissage du formulaire de rendez-vous selon le notaire choisi (`?sujet=...&notaire=...`).

### 3. Simulateur de frais notariaux (React 18) & modale d'estimation
- Intégré directement dans la section `#tarifs` de `index.html` (ainsi que sur `tarifs.html` et en version anglaise).
- Calcul en temps réel via `useState` et `useMemo` : droits et taxes (ancien vs neuf / VEFA), émoluments par tranches dégressives (+ TVA 20 %) et débours estimés.
- Bouton **Demander une estimation** ouvrant une modale claire qui reprend automatiquement les valeurs de la simulation.

### 4. Formulaire de contact & carte OpenStreetMap interactive
- Validation en temps réel des champs obligatoires et consentement RGPD.
- Carte **OpenStreetMap** avec barre de recherche d'adresse connectée à l'API officielle française `api-adresse.data.gouv.fr` et bouton **Recentrer** sur l'étude.

### 5. Accessibilité, RGPD & SEO
- Lien d'évitement (*skip-link*), navigation clavier complète, attributs `aria-live` sur les zones dynamiques.
- Bandeau de consentement aux cookies (`localStorage`) avec gestionnaire de préférences dans `mentions-legales.html`.
- Données structurées Schema.org (`Notary`) en JSON-LD, `sitemap.xml` et `robots.txt`.

---

## Design system (`style.css`)

```css
:root {
  --navy:       #1d2b3a;
  --navy-dark:  #141e29;
  --gold:       #c9a84c;
  --gold-dark:  #6d5734;
  --cream:      #f6f7f9;
  --border:     #e2e6ec;

  --ff-serif: 'Spectral', Georgia, serif;
  --ff-sans:  'Source Sans 3', system-ui, -apple-system, sans-serif;
}
```

---

## Auteure

**Hajar Boumezgane**  
Développeuse web | [GitHub @Hajar-BH](https://github.com/Hajar-BH)
