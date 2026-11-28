/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — ملهمون من عُمان: لمس صورة في «وجوهٌ تُلهمنا» (انظر touches.css). */
(function () {
  if (!matchMedia('(hover: none)').matches) return;
  var timers = [];
  function clear() {
    timers.forEach(clearTimeout); timers = [];
    document.querySelectorAll('.wall .tile.x-tap').forEach(function (c) { c.classList.remove('x-tap', 'x-held'); });
  }
  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    var tile = e.target.closest('.wall .tile');
    if (!tile) return;
    clear();
    if (!tile.querySelector(':scope > .x-ring')) {
      var g = document.createElement('span'); g.className = 'x-glint'; g.setAttribute('aria-hidden', 'true');
      var r = document.createElement('span'); r.className = 'x-ring'; r.setAttribute('aria-hidden', 'true');
      tile.appendChild(g); tile.appendChild(r);
    }
    void tile.offsetWidth;
    tile.classList.add('x-tap');
    timers.push(setTimeout(function () { tile.classList.add('x-held'); }, 950));
  }, { passive: true });
  var y0 = 0;
  document.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchmove', function (e) { if (Math.abs(e.touches[0].clientY - y0) > 10) clear(); }, { passive: true });
  addEventListener('pageshow', clear);
})();

}
