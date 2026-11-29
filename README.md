# Étude Notariale Beaumont & Associés

Site vitrine institutionnel et thème WordPress sur mesure pour une étude notariale lyonnaise.

## Stack & Compétences mises en œuvre

- **Front-end statique (déployé sur GitHub Pages) :** HTML5 sémantique, CSS3 (Grid, Flexbox, variables CSS), JavaScript ES6+.
- **React 18 :** Composant interactif `SimulatorApp` pour le simulateur de frais de notaire (`tarifs.html`) avec calcul en temps réel par tranches réglementaires et modale d'estimation pré-remplie.
- **WordPress & PHP 8+ (`wordpress-theme/beaumont-notaires/`) :**
  - En-tête de thème officiel (`style.css`), configuration & enqueue (`functions.php`).
  - Custom Post Types `service` et `notaire` avec support Gutenberg (`show_in_rest => true`).
  - Gabarits PHP modulaires : `header.php`, `footer.php`, `front-page.php`, `single-service.php`, `page-tarifs.php`, `404.php`.
- **Accessibilité (RGAA / WCAG) :** Lien d'évitement (*Aller au contenu principal*), gestion du `:focus-visible`, attributs ARIA (`aria-expanded`, `aria-live`, `role="alert"`), modale accessible au clavier (`Échap`).
- **SEO & Analytics :** Balises Open Graph, `sitemap.xml`, `robots.txt`, données structurées **Schema.org JSON-LD (`Notary`)**, et intégration **GA4 / Matomo** conditionnée au consentement RGPD (`localStorage`).
- **Design System & Figma :** Variables centralisées dans `style.css` et exportées au format W3C / Tokens Studio dans `design-tokens.json`.

## Arborescence

```text
├── index.html                   # Page d'accueil complète + carte OpenStreetMap + RDV intelligent
├── tarifs.html                  # Tarifs, simulateur React 18 & modale d'estimation
├── mentions-legales.html        # Mentions réglementaires notariales + gestionnaire cookies RGPD
├── 404.html                     # Page d'erreur personnalisée
├── style.css                    # Design system & responsive
├── script.js                    # Interactions, validation, pré-remplissage RDV, analytics RGPD
├── design-tokens.json           # Tokens exportables vers Figma (Tokens Studio)
├── sitemap.xml & robots.txt     # Indexation SEO
├── services/                    # 6 pages dédiées aux domaines d'expertise
├── actualites/                  # Index filtrable par catégorie + 3 articles détaillés
└── wordpress-theme/
    └── beaumont-notaires/       # Thème WordPress PHP sur mesure
```
