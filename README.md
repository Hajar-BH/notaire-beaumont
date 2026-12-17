# Beaumont & Associés - Site d'étude notariale

Site vitrine réalisé pour une étude notariale lyonnaise dans le cadre d'un test technique pour **THE CR.....WEB** (Hajar Boumezgane).

- Version française : https://hajar-bh.github.io/notaire-beaumont/
- Version anglaise : https://hajar-bh.github.io/notaire-beaumont/en/

## À propos du projet

L'idée était de concevoir un site sobre et lisible, proche des codes d'une vraie étude notariale française, sans dépendre d'un back-end pour rester facilement déployable sur GitHub Pages.

Le site est disponible en français et en anglais (`en/`) et regroupe :
- une page d'accueil avec galerie photo, domaines de compétence, équipe, tarifs et contact
- des fiches détaillées par domaine (`services/`) et une rubrique actualités filtrable (`actualites/`)
- un simulateur de frais d'achat immobilier (ancien / neuf VEFA) avec demande d'estimation
- une carte OpenStreetMap avec recherche d'adresse via l'API Adresse (`api-adresse.data.gouv.fr`)
- une page mentions légales et gestion des préférences cookies

Un début d'intégration en thème WordPress se trouve également dans `wordpress-theme/beaumont-notaires/` (non déployé sur GitHub Pages).

## Choix techniques

- **HTML / CSS / JS vanilla** pour garder un chargement rapide et un code facile à maintenir.
- **Variables CSS** dans `style.css` (`Spectral` et `Source Sans 3`, palette bleu ardoise / doré / fond clair) pour garder la même charte sur toutes les pages.
- **React 18 via CDN** sur la partie simulateur (`React.createElement`), sans étape de compilation.
- **SEO et accessibilité** : données structurées Schema.org (`Notary`), `sitemap.xml`, `robots.txt`, `hreflang` FR/EN, lien d'évitement et navigation au clavier.

## Auteure

Hajar Boumezgane - [GitHub](https://github.com/Hajar-BH)
