/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* الإنجازات والمنجزون — للكمبيوتر فقط (الملف كله داخل شرط العرض ١١٠٠ فأكثر). (٣٠ نوفمبر) حركة أنعم بلا وميض. */
(function () {
  var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type;
  var root = document.documentElement;
  function back() { root.classList.add('xd-back', 'xd-calm'); clearTimeout(back.t); back.t = setTimeout(function () { root.classList.remove('xd-calm'); }, 2500); }
  if (nav === 'back_forward') back();
  addEventListener('pageshow', function (e) { if (e.persisted) back(); });
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* مستطيل الاتحادات: ينفتح بارتفاع يزداد تدريجيًا (فتنزل البطاقات تحته بنعومة) مع ظهور هادئ، وينغلق بالعكس */
  var native = Element.prototype.animate;
  if (native && !RM) {
    Element.prototype.animate = function (frames, opts) {
      try {
        if (this.classList && this.classList.contains('fed-inner') && this.closest('.ach-filters')) {
          var panel = this.closest('.fed-panel'), h = panel ? panel.scrollHeight : 0;
          if (panel && h) {
            panel.classList.add('xd-anim');
            var pcs = getComputedStyle(panel);
            var a = native.call(panel, [{ height: '0px', marginTop: '0px', marginBottom: '0px', opacity: .4 }, { height: h + 'px', marginTop: pcs.marginTop, marginBottom: pcs.marginBottom, opacity: 1 }], { duration: 460, easing: 'cubic-bezier(.22, 1, .36, 1)' });
            a.onfinish = a.oncancel = function () { panel.classList.remove('xd-anim'); };
          }
          return native.call(this, [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22, 1, .36, 1)' });
        }
        if (this.classList && this.classList.contains('fed') && this.closest('.ach-filters')) {
          return native.call(this, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: 'ease', delay: (opts && opts.delay ? Math.min(opts.delay, 240) : 0) + 120, fill: 'backwards' });
        }
      } catch (e) {}
      return native.apply(this, arguments);
    };
    // الإغلاق: يتقلص الارتفاع إلى صفر بدل اختفاء مفاجئ يرفع البطاقات دفعة واحدة
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        var p = m.target;
        if (m.attributeName === 'class' && p.classList.contains('fed-panel') && p.classList.contains('x-closing') && !p.__xdClose) {
          p.__xdClose = true; p.classList.add('xd-anim');
          var h = p.offsetHeight, cs = getComputedStyle(p);
          var a = native.call(p, [{ height: h + 'px', marginTop: cs.marginTop, marginBottom: cs.marginBottom, opacity: 1 }, { height: '0px', marginTop: '0px', marginBottom: '0px', opacity: 0 }], { duration: 340, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' });
          a.onfinish = function () { p.__xdClose = false; };
        }
      });
    }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] });
  }

  /* النتائج: ترتيب كل بطاقة للتلاشي المتتابع، والصور تظهر حين تكتمل (لا مربعات فارغة ثم صورة فجأة) */
  function prep(R) {
    [].forEach.call(R.children, function (c, i) { c.style.setProperty('--xd-i', i); });
    R.querySelectorAll('img').forEach(function (im) {
      if (im.__xd) return; im.__xd = true;
      if (im.complete && im.naturalWidth) return;
      im.classList.add('xd-img-wait');
      var done = function () { im.classList.add('xd-img-in'); requestAnimationFrame(function () { im.classList.remove('xd-img-wait'); }); };
      im.addEventListener('load', done, { once: true }); im.addEventListener('error', done, { once: true });
    });
  }
  var tries = 0;
  (function wait() {
    var R = document.querySelector('[data-results]');
    if (!R) { if (tries++ < 80) setTimeout(wait, 100); return; }
    prep(R);
    new MutationObserver(function () { prep(R); }).observe(R, { childList: true });
  })();
})();

}
