/* Client reviews carousel: arrows, dots, swipe, auto-play (pauses on hover/touch/focus) */
(function () {
  var track = document.getElementById('rtrack'); if (!track) return;
  var dots = document.getElementById('rdots'), prev = document.getElementById('rprev'), next = document.getElementById('rnext');
  var cards = [].slice.call(track.children), pages = 1, timer = null, paused = false;
  function per() { return Math.max(1, Math.round(track.clientWidth / (cards[0].offsetWidth + 20))); }
  function step() { return (cards[0].offsetWidth + 20) * per(); }
  function cur() { return Math.min(pages - 1, Math.round(track.scrollLeft / step())); }
  function go(i) { track.scrollTo({ left: i * step(), behavior: 'smooth' }); }
  function upd() { var c = cur(); [].forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', i === c); });
    prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4; }
  function build() { pages = Math.ceil(cards.length / per()); dots.innerHTML = '';
    for (var i = 0; i < pages; i++) (function (i) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Go to reviews page ' + (i + 1)); b.onclick = function () { go(i); }; dots.appendChild(b); })(i);
    upd(); }
  prev.onclick = function () { go(Math.max(0, cur() - 1)); };
  next.onclick = function () { go(Math.min(pages - 1, cur() + 1)); };
  track.addEventListener('scroll', function () { clearTimeout(track._t); track._t = setTimeout(upd, 60); }, { passive: true });
  addEventListener('resize', build);
  ['mouseenter', 'focusin', 'touchstart'].forEach(function (e) { track.addEventListener(e, function () { paused = true; }, { passive: true }); });
  ['mouseleave', 'focusout', 'touchend'].forEach(function (e) { track.addEventListener(e, function () { paused = false; }, { passive: true }); });
  build();
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(function () { if (paused || document.hidden) return; var c = cur(); go(c >= pages - 1 ? 0 : c + 1); }, 5200);
})();
