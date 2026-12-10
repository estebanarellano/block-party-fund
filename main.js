/* Block Party Fund · Field Report Nº 01
   Vanilla JS, no build step. The page reads fine without it (English, no motion).
   Sections: 1 language · 2 title split · 3 motion switch + reveals · 4 carousel
             5 Instagram cards · 6 photo window · 7 review notes */
(function () {
  'use strict';
  var html = document.documentElement;
  var T = window.BPF_T || {};
  var live = document.getElementById('live');
  clearTimeout(window.__motionFailsafe);
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function say(msg) { if (!live) return; live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 40); }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* ---------- 1 · Language (EN default, ES toggle) ---------- */
  var TITLES = {
    en: 'Block Party Fund — Field Report Nº 01 · Utopias',
    es: 'Block Party Fund — Informe de campo Nº 01 · Utopias'
  };
  function applyLang(lang, announce) {
    var d = T[lang]; if (!d) return;
    html.lang = lang;
    $$('[data-i18n]').forEach(function (el) { var v = d[el.getAttribute('data-i18n')]; if (v != null) el.textContent = v; });
    $$('[data-i18n-html]').forEach(function (el) { var v = d[el.getAttribute('data-i18n-html')]; if (v != null) el.innerHTML = v; });
    $$('[data-i18n-alt]').forEach(function (el) { var v = d[el.getAttribute('data-i18n-alt')]; if (v != null) el.alt = v; });
    $$('.lang-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    document.title = TITLES[lang];
    resplit();
    updateCarouselLabels();
    store('bpf-lang', lang);
    if (announce) say(lang === 'es' ? 'Idioma: español' : 'Language: English');
  }
  $$('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang'), true); });
  });

  /* ---------- 2 · Title split: words rise one by one; screen readers get one clean copy ---------- */
  function wordsHTML(text, from) {
    return text.trim().split(/\s+/).map(function (w, i) {
      return '<span class="w" style="--i:' + (i + (from || 0)) + '">' + w.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</span>';
    }).join(' ');
  }
  function splitTitle(el) {
    if (el.querySelector('.w')) return;
    if (el.id === 'title') { // hero h1 keeps its two styled lines
      var i = 0;
      $$('.h1-sans, .h1-serif', el).forEach(function (line) {
        var t = line.textContent; line.setAttribute('aria-hidden', 'true');
        line.innerHTML = wordsHTML(t, i); i += t.trim().split(/\s+/).length;
      });
      var sr = document.createElement('span'); sr.className = 'vh sr'; sr.textContent = 'Block Party Fund';
      el.insertBefore(sr, el.firstChild);
      return;
    }
    var key = el.getAttribute('data-i18n'), source = el.textContent;
    el.innerHTML = '';
    var srs = document.createElement('span'); srs.className = 'vh sr'; srs.textContent = source.trim();
    var vis = document.createElement('span'); vis.className = 'vis'; vis.setAttribute('aria-hidden', 'true'); vis.innerHTML = wordsHTML(source);
    el.appendChild(srs); el.appendChild(vis);
    // the i18n key moves to the hidden copy, so a language switch rewrites it; resplit() redraws the words
    if (key) { el.removeAttribute('data-i18n'); el.setAttribute('data-i18n-split', key); srs.setAttribute('data-i18n', key); }
  }
  function resplit() {
    $$('[data-i18n-split]').forEach(function (el) {
      var sr = el.querySelector('.sr'), vis = el.querySelector('.vis');
      if (sr && vis) vis.innerHTML = wordsHTML(sr.textContent);
    });
  }
  $$('.split').forEach(splitTitle);

  /* ---------- 3 · Motion: on-site switch + entrance reveals ---------- */
  var switches = $$('.motion-switch');
  function motionOn() { return html.classList.contains('motion'); }
  function syncSwitches() { switches.forEach(function (s) { s.setAttribute('aria-checked', String(!motionOn())); }); }
  function revealAll() { $$('.rv, .split, .hero-objects, .boogie, .carousel').forEach(function (el) { el.classList.add('is-in'); }); }
  switches.forEach(function (s) {
    s.addEventListener('click', function () {
      if (motionOn()) { html.classList.remove('motion'); store('bpf-motion', 'reduce'); revealAll(); say(html.lang === 'es' ? 'Movimiento reducido' : 'Motion reduced'); }
      else { html.classList.add('motion'); store('bpf-motion', 'full'); say(html.lang === 'es' ? 'Movimiento activado' : 'Motion on'); }
      syncSwitches();
    });
  });
  syncSwitches();

  // One list of what reveals and how: [selector, kind, delay (s), stagger (s)]
  var REVEAL = [
    ['.kicker', 'rise', 0, 0],
    ['.hero-objects .hobj', 'pop', 0.15, 0.07],
    ['.lede', 'rise', 0.35, 0],
    ['.crooked', 'zoom', 0.5, 0],
    ['.diagram-title, .stats > div', 'rise', 0, 0.06],
    ['.col-text > *', 'rise', 0, 0.05],
    ['.col-margin > *', 'rise', 0.15, 0.08],
    ['.diagram.small > *', 'rise', 0, 0.12],
    ['.note-meta', 'wipe', 0, 0],
    ['.testimony', 'rise', 0.05, 0],
    ['.note-margin > *', 'zoom', 0.15, 0],
    ['.photos > li', 'rise', 0, 0.06],
    ['.spec', 'pop', 0, 0.06],
    ['.protocols > li', 'rise', 0, 0.06],
    ['.cta-grid > li', 'rise', 0, 0.06],
    ['.car-item', 'rise', 0, 0.06],
    ['.vid', 'rise', 0, 0.08]
  ];
  var groups = new Map();
  REVEAL.forEach(function (r) {
    $$(r[0]).forEach(function (el) {
      if (el.classList.contains('rv')) return;
      var parent = el.parentElement, n = groups.get(parent) || 0; groups.set(parent, n + 1);
      el.classList.add('rv', 'rv-' + r[1]);
      el.style.setProperty('--d', (r[2] + Math.min(n, 8) * r[3]).toFixed(2) + 's');
    });
  });
  $$('.hero-objects .hobj').forEach(function (el, i) { el.style.setProperty('--i', i); });
  // carousel slides sit off to the side, so they reveal together when the carousel itself arrives
  var watched = $$('.rv, .split, .hero-objects, .boogie, .carousel').filter(function (el) { return !el.classList.contains('car-item'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in'); io.unobserve(e.target);
        if (e.target.classList.contains('carousel')) $$('.car-item', e.target).forEach(function (it) { it.classList.add('is-in'); });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    watched.forEach(function (el) { io.observe(el); });
  } else { revealAll(); }

  /* ---------- 4 · Carousel (campaign posts) ---------- */
  var track = document.getElementById('car-track');
  var prev = document.querySelector('.car-prev'), next = document.querySelector('.car-next');
  var countI = document.querySelector('.car-i');
  function items() { return $$('.car-item', track); }
  function currentIndex() {
    var its = items(), x = track.scrollLeft, best = 0, bestD = Infinity;
    its.forEach(function (it, i) { var d = Math.abs(it.offsetLeft - track.offsetLeft - x - parseFloat(getComputedStyle(track).paddingLeft)); if (d < bestD) { bestD = d; best = i; } });
    return best;
  }
  function updateCarousel() {
    if (!track) return;
    var i = currentIndex(), max = track.scrollWidth - track.clientWidth - 2;
    if (countI) countI.textContent = String(i + 1);
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  }
  function updateCarouselLabels() {
    if (!track) return;
    track.setAttribute('aria-label', html.lang === 'es' ? 'Publicaciones de la campaña' : 'Campaign posts');
  }
  function go(dir) {
    var its = items(), i = Math.max(0, Math.min(its.length - 1, currentIndex() + dir));
    var left = its[i].offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft);
    track.scrollTo({ left: left, behavior: motionOn() ? 'smooth' : 'auto' });
  }
  if (track) {
    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });
    var t; track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(updateCarousel, 60); }, { passive: true });
    window.addEventListener('resize', updateCarousel);
    updateCarousel();
  }

  /* ---------- 5 · Instagram videos: nothing loads from Instagram until "Play" is pressed ---------- */
  $$('.vid').forEach(function (v, n) {
    var btn = v.querySelector('.vid-play');
    btn.addEventListener('click', function () {
      var id = v.getAttribute('data-ig');
      var frame = v.querySelector('.vid-frame');
      var ifr = document.createElement('iframe');
      ifr.src = 'https://www.instagram.com/p/' + encodeURIComponent(id) + '/embed/';
      ifr.title = (html.lang === 'es' ? 'Video de Instagram ' : 'Instagram video ') + (n + 1);
      ifr.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
      ifr.setAttribute('allowfullscreen', '');
      frame.innerHTML = ''; frame.appendChild(ifr); v.classList.add('playing');
      ifr.focus();
    });
  });

  /* ---------- 6 · Photo window (native <dialog>; arrows step within a field note) ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = lb && lb.querySelector('.lb-img'), lbCap = lb && lb.querySelector('.lb-cap');
  var set = [], idx = 0, opener = null;
  function show(i) {
    idx = (i + set.length) % set.length;
    var b = set[idx], img = b.querySelector('img'), fig = b.closest('figure');
    lbImg.src = b.getAttribute('data-full'); lbImg.alt = img.alt;
    lbCap.textContent = fig && fig.querySelector('figcaption') ? fig.querySelector('figcaption').textContent : '';
    var many = set.length > 1;
    lb.querySelector('.lb-prev').hidden = !many; lb.querySelector('.lb-next').hidden = !many;
  }
  $$('.ph-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var scope = b.closest('.note') || document;
      set = $$('.ph-btn', scope); opener = b; show(set.indexOf(b));
      if (lb.showModal) lb.showModal(); else window.open(b.getAttribute('data-full'));
      lb.querySelector('.lb-close').focus();
    });
  });
  if (lb) {
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
    lb.querySelector('.lb-close').addEventListener('click', function () { lb.close(); });
    lb.addEventListener('close', function () { if (opener) opener.focus(); lbImg.src = 'data:,'; });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-inner')) lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { show(idx + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { show(idx - 1); e.preventDefault(); }
    });
    var sx = null;
    lb.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    lb.addEventListener('pointerup', function (e) { if (sx == null) return; var dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50 && set.length > 1) show(idx + (dx < 0 ? 1 : -1)); });
  }

  /* ---------- 7 · Draft review notes (remove before launch) ---------- */
  var rv = document.getElementById('review'), pill = document.querySelector('.review-pill');
  if (rv && pill) {
    pill.addEventListener('click', function () { rv.showModal(); });
    rv.querySelector('.review-close').addEventListener('click', function () { rv.close(); });
    rv.addEventListener('close', function () { pill.focus(); });
  }

  /* Start in the saved / requested language */
  if (html.lang === 'es') applyLang('es', false); else { $$('.lang-btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === 'en')); }); updateCarouselLabels(); }
})();
