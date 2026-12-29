(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var body = document.body;

  /* ------------------------------------------------------------------ */
  /* Translations                                                        */
  /* ------------------------------------------------------------------ */
  var translations = {
    en: {
      'meta.title': 'Dos Hermanos Mexican | Authentic Mexican Restaurant in Nazareth, PA',
      'meta.description': 'Dos Hermanos Mexican serves authentic Mexican food in Nazareth, Pennsylvania. Open daily from 10:00 am to 10:00 pm.',
      'a11y.skip': 'Skip to content',
      'topbar.hours': 'Open daily \u00b7 10:00 am \u2013 10:00 pm',
      'nav.label': 'Main navigation',
      'nav.story': 'Our Story',
      'nav.menu': 'Menu',
      'nav.gallery': 'Gallery',
      'nav.visit': 'Visit',
      'nav.order': 'Order Online',
      'nav.toggle': 'Open menu',
      'nav.close': 'Close menu',
      'cta.order': 'Order Online',
      'lang.label': 'Language',
      'hero.eyebrow': 'Nazareth, Pennsylvania',
      'hero.title': 'Dos Hermanos',
      'hero.subtitle': 'Mexican',
      'hero.lead': 'Authentic Mexican flavors and warm hospitality in the heart of Nazareth.',
      'hero.ctaOrder': 'Order Online',
      'hero.ctaMenu': 'View Menu',
      'hero.scroll': 'Scroll to content',
      'info.address.label': 'Address',
      'info.hours.label': 'Hours',
      'info.hours.value': '10:00 am \u2013 10:00 pm, daily',
      'info.phone.label': 'Phone',
      'story.eyebrow': 'Our Story',
      'story.title': 'A taste of Mexico in the heart of Nazareth',
      'story.body': 'Welcome to Dos Hermanos Mexican, where authentic Mexican flavors and warm hospitality come together in the heart of Nazareth. We take pride in preparing every dish with fresh ingredients, traditional recipes, and bold seasonings that celebrate the rich heritage of Mexican cuisine. Whether you\u2019re joining us for flavorful tacos, hearty burritos, sizzling fajitas, or refreshing house specialties, our goal is to make every meal memorable. At Dos Hermanos Mexican, we\u2019re dedicated to serving delicious food in a welcoming atmosphere where family and friends can gather and enjoy great dining together.',
      'story.cta': 'Explore the menu',
      'menu.eyebrow': 'Tacos \u00b7 Burritos \u00b7 Fajitas',
      'menu.title': 'Our Menu',
      'menu.tabsLabel': 'Menu categories',
      'menu.tab.tacos': 'Tacos',
      'menu.tab.burritos': 'Burritos',
      'menu.tab.fajitas': 'Fajitas',
      'menu.tab.specialties': 'House Specialties',
      'menu.item.name': 'Dish name',
      'menu.item.desc': 'Add the ingredients and preparation details for this dish.',
      'menu.item.price': '00.00',
      'order.eyebrow': 'Pickup & Delivery',
      'order.title': 'Order Online',
      'order.text': 'Order online for pickup or delivery. Open daily from 10:00 am to 10:00 pm.',
      'order.pickup': 'Order Pickup',
      'order.delivery': 'Order Delivery',
      'order.call': 'Prefer to call?',
      'gallery.eyebrow': 'Gallery',
      'gallery.title': 'Inside Dos Hermanos',
      'gallery.photo': 'View photo',
      'visit.eyebrow': 'Visit Us',
      'visit.title': 'Find us in Nazareth',
      'visit.address.label': 'Address',
      'visit.directions': 'Get directions',
      'visit.hours.label': 'Hours',
      'visit.time': '10:00 am \u2013 10:00 pm',
      'visit.phone.label': 'Phone',
      'day.mon': 'Monday',
      'day.tue': 'Tuesday',
      'day.wed': 'Wednesday',
      'day.thu': 'Thursday',
      'day.fri': 'Friday',
      'day.sat': 'Saturday',
      'day.sun': 'Sunday',
      'footer.tagline': 'Authentic Mexican flavors and warm hospitality in the heart of Nazareth.',
      'footer.navLabel': 'Footer navigation',
      'footer.explore': 'Explore',
      'footer.visit': 'Visit',
      'footer.follow': 'Follow',
      'footer.facebook': 'Facebook',
      'footer.instagram': 'Instagram',
      'footer.rights': 'All rights reserved.',
      'lb.label': 'Photo viewer',
      'lb.close': 'Close',
      'lb.prev': 'Previous photo',
      'lb.next': 'Next photo'
    },
    es: {
      'meta.title': 'Dos Hermanos Mexican | Restaurante mexicano aut\u00e9ntico en Nazareth, PA',
      'meta.description': 'Dos Hermanos Mexican sirve comida mexicana aut\u00e9ntica en Nazareth, Pensilvania. Abierto todos los d\u00edas de 10:00 am a 10:00 pm.',
      'a11y.skip': 'Saltar al contenido',
      'topbar.hours': 'Abierto todos los d\u00edas \u00b7 10:00 am \u2013 10:00 pm',
      'nav.label': 'Navegaci\u00f3n principal',
      'nav.story': 'Nuestra historia',
      'nav.menu': 'Men\u00fa',
      'nav.gallery': 'Galer\u00eda',
      'nav.visit': 'Vis\u00edtanos',
      'nav.order': 'Ordenar en l\u00ednea',
      'nav.toggle': 'Abrir men\u00fa',
      'nav.close': 'Cerrar men\u00fa',
      'cta.order': 'Ordenar en l\u00ednea',
      'lang.label': 'Idioma',
      'hero.eyebrow': 'Nazareth, Pensilvania',
      'hero.title': 'Dos Hermanos',
      'hero.subtitle': 'Mexican',
      'hero.lead': 'Aut\u00e9nticos sabores mexicanos y una hospitalidad c\u00e1lida en el coraz\u00f3n de Nazareth.',
      'hero.ctaOrder': 'Ordenar en l\u00ednea',
      'hero.ctaMenu': 'Ver men\u00fa',
      'hero.scroll': 'Desplazarse al contenido',
      'info.address.label': 'Direcci\u00f3n',
      'info.hours.label': 'Horario',
      'info.hours.value': '10:00 am \u2013 10:00 pm, todos los d\u00edas',
      'info.phone.label': 'Tel\u00e9fono',
      'story.eyebrow': 'Nuestra historia',
      'story.title': 'Un pedazo de M\u00e9xico en el coraz\u00f3n de Nazareth',
      'story.body': 'Bienvenidos a Dos Hermanos Mexican, donde los aut\u00e9nticos sabores mexicanos y la calidez de nuestra hospitalidad se unen en el coraz\u00f3n de Nazareth. Nos enorgullece preparar cada platillo con ingredientes frescos, recetas tradicionales y condimentos intensos que celebran la rica herencia de la cocina mexicana. Ya sea que nos visites por unos tacos llenos de sabor, unos burritos contundentes, unas fajitas chispeantes o nuestras refrescantes especialidades de la casa, nuestro objetivo es hacer que cada comida sea memorable. En Dos Hermanos Mexican nos dedicamos a servir comida deliciosa en un ambiente acogedor donde familiares y amigos pueden reunirse y disfrutar de una gran experiencia gastron\u00f3mica.',
      'story.cta': 'Explorar el men\u00fa',
      'menu.eyebrow': 'Tacos \u00b7 Burritos \u00b7 Fajitas',
      'menu.title': 'Nuestro men\u00fa',
      'menu.tabsLabel': 'Categor\u00edas del men\u00fa',
      'menu.tab.tacos': 'Tacos',
      'menu.tab.burritos': 'Burritos',
      'menu.tab.fajitas': 'Fajitas',
      'menu.tab.specialties': 'Especialidades de la casa',
      'menu.item.name': 'Nombre del platillo',
      'menu.item.desc': 'Agrega los ingredientes y la preparaci\u00f3n de este platillo.',
      'menu.item.price': '00.00',
      'order.eyebrow': 'Para recoger y a domicilio',
      'order.title': 'Ordena en l\u00ednea',
      'order.text': 'Ordena en l\u00ednea para recoger o a domicilio. Abierto todos los d\u00edas de 10:00 am a 10:00 pm.',
      'order.pickup': 'Ordenar para recoger',
      'order.delivery': 'Ordenar a domicilio',
      'order.call': '\u00bfPrefieres llamar?',
      'gallery.eyebrow': 'Galer\u00eda',
      'gallery.title': 'Dentro de Dos Hermanos',
      'gallery.photo': 'Ver foto',
      'visit.eyebrow': 'Vis\u00edtanos',
      'visit.title': 'Encu\u00e9ntranos en Nazareth',
      'visit.address.label': 'Direcci\u00f3n',
      'visit.directions': 'C\u00f3mo llegar',
      'visit.hours.label': 'Horario',
      'visit.time': '10:00 am \u2013 10:00 pm',
      'visit.phone.label': 'Tel\u00e9fono',
      'day.mon': 'Lunes',
      'day.tue': 'Martes',
      'day.wed': 'Mi\u00e9rcoles',
      'day.thu': 'Jueves',
      'day.fri': 'Viernes',
      'day.sat': 'S\u00e1bado',
      'day.sun': 'Domingo',
      'footer.tagline': 'Aut\u00e9nticos sabores mexicanos y una hospitalidad c\u00e1lida en el coraz\u00f3n de Nazareth.',
      'footer.navLabel': 'Navegaci\u00f3n del pie de p\u00e1gina',
      'footer.explore': 'Explora',
      'footer.visit': 'Vis\u00edtanos',
      'footer.follow': 'S\u00edguenos',
      'footer.facebook': 'Facebook',
      'footer.instagram': 'Instagram',
      'footer.rights': 'Todos los derechos reservados.',
      'lb.label': 'Visor de fotos',
      'lb.close': 'Cerrar',
      'lb.prev': 'Foto anterior',
      'lb.next': 'Foto siguiente'
    }
  };

  var LANG_KEY = 'doshermanos-lang';
  var langButtons = Array.prototype.slice.call(document.querySelectorAll('[data-lang]'));
  var navToggle = document.querySelector('.nav-toggle');

  function currentDict() {
    return translations[document.documentElement.lang] || translations.en;
  }

  function applyLanguage(lang) {
    var dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = dict[el.dataset.i18n];
      if (value !== undefined) el.textContent = value;
    });

    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.dataset.i18nAttr.split(';').forEach(function (pair) {
        var parts = pair.split(':');
        var attr = (parts[0] || '').trim();
        var key = (parts[1] || '').trim();
        if (attr && key && dict[key] !== undefined) el.setAttribute(attr, dict[key]);
      });
    });

    langButtons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
    });

    syncMenuLabel();

    try { localStorage.setItem(LANG_KEY, lang); } catch (err) { /* storage unavailable */ }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { applyLanguage(btn.dataset.lang); });
  });

  /* ------------------------------------------------------------------ */
  /* Mobile navigation                                                   */
  /* ------------------------------------------------------------------ */
  function isMenuOpen() {
    return body.classList.contains('menu-open');
  }

  function syncMenuLabel() {
    if (!navToggle) return;
    var dict = currentDict();
    navToggle.setAttribute('aria-label', isMenuOpen() ? dict['nav.close'] : dict['nav.toggle']);
  }

  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    body.classList.toggle('no-scroll', open);
    if (navToggle) navToggle.setAttribute('aria-expanded', String(open));
    syncMenuLabel();
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () { setMenu(!isMenuOpen()); });
  }

  document.querySelectorAll('.nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (isMenuOpen()) setMenu(false);
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isMenuOpen()) {
      setMenu(false);
      if (navToggle) navToggle.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 960 && isMenuOpen()) setMenu(false);
  });

  /* ------------------------------------------------------------------ */
  /* Header state, parallax, current section                             */
  /* ------------------------------------------------------------------ */
  var header = document.getElementById('header');
  var heroImg = document.querySelector('[data-parallax]');
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var sections = ['story', 'menu', 'gallery', 'visit']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function updateHeader() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }

  function updateParallax() {
    if (!heroImg || reduceMotion) return;
    var offset = Math.min(window.scrollY * 0.12, 48);
    heroImg.style.setProperty('--py', offset + 'px');
  }

  function updateCurrentSection() {
    var marker = window.scrollY + window.innerHeight * 0.35;
    var currentId = '';
    sections.forEach(function (section) {
      if (section.offsetTop <= marker) currentId = section.id;
    });
    navLinks.forEach(function (link) {
      var current = link.getAttribute('href') === '#' + currentId;
      link.classList.toggle('is-current', current);
      if (current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  var frameRequested = false;
  function onScroll() {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(function () {
      updateHeader();
      updateParallax();
      updateCurrentSection();
      frameRequested = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  updateHeader();
  updateCurrentSection();

  /* ------------------------------------------------------------------ */
  /* Menu tabs                                                           */
  /* ------------------------------------------------------------------ */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.menu__tab'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.menu__panel'));

  function activateTab(tab, moveFocus) {
    tabs.forEach(function (item) {
      var active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });

    panels.forEach(function (panel) {
      var active = panel.id === tab.getAttribute('aria-controls');
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    if (moveFocus) tab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { activateTab(tab); });
    tab.addEventListener('keydown', function (event) {
      var last = tabs.length - 1;
      var next = null;
      if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1;
      else if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = last;
      if (next === null) return;
      event.preventDefault();
      activateTab(tabs[next], true);
    });
  });

  /* ------------------------------------------------------------------ */
  /* Gallery lightbox                                                    */
  /* ------------------------------------------------------------------ */
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = lightbox ? lightbox.querySelector('.lightbox__img') : null;
  var tiles = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'))
    .filter(function (tile) { return tile.querySelector('img'); });
  var currentPhoto = 0;
  var lastFocused = null;

  function showPhoto(index) {
    if (!tiles.length) return;
    currentPhoto = (index + tiles.length) % tiles.length;
    var source = tiles[currentPhoto].querySelector('img');
    lightboxImg.src = source.currentSrc || source.src;
    lightboxImg.alt = source.alt || '';
  }

  function openLightbox(index) {
    if (!lightbox || !tiles.length) return;
    lastFocused = document.activeElement;
    showPhoto(index);
    lightbox.hidden = false;
    body.classList.add('no-scroll');
    var closeBtn = lightbox.querySelector('[data-lb-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.removeAttribute('src');
    body.classList.remove('no-scroll');
    if (lastFocused) lastFocused.focus();
  }

  tiles.forEach(function (tile, index) {
    tile.addEventListener('click', function () { openLightbox(index); });
  });

  if (lightbox) {
    lightbox.querySelectorAll('[data-lb-close]').forEach(function (btn) {
      btn.addEventListener('click', closeLightbox);
    });
    lightbox.querySelectorAll('[data-lb-prev]').forEach(function (btn) {
      btn.addEventListener('click', function () { showPhoto(currentPhoto - 1); });
    });
    lightbox.querySelectorAll('[data-lb-next]').forEach(function (btn) {
      btn.addEventListener('click', function () { showPhoto(currentPhoto + 1); });
    });
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', function (event) {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    else if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
    else if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
  });

  /* ------------------------------------------------------------------ */
  /* Reveal on scroll                                                    */
  /* ------------------------------------------------------------------ */
  document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
    var children = group.querySelectorAll('[data-reveal]');
    children.forEach(function (child, index) {
      child.style.setProperty('--reveal-delay', Math.min(index * 70, 420) + 'ms');
    });
  });

  var revealItems = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (item) { item.classList.add('is-in'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach(function (item) { observer.observe(item); });
  }

  /* ------------------------------------------------------------------ */
  /* Misc                                                                */
  /* ------------------------------------------------------------------ */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Links left as "#" (ordering platforms, social profiles) must not jump to top. */
  document.querySelectorAll('a[href="#"]').forEach(function (link) {
    link.addEventListener('click', function (event) { event.preventDefault(); });
  });

  var initialLang = 'en';
  try {
    var stored = localStorage.getItem(LANG_KEY);
    if (stored && translations[stored]) initialLang = stored;
  } catch (err) { /* storage unavailable */ }

  applyLanguage(initialLang);
})();
