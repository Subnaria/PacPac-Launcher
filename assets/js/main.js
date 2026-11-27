(function () {
  'use strict';

  var REPO = 'Subnaria/PacPac-Launcher';
  // Liste des releases (triées de la plus récente à la plus ancienne) : on retient
  // la plus récente qui contient l'installateur, même si la toute dernière n'en a pas encore.
  var API_URL = 'https://api.github.com/repos/' + REPO + '/releases?per_page=20';
  var ASSET_NAME = 'PacPac-Setup-x64.msi';
  var LANG_KEY = 'pacpac-lang';
  var CACHE_KEY = 'pacpac-release-v4';
  var CACHE_MS = 24 * 60 * 60 * 1000;   // dernier résultat connu, affiché en attendant la vérification
  var REFRESH_MS = 5 * 60 * 1000;       // revérification tant que la page reste ouverte
  var MIN_GAP_MS = 60 * 1000;           // délai minimal entre deux vérifications au retour sur l'onglet
  var TIMEOUT_MS = 8000;

  var T = {
    fr: {
      docTitle: 'PacPac Launcher — Télécharger pour Windows',
      docDesc: 'PacPac Launcher : launcher Windows indépendant pour PacPac Build. Profils de réglages, manettes, préparation des shaders, historique des sessions.',
      skip: 'Aller au contenu',
      navLabel: 'Navigation principale',
      navFeatures: 'Fonctions', navInstall: 'Installation', navSpecs: 'Configuration',
      eyebrow: 'Launcher Windows pour PacPac Build',
      lead: 'Installez, réglez et lancez PacPac Build depuis une seule application : profils de réglages, manettes, shaders préparés et suivi de vos sessions.',
      shotAlt: "Capture d'écran de l'accueil de PacPac Launcher",
      dlLoading: 'Recherche de la dernière version…',
      dlButton: 'Télécharger pour Windows',
      dlVersion: 'Version',
      dlPublished: 'publiée le',
      dlHint: 'Télécharge l’installateur du launcher (PacPac-Setup-x64.msi) · Windows 10/11 64 bits.',
      dlNotes: 'Notes de version',
      dlSoon: 'Première version bientôt disponible',
      dlOffline: 'Le téléchargement est momentanément indisponible.',
      dlOfflineBtn: 'Réessayer',
      featuresTitle: 'Ce que fait le launcher',
      f1t: 'Profils de réglages',
      f1d: 'Choisissez un profil prêt à l’emploi, comme Series S à 540p interne, ou adaptez-le à votre machine.',
      f2t: 'Toutes les manettes',
      f2d: 'Xbox, PlayStation, Switch Pro et manettes génériques, en USB ou Bluetooth : elles sont détectées automatiquement.',
      padsTitle: 'Branchez, c’est reconnu',
      padsLead: 'L’onglet Manettes affiche chaque manette connectée, ses sticks, ses gâchettes et ses boutons en direct, avec un test de vibration.',
      padsGeneric: 'Manettes génériques USB et Bluetooth',
      padsAlt: 'Onglet Manettes de PacPac Launcher avec une DualSense et une manette Switch Pro connectées',
      f3t: 'Shaders préparés au premier lancement',
      f3d: 'Le launcher prépare les shaders une fois, au premier lancement, pour limiter les saccades ensuite.',
      f4t: 'Sessions et temps de jeu',
      f4d: 'Retrouvez l’historique de vos sessions et votre temps de jeu total.',
      installTitle: 'Première installation',
      s1t: 'Téléchargez et ouvrez le MSI',
      s1d: 'Le bouton de téléchargement fournit PacPac-Setup-x64.msi, l’installateur du launcher. Ouvrez-le et suivez l’assistant Windows.',
      s2t: 'Lisez l’accueil et choisissez votre langue',
      s2d: 'Au premier démarrage, le launcher présente ses fonctions et vous laisse choisir entre le français et l’anglais.',
      s3t: 'Suivez l’onglet Installation',
      s3d: 'L’onglet Installation vous guide étape par étape jusqu’au premier lancement.',
      videoNote: 'Un tutoriel vidéo est intégré au launcher, avec lecture en plein écran et réglage du volume.',
      specsTitle: 'Votre PC convient-il ?',
      specsLead: 'Configuration conseillée pour le profil Series S à 540p interne.',
      osT: 'Système', osD: 'Windows 10 ou 11, 64 bits',
      cpuT: 'Processeur', or: 'ou',
      ramT: 'Mémoire', ramD: '32 Go de RAM DDR4 ou DDR5',
      gpuT: 'Carte graphique', gpuD: '8 Go de mémoire vidéo, Direct3D 12 niveau 12_0',
      diskT: 'Stockage', diskD: 'SSD avec 250 Go libres',
      testedT: 'Carte testée',
      specsNote: 'Ces recommandations matérielles sont des estimations. Les performances dépendent de votre machine et de vos réglages ; aucun nombre d’images par seconde n’est garanti.',
      footerNote: 'PacPac Launcher est un projet indépendant, sans affiliation avec Rockstar Games.',
      switchTo: 'English', switchLang: 'en',
      units: ['o', 'Ko', 'Mo', 'Go']
    },
    en: {
      docTitle: 'PacPac Launcher — Download for Windows',
      docDesc: 'PacPac Launcher: an independent Windows launcher for PacPac Build. Settings profiles, controllers, shader preparation, session history.',
      skip: 'Skip to content',
      navLabel: 'Main navigation',
      navFeatures: 'Features', navInstall: 'Setup', navSpecs: 'Requirements',
      eyebrow: 'Windows launcher for PacPac Build',
      lead: 'Install, tune and launch PacPac Build from a single app: settings profiles, controllers, prepared shaders and session tracking.',
      shotAlt: 'Screenshot of the PacPac Launcher home screen',
      dlLoading: 'Looking for the latest version…',
      dlButton: 'Download for Windows',
      dlVersion: 'Version',
      dlPublished: 'released',
      dlHint: 'Downloads the launcher installer (PacPac-Setup-x64.msi) · Windows 10/11 64-bit.',
      dlNotes: 'Release notes',
      dlSoon: 'First release coming soon',
      dlOffline: 'The download is temporarily unavailable.',
      dlOfflineBtn: 'Try again',
      featuresTitle: 'What the launcher does',
      f1t: 'Settings profiles',
      f1d: 'Pick a ready-made profile, such as Series S at 540p internal, or tailor it to your machine.',
      f2t: 'Every controller',
      f2d: 'Xbox, PlayStation, Switch Pro and generic controllers, over USB or Bluetooth, are detected automatically.',
      padsTitle: 'Plug it in, it just works',
      padsLead: 'The Controllers tab shows every connected controller with live sticks, triggers and buttons, plus a vibration test.',
      padsGeneric: 'Generic USB and Bluetooth controllers',
      padsAlt: 'PacPac Launcher Controllers tab with a DualSense and a Switch Pro controller connected',
      f3t: 'Shaders prepared on first launch',
      f3d: 'The launcher prepares shaders once, on first launch, to reduce stutter afterwards.',
      f4t: 'Sessions and playtime',
      f4d: 'Browse your session history and total playtime.',
      installTitle: 'First-time setup',
      s1t: 'Download and open the MSI',
      s1d: 'The download button gives you PacPac-Setup-x64.msi, the launcher installer. Open it and follow the Windows wizard.',
      s2t: 'Read the welcome screen and pick a language',
      s2d: 'On first start, the launcher introduces its features and lets you choose French or English.',
      s3t: 'Follow the Installation tab',
      s3d: 'The Installation tab walks you through each step up to the first launch.',
      videoNote: 'A video tutorial is built into the launcher, with full-screen playback and volume control.',
      specsTitle: 'Will your PC run it?',
      specsLead: 'Recommended setup for the Series S profile at 540p internal.',
      osT: 'System', osD: 'Windows 10 or 11, 64-bit',
      cpuT: 'Processor', or: 'or',
      ramT: 'Memory', ramD: '32 GB of DDR4 or DDR5 RAM',
      gpuT: 'Graphics card', gpuD: '8 GB of video memory, Direct3D 12 feature level 12_0',
      diskT: 'Storage', diskD: 'SSD with 250 GB free',
      testedT: 'Tested card',
      specsNote: 'These hardware recommendations are estimates. Performance depends on your machine and settings; no frame rate is guaranteed.',
      footerNote: 'PacPac Launcher is an independent project, not affiliated with Rockstar Games.',
      switchTo: 'Français', switchLang: 'fr',
      units: ['B', 'KB', 'MB', 'GB']
    }
  };

  var DOWNLOAD_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>';

  var lang = 'fr';
  var release = { state: 'loading' };

  /* ---------- Langue ---------- */

  function readStoredLang() {
    try { return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'fr'; } catch (e) { return 'fr'; }
  }

  function applyLang(next, persist) {
    lang = next;
    var t = T[lang];
    document.documentElement.lang = lang;
    document.title = t.docTitle;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t.docDesc);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key] != null) el.textContent = t[key];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.setAttribute('alt', t[el.getAttribute('data-i18n-alt')]);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t[el.getAttribute('data-i18n-aria')]);
    });

    var btn = document.getElementById('lang-toggle');
    if (btn) {
      btn.textContent = t.switchTo;
      btn.setAttribute('lang', t.switchLang);
    }
    if (persist) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* stockage indisponible : choix non mémorisé */ }
    }
    renderDownload();
  }

  /* ---------- Formatage ---------- */

  function formatSize(bytes) {
    var units = T[lang].units;
    var i = 0, n = bytes;
    while (n >= 1024 && i < units.length - 1) { n /= 1024; i++; }
    var nf = new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { maximumFractionDigits: i >= 2 ? 1 : 0 });
    return nf.format(n) + ' ' + units[i];
  }

  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function safeGithubUrl(url) {
    // N'accepte que des liens https vers github.com (pages de release, téléchargements d'assets).
    try {
      var u = new URL(url);
      return u.protocol === 'https:' && (u.hostname === 'github.com' || u.hostname.endsWith('.github.com')) ? u.href : null;
    } catch (e) { return null; }
  }

  /* ---------- Bloc de téléchargement ---------- */

  function renderDownload() {
    var box = document.getElementById('download');
    if (!box) return;
    var t = T[lang];
    var html;

    if (release.state === 'available') {
      var version = release.tag.replace(/^v/i, '');
      html =
        '<a class="btn btn-primary" href="' + esc(release.url) + '" download>' + DOWNLOAD_ICON + '<span>' + esc(t.dlButton) + '</span></a>' +
        '<p class="dl-meta"><strong>' + esc(t.dlVersion) + ' ' + esc(version) + '</strong> · ' + esc(formatSize(release.size)) +
        (release.date ? ' · ' + esc(t.dlPublished) + ' ' + esc(formatDate(release.date)) : '') + '</p>' +
        '<p class="dl-hint">' + esc(t.dlHint) + '</p>' +
        (release.notes ? '<details class="dl-notes"><summary>' + esc(t.dlNotes) + '</summary><div class="dl-notes-body">' + esc(release.notes) + '</div></details>' : '');
    } else if (release.state === 'none') {
      html = '<p class="dl-soon">' + esc(t.dlSoon) + '</p>';
    } else if (release.state === 'offline') {
      html =
        '<p class="dl-status">' + esc(t.dlOffline) + '</p>' +
        '<p style="margin:12px 0 0"><button type="button" class="btn btn-secondary" id="dl-retry">' + esc(t.dlOfflineBtn) + '</button></p>';
    } else {
      html = '<p class="dl-status">' + esc(t.dlLoading) + '</p>';
    }

    box.innerHTML = html;
    var retry = document.getElementById('dl-retry');
    if (retry) retry.addEventListener('click', function () {
      setRelease({ state: 'loading' });
      loadRelease();
    });
    box.setAttribute('aria-busy', release.state === 'loading' ? 'true' : 'false');
  }

  function parseRelease(data) {
    if (!data || data.draft || data.prerelease || !Array.isArray(data.assets)) return { state: 'none' };
    var asset = null;
    for (var i = 0; i < data.assets.length; i++) {
      if (data.assets[i] && data.assets[i].name === ASSET_NAME) { asset = data.assets[i]; break; }
    }
    var url = asset && safeGithubUrl(asset.browser_download_url);
    if (!asset || !url || !(asset.size > 0) || !data.tag_name) return { state: 'none' };
    return {
      state: 'available',
      tag: data.tag_name,
      url: url,
      size: asset.size,
      date: data.published_at || asset.updated_at || null,
      notes: typeof data.body === 'string' ? data.body.replace(/\r/g, '').trim().slice(0, 4000) : ''
    };
  }

  function pickRelease(list) {
    if (!Array.isArray(list)) return parseRelease(list);
    for (var i = 0; i < list.length; i++) {
      var r = parseRelease(list[i]);
      if (r.state === 'available') return r;
    }
    return { state: 'none' };
  }

  function readCache() {
    try {
      var c = JSON.parse(sessionStorage.getItem(CACHE_KEY));
      if (c && Date.now() - c.at < CACHE_MS && c.release && c.release.state !== 'offline') return c.release;
    } catch (e) { /* ignore */ }
    return null;
  }

  function writeCache(r) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), release: r })); } catch (e) { /* ignore */ }
  }

  function simulatedState() {
    // Simulation des états pour les tests, active uniquement en local :
    // ?simulate=available | none | offline
    var h = location.hostname;
    if (h !== 'localhost' && h !== '127.0.0.1' && h !== '[::1]') return null;
    var s = new URLSearchParams(location.search).get('simulate');
    if (s === 'none' || s === 'offline') return { state: s };
    if (s === 'available') {
      return parseRelease({
        tag_name: 'v0.0.0-test', body: 'Notes de test\n- ligne 1\n- ligne 2', published_at: '2026-01-15T12:00:00Z',
        assets: [{ name: ASSET_NAME, size: 52428800, browser_download_url: 'https://github.com/' + REPO + '/releases/download/v0.0.0-test/' + ASSET_NAME }]
      });
    }
    return null;
  }

  // Met à jour l'affichage seulement si la release a changé
  // (évite de refermer les notes de version ouvertes à chaque vérification).
  function setRelease(r) {
    if (JSON.stringify(r) === JSON.stringify(release)) return;
    release = r;
    renderDownload();
  }

  var fetching = false;
  var lastFetch = 0;

  function loadRelease() {
    var sim = simulatedState();
    if (sim) { setRelease(sim); return; }

    // Affiche tout de suite le dernier résultat connu, puis vérifie quand même GitHub.
    var cached = readCache();
    if (cached && release.state === 'loading') setRelease(cached);

    if (fetching) return;
    fetching = true;
    lastFetch = Date.now();

    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, TIMEOUT_MS);

    fetch(API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store',                                       // ignore le cache HTTP du navigateur
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (res) {
        if (res.status === 404) return { state: 'none' };      // aucune release publiée
        if (!res.ok) throw new Error('HTTP ' + res.status);    // limite d'API, panne…
        return res.json().then(pickRelease);
      })
      .then(function (r) { writeCache(r); setRelease(r); })
      .catch(function () {
        // En cas d'échec, on garde la release déjà affichée plutôt que d'afficher une erreur.
        if (release.state === 'loading') setRelease({ state: 'offline' });
      })
      .then(function () { clearTimeout(timer); fetching = false; });
  }

  // Revérifie régulièrement tant que la page est ouverte, et au retour sur l'onglet.
  function watchRelease() {
    setInterval(function () {
      if (!document.hidden) loadRelease();
    }, REFRESH_MS);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden && Date.now() - lastFetch > MIN_GAP_MS) loadRelease();
    });
  }

  /* ---------- Capture : repli si l'image manque ---------- */

  function watchCapture() {
    var img = document.getElementById('hero-capture');
    if (!img) return;
    var frame = img.closest('.shot-frame');
    function missing() { frame.classList.add('is-missing'); }
    if (img.complete && img.naturalWidth === 0) missing();
    img.addEventListener('error', missing);
    img.addEventListener('load', function () { frame.classList.remove('is-missing'); });
  }

  /* ---------- Démarrage ---------- */

  document.getElementById('lang-toggle').addEventListener('click', function () {
    applyLang(lang === 'fr' ? 'en' : 'fr', true);
  });

  watchCapture();
  applyLang(readStoredLang(), false);
  loadRelease();
  watchRelease();
})();
