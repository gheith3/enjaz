/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — الإنجازات (وتعمل أيضًا في المنجزين). انظر touches.css. */
(function () {
  var phone = matchMedia('(max-width: 760px)'), touch = matchMedia('(hover: none)');

  /* ---- ١) شريط أرقام الصفحات المختصر: ١ … ٤ ٥ ٦ … ١٢ ---- */
  function pagers() {
    document.querySelectorAll('.pager').forEach(function (p) {
      var nums = [].filter.call(p.querySelectorAll(':scope > a'), function (a) { return !a.classList.contains('arr'); });
      // لا يُعاد الترتيب إلا إذا تغيّر الشريط (وإلا يستدعي المراقبُ نفسه بلا نهاية)
      var sig = phone.matches + '|' + nums.map(function (a) { return a.textContent + (a.getAttribute('aria-current') ? '*' : ''); }).join(',') + '|' + p.querySelectorAll('.x-dots').length;
      if (p.__xSig === sig) return;
      p.querySelectorAll('.x-dots').forEach(function (d) { d.remove(); });
      nums.forEach(function (a) { a.classList.remove('x-far'); });
      var mark = function () { p.__xSig = phone.matches + '|' + nums.map(function (a) { return a.textContent + (a.getAttribute('aria-current') ? '*' : ''); }).join(',') + '|' + p.querySelectorAll('.x-dots').length; };
      if (!phone.matches || nums.length <= 6) { mark(); return; }
      var cur = nums.findIndex(function (a) { return a.getAttribute('aria-current') === 'page'; });
      if (cur < 0) cur = 0;
      var last = nums.length - 1, keep = {};
      [0, last, cur - 1, cur, cur + 1].forEach(function (i) { if (i >= 0 && i <= last) keep[i] = 1; });
      if (cur <= 2) [1, 2, 3].forEach(function (i) { keep[i] = 1; });           // في البداية: ١ ٢ ٣ ٤ … ١٢
      if (cur >= last - 2) [last - 3, last - 2, last - 1].forEach(function (i) { keep[i] = 1; });
      nums.forEach(function (a, i) {
        if (keep[i]) return;
        a.classList.add('x-far');
        if (keep[i - 1]) { var s = document.createElement('span'); s.className = 'x-dots'; s.setAttribute('aria-hidden', 'true'); s.textContent = '…'; a.before(s); }
      });
      mark();
    });
  }

  /* ---- ٢) أزرار الأقسام: استجابة فورية، ولا تُحسب اللمسة الثانية أثناء انتظار الرد ---- */
  var busy = null, results = function () { return document.querySelector('[data-results]'); };
  function settle() {
    if (!busy) return;
    busy = null;
    document.querySelectorAll('.ach-filters .chip.x-now').forEach(function (c) { c.classList.remove('x-now'); });
    var r = results();
    if (r && r.classList.contains('x-wait')) { r.classList.remove('x-wait'); r.classList.add('x-in'); setTimeout(function () { r.classList.remove('x-in'); }, 500); }
  }
  // لمسة ثانية على زر ما زال ينتظر الرد: لا تُرسل (كانت تعيد «الرياضة» إلى «الكل»)
  document.addEventListener('click', function (e) {
    var chip = e.target.closest('.ach-filters .chip, .ach-filters .fed');
    if (!chip || !busy || busy.el !== chip) return;
    if (!busy.sent) { busy.sent = true; return; }              // ضغطة اللمسة الأولى نفسها: تُرسل
    if (Date.now() - busy.t < 8000) { e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);
  document.addEventListener('pointerdown', function (e) {
    if (!touch.matches || e.pointerType === 'mouse') return;
    var chip = e.target.closest('.ach-filters .chip');
    if (!chip || (busy && busy.el === chip)) return;
    var wire = chip.getAttribute('wire:click') || '';
    // «الرياضة» تفتح مستطيل الاتحادات فورًا من سكربت الموقع؛ ضغطها وهي مفتوحة يعيد إلى «الكل»
    var closing = chip.classList.contains('active') && chip.hasAttribute('data-fed-field');
    var target = closing ? document.querySelector('.ach-filters .chip[data-filter="*"]') : chip;
    if (chip.classList.contains('active') && !closing) return;
    document.querySelectorAll('.ach-filters .chip').forEach(function (c) {
      var on = c === target; c.classList.toggle('active', on); c.setAttribute('aria-pressed', String(on));
    });
    if (/setField|setOrg/.test(wire)) {
      chip.classList.add('x-now');
      var r = results(); if (r) { r.classList.remove('x-in'); r.classList.add('x-wait'); }
      busy = { el: chip, t: Date.now(), sent: false };
      setTimeout(settle, 9000);            // أمان: لا يبقى شيء معلّقًا إن تعطل الرد
    }
  }, { passive: true });
  function hook() {
    if (!window.Livewire || !Livewire.hook) return false;
    Livewire.hook('request', function (o) {
      if (o.succeed) o.succeed(function () { requestAnimationFrame(function () { requestAnimationFrame(settle); }); });
      if (o.fail) o.fail(settle);
    });
    return true;
  }
  if (!hook()) document.addEventListener('livewire:init', hook);

  /* ---- تشغيل ---- */
  pagers();
  var t, mo = new MutationObserver(function () { clearTimeout(t); t = setTimeout(pagers, 30); });
  document.querySelectorAll('[data-results]').forEach(function (r) { mo.observe(r.parentNode, { childList: true, subtree: true }); });
  addEventListener('resize', function () { clearTimeout(t); t = setTimeout(pagers, 120); });
  document.addEventListener('livewire:navigated', pagers);
})();

/* ٣٠ نوفمبر ٢٠٢٦ — الرجوع من صفحة إنجاز أو منجز إلى «الإنجازات» / «المنجزين» بلا وميض: عند العودة (زر الرجوع، أو بعد فتح إنجاز من القائمة) لا تُعاد
   حركات الدخول (قلب صور البنر، صعود البطاقات، ظهور العنوان)، وتُحمَّل صور البطاقات فورًا بدل التحميل الكسول. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var KEY = 'x-ach-from', root = document.documentElement;
  function calm() {
    root.classList.add('x-back');
    document.querySelectorAll('[data-results] img, .honor-card img, .week-card img').forEach(function (i) { i.loading = 'eager'; i.decoding = 'sync'; });
    clearTimeout(calm.t); calm.t = setTimeout(function () { root.classList.remove('x-back'); }, 2500);
  }
  var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0], from = null;
  try { from = sessionStorage.getItem(KEY); sessionStorage.removeItem(KEY); } catch (e) {}
  if ((nav && nav.type === 'back_forward') || from === location.pathname) calm();
  // أول ست بطاقات تُحمَّل صورها فورًا دائمًا (هي أول ما يظهر في القائمة)
  [].slice.call(document.querySelectorAll('[data-results] img'), 0, 6).forEach(function (i) { i.loading = 'eager'; });
  addEventListener('pageshow', function (e) { if (e.persisted) calm(); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (a && a.closest('[data-results], .honor-card, .ach, .week-card, .person-card')) { try { sessionStorage.setItem(KEY, location.pathname); } catch (er) {} }
  }, true);
})();

}
