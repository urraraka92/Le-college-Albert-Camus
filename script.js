/* Collège Albert Camus – script.js
   Compatible avec index.html + style.css fournis. */
(function () {
  'use strict';

  var root = document.documentElement;
  var nav = document.getElementById('nav');
  var main = document.querySelector('main');
  var TITLE = 'Collège Albert Camus – Bois-Colombes';

  /* ---------- Thème clair / sombre ---------- */
  try {
    var saved = localStorage.getItem('theme');
    if (saved) root.setAttribute('data-theme', saved);
  } catch (e) {}

  var themeBtn = document.getElementById('theme');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = root.getAttribute('data-theme');
      var dark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
      var next = dark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------- Menu mobile ---------- */
  var burger = document.getElementById('burger');
  if (burger && nav) {
    burger.addEventListener('click', function () { nav.classList.toggle('open'); });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') nav.classList.remove('open');
    });
  }

  /* ---------- Apparition au défilement, lien actif, compteur ---------- */
  var links = nav ? [].slice.call(nav.querySelectorAll('a')) : [];

  function count(el) {
    if (el.dataset.done) return;
    el.dataset.done = '1';
    var to = +el.dataset.n, start = null;
    function step(ts) {
      start = start || ts;
      var p = Math.min((ts - start) / 1200, 1);
      el.textContent = (el.dataset.p || '') + Math.round(to * p) + (el.dataset.s || '');
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function reveal(el) {
    el.classList.add('in');
    var sec = el.parentNode;
    if (sec && sec.id) {
      links.forEach(function (a) {
        a.classList.toggle('on', a.getAttribute('href') === '#' + sec.id);
      });
    }
    [].forEach.call(el.querySelectorAll('[data-n]'), count);
  }

  var fades = [].slice.call(document.querySelectorAll('.fade'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) reveal(en.target); });
    }, { threshold: 0.15 });
    fades.forEach(function (el) { io.observe(el); });
  } else {
    fades.forEach(reveal);
  }

  /* ---------- Pages de détail (Vie scolaire) ---------- */
  var PAGES = {
    clubs: ['Clubs du midi',
      'Des activités proposées aux élèves sur la pause méridienne, pour favoriser l’accès à la culture et le vivre ensemble.',
      [['Ce qui existe', 'Le Club de Musique du collège fait partie des clubs du midi.'],
       ['Ce que le projet prévoit', 'Développer les clubs culturels sur le temps du midi, créer une troupe de théâtre, une webradio, entretenir le jardin pédagogique.'],
       ['Autour de la pause méridienne', 'Cercle de parole, « temps calmes » en permanence et foyer des élèves.']],
      'La liste et les horaires des clubs de l’année sont à demander au collège.'],
    phare: ['Prévention du harcèlement – pHARe',
      'Le collège est labellisé pHARe depuis 2021. Le harcèlement, notamment sur les réseaux sociaux, est l’axe principal de ses actions.',
      [['Les acteurs', 'Une cellule pHARe, des ambassadeurs harcèlement, un médiateur éducatif et le CESCE.'],
       ['Les actions', 'Séance de prévention pour tous les élèves, semaine de mobilisation, journée nationale Non au harcèlement, concours Non au harcèlement, soirées « Café des Parents ».'],
       ['Les règles', 'Un acte de harcèlement entraîne une procédure disciplinaire. Filmer ou diffuser des scènes avec un téléphone peut constituer un délit.'],
       ['Comment réagir', 'En parler à un adulte du collège : professeur, vie scolaire, CPE ou direction.']]],
    mediateur: ['Le médiateur éducatif',
      'Il accompagne les élèves dans la gestion des conflits et des émotions.',
      [['Ses missions', 'Séances d’éducation à l’empathie, interventions en classe sur la gestion des conflits, médiations entre élèves.'],
       ['En lien avec', 'La cellule pHARe et les ambassadeurs harcèlement.']]],
    events: ['Événements et temps forts',
      'Au fil de l’année, des événements rythment la vie du collège.',
      [['Déjà organisés', 'Camus Show, Camus en fête, forum des métiers du 13 mars 2025, collecte solidaire du CVC, action pour la journée contre l’homophobie.'],
       ['Prévus au projet', 'Cérémonie des récompenses, bal des troisièmes, journée Portes Ouvertes.'],
       ['Semaines thématiques', 'Presse, Langues, Mathématiques.'],
       ['Culture', 'Collège au Cinéma, Pass Culture, sorties, Quart d’Heure Lecture.']]],
    as: ['Association sportive',
      'Affiliée à l’Union Nationale du Sport Scolaire (UNSS), elle est animée par un bureau.',
      [['Pour qui', 'Tous les élèves volontaires et régulièrement inscrits.'],
       ['Au programme', 'Perfectionnement, entraînement, matchs et rencontres.'],
       ['En EPS', 'Tenue de sport adaptée obligatoire, piercings interdits, piscine avec maillot de bain et bonnet, certificat médical en cas d’inaptitude.']]],
    cdi: ['CDI – Centre de Documentation et d’Information',
      'Un lieu de lecture, de travail et de recherche documentaire.',
      [['Ce qu’on y trouve', 'Romans, BD, magazines, documents et recherches sur BCDI et Internet.'],
       ['Règles', 'Attitude studieuse et silencieuse, Internet réservé à l’usage scolaire. Les documents perdus ou abîmés sont remplacés par la famille.'],
       ['Accueil', 'Par le professeur-documentaliste, aux horaires affichés à l’entrée.']]],
    pronote: ['Pronote',
      'Le suivi de la scolarité en ligne pour les familles et les élèves.',
      [['Ce qu’on y consulte', 'Cahier de texte, notes, suivi de l’assiduité et de la scolarité.'],
       ['Bulletins', 'Bilan semestriel ou trimestriel avec appréciations et décisions du conseil de classe.'],
       ['Bon à savoir', 'Les remarques positives sont encouragées ; les punitions y sont aussi inscrites.']]],
    dp: ['Demi-pension',
      'Le restaurant scolaire est fermé le mercredi.',
      [['Inscription', 'Pour l’année, auprès du Conseil Départemental. Modifications acceptées seulement en fin de trimestre.'],
       ['Absence au repas', 'Demande exceptionnelle au plus tard la veille avant minuit, auprès de la vie scolaire.'],
       ['Aide', 'Possible en cas de difficultés financières.']]]
  };

  var BY_TITLE = {
    'Clubs du midi': 'clubs',
    'Prévention du harcèlement': 'phare',
    'Médiateur éducatif': 'mediateur',
    'Événements': 'events',
    'Association sportive': 'as',
    'CDI': 'cdi',
    'Pronote': 'pronote',
    'Demi-pension': 'dp'
  };

  [].forEach.call(document.querySelectorAll('#vie .card'), function (card) {
    var h = card.querySelector('h3');
    var id = h && BY_TITLE[h.textContent.trim()];
    if (!id) return;
    card.classList.add('link');
    card.tabIndex = 0;
    card.setAttribute('role', 'link');
    card.insertAdjacentHTML('beforeend', '<span class="more">En savoir plus →</span>');
    card.addEventListener('click', function () { location.hash = id; });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); location.hash = id; }
    });
  });

  /* Conteneur de la page de détail (créé ici : absent du HTML) */
  var det = document.getElementById('detail');
  if (!det) {
    det = document.createElement('div');
    det.id = 'detail';
    det.hidden = true;
    det.innerHTML = '<div class="wrap"></div>';
    var footer = document.querySelector('footer');
    document.body.insertBefore(det, footer);
  }
  var box = det.firstElementChild;

  /* ---------- Routage par #ancre ---------- */
  function route() {
    var h = decodeURIComponent(location.hash.slice(1));
    var p = Object.prototype.hasOwnProperty.call(PAGES, h) ? PAGES[h] : null;

    if (p) {
      var html = '<a class="back" href="#vie">← Retour à la vie scolaire</a>' +
                 '<h1>' + p[0] + '</h1><p class="lead">' + p[1] + '</p>';
      p[2].forEach(function (x) { html += '<h3>' + x[0] + '</h3><p>' + x[1] + '</p>'; });
      if (p[3]) html += '<p class="src">' + p[3] + '</p>';
      box.innerHTML = html;
      main.hidden = true;
      det.hidden = false;
      document.title = p[0] + ' – Collège Albert Camus';
      window.scrollTo(0, 0);
      return;
    }

    var wasDetail = !det.hidden;
    main.hidden = false;
    det.hidden = true;
    document.title = TITLE;
    if (wasDetail) {
      var target = h ? document.getElementById(h) : null;
      setTimeout(function () {
        if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
      }, 30);
    }
  }

  /* ---------- Effets : barre de progression, bandeau, lumière des cartes ---------- */
  var bar = document.createElement('div');
  bar.id = 'progress';
  document.body.appendChild(bar);
  function progress() {
    var h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%';
  }
  addEventListener('scroll', progress, { passive: true });
  progress();

  var hero = document.querySelector('.hero');
  if (hero) {
    var words = ['Réussite', 'Respect', 'Culture', 'Citoyenneté', 'Excellence', 'Inclusion', 'Vivre ensemble', 'Orientation', 'pHARe'];
    var one = words.map(function (w) { return '<span>' + w + '</span><span>✦</span>'; }).join('');
    var mq = document.createElement('div');
    mq.className = 'marquee';
    mq.setAttribute('aria-hidden', 'true');
    mq.innerHTML = '<div class="track">' + one + one + '</div>';
    hero.insertAdjacentElement('afterend', mq);
  }

  [].forEach.call(document.querySelectorAll('.card.link'), function (c) {
    c.addEventListener('mousemove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- v4 : retour en haut, inclinaison des cartes, parallaxe, icône du thème, copie du courriel ---------- */
  var topBtn = document.createElement('button');
  topBtn.id = 'topbtn';
  topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'Retour en haut');
  topBtn.textContent = '↑';
  topBtn.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(topBtn);
  addEventListener('scroll', function () { topBtn.classList.toggle('show', scrollY > 700); }, { passive: true });

  [].forEach.call(document.querySelectorAll('.card.link'), function (c) {
    c.addEventListener('mousemove', function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg');
      c.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 8 + 'deg');
    });
    c.addEventListener('mouseleave', function () {
      c.style.removeProperty('--rx');
      c.style.removeProperty('--ry');
    });
  });

  if (hero) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hero.style.setProperty('--px', ((e.clientX - r.left) / r.width - .5) * 2);
      hero.style.setProperty('--py', ((e.clientY - r.top) / r.height - .5) * 2);
    });
  }

  function themeIcon() {
    if (!themeBtn) return;
    var cur = root.getAttribute('data-theme');
    var dark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme:dark)').matches;
    themeBtn.textContent = dark ? '☀' : '☾';
  }
  themeIcon();
  new MutationObserver(themeIcon).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  var mail = document.querySelector('#contact a[href^="mailto:"]');
  if (mail) {
    var cb = document.createElement('button');
    cb.type = 'button';
    cb.className = 'copy';
    cb.textContent = 'Copier';
    cb.addEventListener('click', function () {
      if (!navigator.clipboard || !navigator.clipboard.writeText) return;
      navigator.clipboard.writeText(mail.textContent.trim()).then(function () {
        cb.textContent = 'Copié ✓';
        setTimeout(function () { cb.textContent = 'Copier'; }, 1800);
      }, function () {});
    });
    mail.insertAdjacentElement('afterend', cb);
  }

  window.addEventListener('hashchange', route);
  route();
})();
