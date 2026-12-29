/* Home hero: photo slides with crossfade, Ken Burns zoom, auto-play and scene text */
(function () {
  var slides = [].slice.call(document.querySelectorAll('.h2-slide')); if (!slides.length) return;
  var INFO = [
    ['Ocean freight', 'The cost-effective way to move large quantities of goods on international routes.'],
    ['Air freight', 'Our fastest option, built for time-sensitive and high-value shipments, domestic and international.'],
    ['Road freight', 'Trucks move your goods door to door across short and medium distances, with flexible, direct delivery.'],
    ['Courier services', 'Fast, reliable door-to-door delivery of parcels and documents, domestic and international, with tracking.'],
    ['General traders', 'Sourcing and supply of goods across many product categories, for local and international business.']];
  var btns = [].slice.call(document.querySelectorAll('#steps button')), bar = document.querySelector('.h2-progress i'), card = document.getElementById('sceneCard');
  var cur = 0, t = null, started = false, reduce = matchMedia('(prefers-reduced-motion:reduce)').matches, DUR = 6500;
  function restartBar() { if (!bar || reduce) return; bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = ''; }
  function show(n) {
    if (n === cur) return;
    slides[cur].classList.remove('is-on'); slides[n].classList.add('is-on');
    btns.forEach(function (b, i) { b.setAttribute('aria-current', i === n ? 'true' : 'false'); });
    cur = n; restartBar();
    if (window.MA_FX) window.dispatchEvent(new CustomEvent('ma:scene', { detail: { n: n, title: INFO[n][0], text: INFO[n][1] } }));
    else { card.querySelector('.scene-title').innerHTML = INFO[n][0]; card.querySelector('.scene-text').innerHTML = INFO[n][1]; }
  }
  function schedule() { clearTimeout(t); if (reduce) return; t = setTimeout(function () { if (!document.hidden) show((cur + 1) % slides.length); schedule(); }, DUR); }
  btns.forEach(function (b, i) { b.addEventListener('click', function () { show(i); schedule(); }); });
  function start() { if (started) return; started = true; slides[0].classList.add('is-on'); restartBar(); schedule(); }
  window.addEventListener('ma:hero-start', start);
  addEventListener('load', function () { if (!window.MA_FX) start(); else setTimeout(start, 9000); });
})();
