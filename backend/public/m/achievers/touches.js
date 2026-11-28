/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — المنجزون: لمس صورة المنجز (انظر touches.css). البطاقات يعيد Livewire رسمها، فالمستمع على الصفحة كلها. */
(function () {
  if (!matchMedia('(hover: none)').matches) return;
  var timers = [];
  function arm(card) {
    if (!card.querySelector(':scope > .x-ring')) {
      var r = document.createElement('span'); r.className = 'x-ring'; r.setAttribute('aria-hidden', 'true');
      var g = document.createElement('span'); g.className = 'x-glint'; g.setAttribute('aria-hidden', 'true');
      card.appendChild(g); card.appendChild(r);
    }
  }
  function clear() {
    timers.forEach(clearTimeout); timers = [];
    document.querySelectorAll('.person-card.x-tap').forEach(function (c) { c.classList.remove('x-tap', 'x-held'); });
  }
  document.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    var card = e.target.closest('.cards-ov .person-card');
    if (!card) return;
    clear(); arm(card);
    void card.offsetWidth;
    card.classList.add('x-tap');
    timers.push(setTimeout(function () { card.classList.add('x-held'); }, 950));
  }, { passive: true });
  // سحب للتمرير بدل الضغط: يرجع كل شيء
  var y0 = 0;
  document.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchmove', function (e) { if (Math.abs(e.touches[0].clientY - y0) > 10) clear(); }, { passive: true });
  // الرجوع إلى الصفحة من صفحة المنجز (ذاكرة المتصفح): البطاقة نظيفة
  addEventListener('pageshow', clear);
})();

/* بطاقة المنجز: الاسم في سطر واحد، يصغر خطه إن طال (البطاقات يعيد Livewire رسمها، فيُعاد الضبط بعد كل تحديث) */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  function fit() {
    document.querySelectorAll('.cards-ov .person-card h3').forEach(function (h) {
      if (h.__x === h.textContent) return;
      h.style.removeProperty('font-size');
      var size = parseFloat(getComputedStyle(h).fontSize), box = h.clientWidth;
      while (h.scrollWidth > box + 1 && size > 8) { size -= .5; h.style.setProperty('font-size', size + 'px', 'important'); }
      h.__x = h.textContent;
    });
  }
  var t; new MutationObserver(function () { clearTimeout(t); t = setTimeout(fit, 60); }).observe(document.body, { childList: true, subtree: true });
  addEventListener('load', fit); setTimeout(fit, 400);
})();

}
