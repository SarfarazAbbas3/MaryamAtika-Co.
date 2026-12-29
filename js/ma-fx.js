/* Maryam Atika & Co. — GSAP motion layer (GSAP 3.13 + ScrollTrigger + SplitText) */
(function () {
  var root = document.documentElement;
  function bail() { root.classList.remove('fx', 'fx-lock'); var p = document.getElementById('preloader'); if (p) p.style.display = 'none'; }
  if (!window.gsap || !window.ScrollTrigger || !window.SplitText || matchMedia('(prefers-reduced-motion:reduce)').matches) { bail(); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText);
  window.MA_FX = true;

  var $ = function (s, c) { return (c || document).querySelector(s); }, $$ = function (s, c) { return gsap.utils.toArray(s, c); };
  var isHome = !!document.querySelector('.hero2'), isPage = !!document.querySelector('.page-hero'), pre = document.getElementById('preloader'), seen = false;
  try { seen = sessionStorage.getItem('ma_seen') === '1'; sessionStorage.setItem('ma_seen', '1'); } catch (e) {}
  var split = function (el, type) { return SplitText.create(el, { type: type || 'lines', mask: type === 'words' ? undefined : 'lines' }); };

  /* ---------- preloader: logo wipes in, curtain lifts ---------- */
  function preloader(go) {
    if (!pre || seen) { if (pre) pre.style.display = 'none'; root.classList.remove('fx-lock'); go(); return; }
    var logo = $('img', pre), bar = $('.preloader-bar i', pre), loaded = document.readyState === 'complete';
    addEventListener('load', function () { loaded = true; });
    function lift() {
      root.classList.remove('fx-lock');
      gsap.timeline()
        .to(logo, { scale: .94, autoAlpha: 0, duration: .45, ease: 'power2.in' })
        .to($('.preloader-bar', pre), { autoAlpha: 0, duration: .3 }, 0)
        .to(pre, { yPercent: -112, duration: 1.05, ease: 'expo.inOut' }, '-=.1')
        .add(go, '-=.85')
        .set(pre, { display: 'none' });
    }
    gsap.timeline({ onComplete: function () { var t0 = Date.now(); (function w() { if (loaded || Date.now() - t0 > 3500) lift(); else setTimeout(w, 60); })(); } })
      .to(logo, { clipPath: 'inset(0 0% 0 0)', duration: 1.15, ease: 'power3.inOut' }, .15)
      .to(bar, { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0);
  }

  /* ---------- home hero entrance ---------- */
  function heroIntro() {
    var nav = $('.gnav'), card = $('#sceneCard'), tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.add(function () { window.dispatchEvent(new Event('ma:hero-start')); }, 0)
      .fromTo(nav, { yPercent: -130, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .9 }, .45);
    var s1 = split($('h1', card)), s2 = split($('.scene-title', card)), s3 = split($('.scene-text', card));
    tl.fromTo(card, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1 }, .75)
      .from(s1.lines, { yPercent: 115, duration: .9, stagger: .08 }, 1.0)
      .from([s2.lines, s3.lines], { yPercent: 115, duration: .8, stagger: .05 }, 1.2)
      .from($$('.btn', card), { y: 22, autoAlpha: 0, duration: .7, stagger: .1, clearProps: 'transform,opacity,visibility' }, 1.45)
      .fromTo($$('.h2-steps button'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: .6, stagger: .07, clearProps: 'transform' }, 1.35)
      .fromTo($('.h2-progress'), { autoAlpha: 0 }, { autoAlpha: 1, duration: .6 }, 1.6)
      .add(function () { s1.revert(); s2.revert(); s3.revert(); }, 3);
  }

  /* ---------- inner pages: photo hero entrance ---------- */
  function pageIntro() {
    var nav = $('.gnav'), card = $('.page-hero-card'), h1 = $('h1', card), lead = $('.page-hero-lead', card), pimg = $('.page-hero-img'), tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (pimg) { tl.fromTo(pimg, { scale: 1.14 }, { scale: 1, duration: 2.6, ease: 'power3.out' }, 0);
      gsap.to(pimg, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.page-hero', start: 'top top', end: 'bottom top', scrub: true } }); }
    tl.fromTo(nav, { yPercent: -130, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: .9 }, .3)
      .fromTo(card, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 1 }, .55);
    var plain = h1.classList.contains('nf-code'), sp = [];
    if (!plain) { var a = split(h1); sp.push(a); tl.from(a.lines, { yPercent: 115, duration: .9, stagger: .08 }, .8); } else tl.from(h1, { scale: .7, autoAlpha: 0, duration: 1, ease: 'back.out(1.6)' }, .8);
    if (lead && lead.textContent.trim()) { var b = split(lead); sp.push(b); tl.from(b.lines, { yPercent: 115, duration: .8, stagger: .06 }, 1.0); }
    tl.from($$('.breadcrumb, .page-hero-card .btn, .page-hero-card .nf-title'), { y: 18, autoAlpha: 0, duration: .7, stagger: .08, clearProps: 'transform,opacity,visibility' }, .9)
      .add(function () { sp.forEach(function (x) { x.revert(); });
        gsap.to(card, { y: -70, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.page-hero', start: '30% top', end: 'bottom 20%', scrub: true } }); });
  }

  /* ---------- hero: text swap per scene + progress line ---------- */
  function heroLive() {
    var card = $('#sceneCard'), title = $('.scene-title', card), text = $('.scene-text', card), cur = 0, sp = [];
    addEventListener('ma:scene', function (e) {
      var d = e.detail; if (d.n === cur) return; cur = d.n;
      sp.forEach(function (s) { s.revert(); }); sp = []; gsap.killTweensOf([title, text, card.querySelectorAll('.scene-title *, .scene-text *')]);
      gsap.to([title, text], { autoAlpha: 0, y: -10, duration: .18, ease: 'power2.in', overwrite: true, onComplete: function () {
        title.innerHTML = d.title; text.innerHTML = d.text; gsap.set([title, text], { autoAlpha: 1, y: 0 });
        var a = split(title), b = split(text); sp = [a, b];
        gsap.from(a.lines, { yPercent: 115, duration: .7, stagger: .06, ease: 'power4.out' });
        gsap.from(b.lines, { yPercent: 115, duration: .8, stagger: .05, delay: .08, ease: 'power4.out', onComplete: function () { a.revert(); b.revert(); sp = []; } });
      } });
    });
  }

  /* ---------- nav: tuck away after the hero, return on scroll up ---------- */
  function navHide() {
    var nav = $('.gnav'), track = $('.hero2'), ph = $('.page-hero'), hidden = false; if (!nav) return;
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: function (s) {
      var lim = track ? track.offsetHeight * .8 : ph ? ph.offsetHeight * .75 : 300;
      var past = s.scroll() > lim, open = $('.gnav.menu');
      var want = past && s.direction === 1 && !open;
      if (want !== hidden && (want || s.direction === -1)) { hidden = want; gsap.to(nav, { yPercent: want ? -130 : 0, duration: .45, ease: 'power3.out', overwrite: 'auto' }); }
    } });
  }

  /* ---------- tagline band: loops, speeds up and reverses with scroll ---------- */
  function band() {
    var tr = $('.tagline-track'); if (!tr) return;
    var tw = gsap.to(tr, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    ScrollTrigger.create({ onUpdate: function (s) {
      var v = Math.min(Math.abs(s.getVelocity()) / 260, 9), dir = s.direction;
      gsap.timeline({ overwrite: true }).to(tw, { timeScale: dir * (1 + v), duration: .15 }).to(tw, { timeScale: 1, duration: 1.4, ease: 'power2.out' });
    } });
    gsap.from('.tagline', { yPercent: 40, autoAlpha: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.tagline', start: 'top 100%', once: true } });
  }

  /* ---------- headings: masked line reveals ---------- */
  function headings() {
    var skip = '.h2-card, .page-hero, .gfoot, #preloader';
    $$('h2.mb-5, h2.mb-4, h2.sec-title, h2.more, .intro .more').forEach(function (h) {
      if (h.closest(skip) || h.dataset.fx) return; h.dataset.fx = 1;
      var s = split(h), eyebrow = h.previousElementSibling && h.previousElementSibling.tagName === 'H6' ? h.previousElementSibling : null;
      var vars = { scrollTrigger: { trigger: h, start: 'top 88%', once: true } };
      if (eyebrow) gsap.from(eyebrow, Object.assign({ y: 14, autoAlpha: 0, duration: .6, ease: 'power2.out' }, vars));
      gsap.from(s.lines, Object.assign({ yPercent: 115, duration: .95, stagger: .1, ease: 'power4.out', onComplete: function () { s.revert(); } }, vars));
    });
    var big = $('.intro .big');
    if (big) { var w = SplitText.create(big, { type: 'words' });
      gsap.fromTo(w.words, { opacity: .13 }, { opacity: 1, stagger: .12, ease: 'none', scrollTrigger: { trigger: big, start: 'top 82%', end: 'bottom 50%', scrub: .6 } }); }
    var side = $('.intro .side'); if (side) gsap.from(side, { y: 30, autoAlpha: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: side, start: 'top 90%', once: true } });
  }

  /* ---------- images: wipe + parallax ---------- */
  function images() {
    $$('.frame').forEach(function (box) {
      if (box.classList.contains('map-frame')) return;
      var fromRight = !!(box.closest('.frame-wrap-r') || box.closest('.svc-row:nth-child(even)')), img = $('img', box), wrap = box.closest('.frame-wrap') || box.parentNode, badge = $('.frame-badge', wrap);
      gsap.fromTo(box, { clipPath: fromRight ? 'inset(0 0 0 100% round 28px)' : 'inset(0 100% 0 0 round 28px)' }, { clipPath: 'inset(0 0% 0 0% round 28px)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath', scrollTrigger: { trigger: box, start: 'top 85%', once: true } });
      if (img) { gsap.fromTo(img, { scale: 1.07, yPercent: -3 }, { scale: 1.07, yPercent: 3, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
        gsap.from(img, { scale: 1.25, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: box, start: 'top 85%', once: true }, immediateRender: false }); }
      if (badge) gsap.from(badge, { y: 36, autoAlpha: 0, scale: .9, duration: .9, delay: .7, ease: 'back.out(1.6)', scrollTrigger: { trigger: box, start: 'top 80%', once: true } });
    });
  }

  /* ---------- services, counters, generic reveals ---------- */
  function blocks() {
    [['.svc', 90], ['.feat', 40], ['.stat', 50], ['.mini', 40], ['.info', 50], ['.pill-nav a', 24], ['.svc-row-text > *', 30]].forEach(function (g) {
      if (!$(g[0])) return; $$(g[0]).forEach(function (el) { var c = el.closest('.wow'); if (c) { c.classList.remove('wow'); c.dataset.fx = 1; } });
      ScrollTrigger.batch(g[0], { start: 'top 92%', once: true, onEnter: function (b) {
        gsap.fromTo(b, { y: g[1], autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, stagger: .12, ease: 'power3.out', overwrite: true, clearProps: 'transform' }); } });
    });
    $$('.cta, .form-card, .map-frame, .rhead, .rtrack').forEach(function (el) { gsap.from(el, { y: 60, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }); });
    $$('[data-toggle="counter-up"]').forEach(function (el) {
      var end = parseInt(el.textContent.replace(/\D/g, ''), 10) || 0, o = { v: 0 }; el.textContent = '0';
      gsap.to(o, { v: end, duration: 2.4, ease: 'power2.out', snap: { v: 1 }, onUpdate: function () { el.textContent = o.v; }, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }); });
    $$('.wow').forEach(function (el) {
      if (el.dataset.fx || el.closest('[data-fx]')) { el.classList.remove('wow'); return; }
      var c = el.className, x = /fadeInLeft/.test(c) ? -60 : /fadeInRight/.test(c) ? 60 : 0, y = /fadeInUp/.test(c) ? 50 : /fadeInDown/.test(c) ? -50 : 0, d = Math.min(parseFloat(el.getAttribute('data-wow-delay')) || 0, .4);
      el.classList.remove('wow'); el.dataset.fx = 1;
      gsap.from(el, { x: x, y: y, autoAlpha: 0, duration: .95, delay: d, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
    });
    var f = $('.gfoot'); if (f) { gsap.from($$('.gfq-in, .gmain > div', f), { y: 40, autoAlpha: 0, duration: .9, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 85%', once: true } }); }
  }

  function magnetic() {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    $$('.h2-card .btn').forEach(function (b) {
      b.classList.add('magnetic'); var xt = gsap.quickTo(b, 'x', { duration: .45, ease: 'power3' }), yt = gsap.quickTo(b, 'y', { duration: .45, ease: 'power3' });
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * .28); yt((e.clientY - r.top - r.height / 2) * .38); });
      b.addEventListener('mouseleave', function () { xt(0); yt(0); });
    });
  }

  function boot() {
    headings(); images(); blocks(); band(); magnetic();
    if (isHome) heroLive(); if (isHome || isPage) navHide();
    preloader(function () { if (isHome) heroIntro(); else if (isPage) pageIntro(); });
    addEventListener('load', function () { ScrollTrigger.refresh(); });
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(boot);
})();
