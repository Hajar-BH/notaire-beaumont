/* Scripts principaux - Étude Beaumont & Associés */

(function () {
  'use strict';

  // Language switcher for French pages. English service and article detail
  // pages are grouped into translated reference pages with matching anchors.
  const scriptUrl = document.currentScript && document.currentScript.src;
  const navMenuForLanguage = document.getElementById('nav-menu');
  if (scriptUrl && navMenuForLanguage && !navMenuForLanguage.querySelector('.language-switch')) {
    const siteRoot = new URL('.', scriptUrl);
    const currentPath = window.location.pathname.slice(siteRoot.pathname.length) || 'index.html';
    const englishPages = {
      'index.html': 'index.html',
      'tarifs.html': 'tarifs.html',
      'mentions-legales.html': 'mentions-legales.html',
      'services/droit-immobilier.html': 'services/index.html#property',
      'services/droit-famille.html': 'services/index.html#family',
      'services/successions.html': 'services/index.html#inheritance',
      'services/donations-testament.html': 'services/index.html#gifts-wills',
      'services/droit-societes.html': 'services/index.html#business',
      'services/droit-international.html': 'services/index.html#international',
      'actualites/index.html': 'actualites/index.html',
      'actualites/anticiper-sa-succession.html': 'actualites/index.html#inheritance-planning',
      'actualites/pacs-ou-mariage.html': 'actualites/index.html#pacs-marriage',
      'actualites/loi-finances-2025-immobilier.html': 'actualites/index.html#property-tax'
    };
    const languageItem = document.createElement('li');
    languageItem.className = 'language-switch';
    languageItem.setAttribute('role', 'none');
    languageItem.setAttribute('aria-label', 'Langue du site');
    const frenchLink = document.createElement('a');
    frenchLink.href = new URL(currentPath, siteRoot).href;
    frenchLink.lang = 'fr';
    frenchLink.setAttribute('aria-current', 'page');
    frenchLink.textContent = 'FR';
    const englishLink = document.createElement('a');
    englishLink.href = new URL(`en/${englishPages[currentPath] || 'index.html'}`, siteRoot).href;
    englishLink.lang = 'en';
    englishLink.textContent = 'EN';
    languageItem.append(frenchLink, englishLink);
    navMenuForLanguage.appendChild(languageItem);
  }

  // Zoom léger sur le hero au chargement
  const heroBg = document.getElementById('hero-bg');
  if (heroBg) {
    window.addEventListener('load', () => heroBg.classList.add('loaded'));
  }

  // Navbar au scroll
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // Lien actif selon la section visible
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link:not(.btn)');

  function setActiveLink() {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      const top    = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      const id     = sec.getAttribute('id');
      if (scrollY >= top && scrollY < bottom) {
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

  // Menu mobile
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburger.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Apparition des blocs au scroll
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));

  // Bouton retour en haut
  const scrollTopBtn = document.getElementById('scrollTop');

  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Analytics déclenché uniquement après consentement
  const ANALYTICS_CONFIG = {
    ga4Id: '',
    matomoUrl: '',
    matomoSiteId: '1'
  };

  function initAnalyticsIfConsented() {
    if (localStorage.getItem('cookiesHandled') !== 'accepted') return;
    if (window.__analyticsLoaded) return;
    window.__analyticsLoaded = true;

    if (ANALYTICS_CONFIG.ga4Id) {
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_CONFIG.ga4Id}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', ANALYTICS_CONFIG.ga4Id, { anonymize_ip: true });
    }

    if (ANALYTICS_CONFIG.matomoUrl) {
      window._paq = window._paq || [];
      window._paq.push(['trackPageView']);
      window._paq.push(['enableLinkTracking']);
      const u = ANALYTICS_CONFIG.matomoUrl;
      window._paq.push(['setTrackerUrl', u + 'matomo.php']);
      window._paq.push(['setSiteId', ANALYTICS_CONFIG.matomoSiteId]);
      const g = document.createElement('script');
      g.async = true;
      g.src = u + 'matomo.js';
      document.head.appendChild(g);
    }
  }

  initAnalyticsIfConsented();

  // Bandeau cookies
  const cookieBanner = document.getElementById('cookie-banner');
  const cookieAccept = document.getElementById('cookie-accept');
  const cookieRefuse = document.getElementById('cookie-refuse');

  if (cookieBanner && !localStorage.getItem('cookiesHandled')) {
    setTimeout(() => cookieBanner.classList.add('show'), 1500);

    function dismissCookie(choice) {
      cookieBanner.classList.remove('show');
      localStorage.setItem('cookiesHandled', choice);
      if (choice === 'accepted') initAnalyticsIfConsented();
    }

    cookieAccept && cookieAccept.addEventListener('click', () => dismissCookie('accepted'));
    cookieRefuse && cookieRefuse.addEventListener('click', () => dismissCookie('refused'));
  }

  // Formulaire de contact
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  // Règles de validation par champ
  const validationRules = {
    prenom:  { required: true, label: 'le prénom' },
    nom:     { required: true, label: 'le nom' },
    email:   { required: true, label: "l'adresse email", isEmail: true },
    sujet:   { required: true, label: 'le domaine concerné' },
    rgpd:    { required: true, isCheckbox: true, label: 'votre consentement' },
  };

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const error = document.getElementById(`error-${fieldId}`);
    if (input) input.classList.add('invalid');
    if (error) error.textContent = message;
  }

  function clearError(fieldId) {
    const input = document.getElementById(fieldId);
    const error = document.getElementById(`error-${fieldId}`);
    if (input) input.classList.remove('invalid');
    if (error) error.textContent = '';
  }

  function validateField(fieldId) {
    const rule  = validationRules[fieldId];
    if (!rule) return true;

    const field = document.getElementById(fieldId);
    if (!field) return true;

    if (rule.isCheckbox) {
      if (!field.checked) {
        showError(fieldId, 'Veuillez accepter la politique de confidentialité pour envoyer votre demande.');
        return false;
      }
      clearError(fieldId);
      return true;
    }

    const value = field.value.trim();

    if (rule.required && !value) {
      showError(fieldId, `Veuillez renseigner ${rule.label}.`);
      return false;
    }

    if (rule.isEmail && value && !EMAIL_REGEX.test(value)) {
      showError(fieldId, 'Adresse email invalide (ex : prenom@domaine.fr).');
      return false;
    }

    clearError(fieldId);
    return true;
  }

  if (contactForm) {
    // Pré-remplissage depuis l'URL (?sujet=...&notaire=...)
    const params = new URLSearchParams(window.location.search);
    const paramSujet = params.get('sujet');
    const paramNotaire = params.get('notaire');
    const sujetField = document.getElementById('sujet');
    const notaireField = document.getElementById('notaire');

    if (paramSujet && sujetField && sujetField.querySelector(`option[value="${paramSujet}"]`)) {
      sujetField.value = paramSujet;
    }
    if (paramNotaire && notaireField && notaireField.querySelector(`option[value="${paramNotaire}"]`)) {
      notaireField.value = paramNotaire;
    }

    // Boutons "Prendre RDV avec Maître X" sur les cartes équipe
    document.querySelectorAll('.js-rdv-notaire').forEach(btn => {
      btn.addEventListener('click', () => {
        if (notaireField && btn.dataset.notaire) notaireField.value = btn.dataset.notaire;
        if (sujetField && btn.dataset.sujet) {
          sujetField.value = btn.dataset.sujet;
          clearError('sujet');
        }
        setTimeout(() => {
          const prenomEl = document.getElementById('prenom');
          if (prenomEl) prenomEl.focus();
        }, 650);
      });
    });

    // Validation en temps réel sur chaque champ
    Object.keys(validationRules).forEach(fieldId => {
      const field = document.getElementById(fieldId);
      if (!field) return;
      field.addEventListener('blur', () => validateField(fieldId));
      field.addEventListener('change', () => validateField(fieldId));
      field.addEventListener('input', () => {
        if (field.classList.contains('invalid')) validateField(fieldId);
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      // Valider tous les champs
      let isValid = true;
      Object.keys(validationRules).forEach(fieldId => {
        if (!validateField(fieldId)) isValid = false;
      });

      if (!isValid) {
        // Focus sur le premier champ en erreur
        const firstError = contactForm.querySelector('.invalid');
        if (firstError) firstError.focus();
        return;
      }

      // Traitement de l'envoi
      const submitBtn = document.getElementById('form-submit-btn');
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Envoi en cours…';

      const prenomVal = document.getElementById('prenom').value.trim();
      const sujetText = sujetField.options[sujetField.selectedIndex]?.text || '';
      const notaireText = notaireField ? notaireField.options[notaireField.selectedIndex]?.text : '';

      setTimeout(() => {
        // Masquer les champs et afficher la confirmation
        contactForm.querySelectorAll('.form-group, .form-row, .form-rgpd, .form-submit').forEach(el => {
          el.style.display = 'none';
        });
        contactForm.querySelector('.form-title').style.display = 'none';
        const successText = document.getElementById('form-success-text');
        if (successText) {
          successText.innerHTML = `Merci <strong>${prenomVal}</strong>, votre demande concernant <strong>${sujetText}</strong> (${notaireText}) a bien été enregistrée.<br>Nous vous recontacterons sous 24h ouvrées.`;
        }
        if (formSuccess) formSuccess.style.display = 'block';
      }, 1000);
    });

    const resetBtn = document.getElementById('form-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        contactForm.reset();
        Object.keys(validationRules).forEach(clearError);
        contactForm.querySelectorAll('.form-group, .form-row, .form-rgpd, .form-submit').forEach(el => {
          el.style.display = '';
        });
        contactForm.querySelector('.form-title').style.display = '';
        const submitBtn = document.getElementById('form-submit-btn');
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-regular fa-paper-plane"></i> Envoyer ma demande';
        if (formSuccess) formSuccess.style.display = 'none';
      });
    }
  }

  // Défilement fluide sur les ancres
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // Carte OpenStreetMap avec recherche d'adresse et recentrage
  const osmIframe = document.getElementById('osm-map-iframe');
  if (osmIframe) {
    const OFFICE_LAT = 45.7634;
    const OFFICE_LNG = 4.8342;
    const OFFICE_LABEL = 'Beaumont & Associes - 12 Rue du President Edouard Herriot, 69002 Lyon';
    const searchInput = document.getElementById('map-search-input');
    const searchBtn = document.getElementById('map-search-btn');
    const recenterBtn = document.getElementById('map-recenter-btn');
    const pinLabel = document.getElementById('map-pin-label');

    function setMapCoords(lat, lng, label) {
      const deltaLng = 0.0062;
      const deltaLat = 0.0040;
      const bbox = `${(lng - deltaLng).toFixed(4)}%2C${(lat - deltaLat).toFixed(4)}%2C${(lng + deltaLng).toFixed(4)}%2C${(lat + deltaLat).toFixed(4)}`;
      osmIframe.src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat.toFixed(4)}%2C${lng.toFixed(4)}`;
      if (pinLabel && label) pinLabel.textContent = label;
    }

    async function searchAddress() {
      const query = searchInput ? searchInput.value.trim() : '';
      if (!query || !searchBtn) return;
      searchBtn.disabled = true;
      searchBtn.textContent = 'Recherche...';
      try {
        const response = await fetch(`https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(query)}&limit=1`);
        const data = await response.json();
        const feature = data.features && data.features[0];
        if (feature) {
          const [lng, lat] = feature.geometry.coordinates;
          setMapCoords(lat, lng, feature.properties.label);
        } else {
          alert('Adresse introuvable. Essayez avec une ville ou un code postal.');
        }
      } catch (error) {
        alert("Impossible de contacter le service de recherche d'adresse.");
      } finally {
        searchBtn.disabled = false;
        searchBtn.textContent = 'Chercher';
      }
    }

    searchBtn && searchBtn.addEventListener('click', searchAddress);
    searchInput && searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        searchAddress();
      }
    });
    recenterBtn && recenterBtn.addEventListener('click', () => {
      setMapCoords(OFFICE_LAT, OFFICE_LNG, OFFICE_LABEL);
      if (searchInput) searchInput.value = '';
    });
  }

})();
