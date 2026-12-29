/* Frosted-glass navbar: sliding indicator, Services panel, shrink on scroll, mobile menu */
(function () {
  var nav = document.getElementById('gnav'); if (!nav) return;
  var bar = nav.querySelector('.gbar'), links = document.getElementById('glinks'), sl = document.getElementById('gslider'),
      btn = document.getElementById('gsvc'), mega = document.getElementById('gmega'), burger = document.getElementById('gburger');
  var items = [].slice.call(links.querySelectorAll('a,button')), active = links.querySelector('a.on') || null, caret = btn.querySelector('.gcaret');
  function place(el) {
    if (!el) { sl.style.opacity = 0; items.forEach(function (i) { i.classList.remove('hot'); }); return; }
    var l = links.getBoundingClientRect(), r = el.getBoundingClientRect();
    sl.style.opacity = 1; sl.style.width = r.width + 'px'; sl.style.transform = 'translateX(' + (r.left - l.left) + 'px)';
    items.forEach(function (i) { i.classList.toggle('hot', i === el); });
  }
  function rest() { place(mega.classList.contains('show') ? btn : active); }
  items.forEach(function (el) { el.addEventListener('mouseenter', function () { place(el); }); el.addEventListener('focus', function () { place(el); }); });
  links.addEventListener('mouseleave', rest);
  function setMega(on) { mega.classList.toggle('show', on); btn.setAttribute('aria-expanded', on); btn.classList.toggle('open', on); rest(); }
  function toggleCaret(e) { e.preventDefault(); e.stopPropagation(); setMega(!mega.classList.contains('show')); }
  caret.addEventListener('click', toggleCaret);
  caret.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') toggleCaret(e); });
  var t; if (matchMedia('(hover:hover) and (min-width:992px)').matches) {
    btn.addEventListener('mouseenter', function () { clearTimeout(t); setMega(true); });
    [btn, mega].forEach(function (e) { e.addEventListener('mouseleave', function () { t = setTimeout(function () { setMega(false); }, 180); }); });
    mega.addEventListener('mouseenter', function () { clearTimeout(t); });
  }
  document.addEventListener('click', function (e) { if (!bar.contains(e.target)) setMega(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMega(false); nav.classList.remove('menu'); } });
  burger.addEventListener('click', function () { var o = nav.classList.toggle('menu'); burger.setAttribute('aria-expanded', o); if (!o) setMega(false); });
  mega.addEventListener('click', function (e) { if (e.target.closest('a')) { setMega(false); nav.classList.remove('menu'); } });
  function onScroll() { nav.classList.toggle('small', scrollY > 40); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  addEventListener('resize', rest); addEventListener('load', rest); if (document.fonts && document.fonts.ready) document.fonts.ready.then(rest); rest();
})();
