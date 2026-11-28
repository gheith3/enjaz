/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — صفحة المنجز.
   ٥) «قالوا عن»: القول بعرض المستطيل كاملًا (سطر أو سطران) بدل سطرين متوازنين قصيرين.
   سكربت الموقع (achiever-said.js) يقسم القول إلى أسطر متساوية الطول. عند النقل إلى الموقع يكفي تغيير سطر واحد فيه:
     target = nl === 1 ? maxW + 1 : Math.min(maxW, total / nl * 1.08)   ←   target = maxW + 1
   وهنا للمعاينة فقط: يُبلَّغ السكربت بأن القول أطول قليلًا من سطر واحد، فيملأ السطر الأول ثم ينزل الباقي. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var said = document.querySelector('#said [data-gd]');
  if (!said) return;
  var quotes = [].map.call(said.querySelectorAll('.gd-sr li'), function (li) { var q = (li.getAttribute('data-q') || '').trim(); return /^[«"“]/.test(q) ? q : '«' + q + '»'; });
  var main = said.querySelector('.gd-main');
  var real = CanvasRenderingContext2D.prototype.measureText;
  CanvasRenderingContext2D.prototype.measureText = function (t) {
    var m = real.call(this, t);
    if (quotes.indexOf(t) < 0 || !main) return m;
    var maxW = main.getBoundingClientRect().width - 36;
    if (m.width > maxW && m.width < 2 * maxW) return { width: 1.9 * maxW };
    return m;
  };
})();

/* منجزون في نفس المجال: المجال كلمتان على الأكثر، والاسم في سطر واحد يصغر خطه إن طال (الشريط يتحرك ويكرر بطاقاته) */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  function trim() {
    document.querySelectorAll('section.gray .rel .rel-card').forEach(function (c) {
      var s = c.querySelector('.x-pc-body small'), b = c.querySelector('.x-pc-body b');
      if (s && !s.__x) {
        s.textContent = s.textContent.trim().split(/\s+/).slice(0, 2).join(' '); s.__x = 1;   // «القصة القصيرة والرواية» ← «القصة القصيرة»
      }
      if (b && !b.__x) {
        var size = parseFloat(getComputedStyle(b).fontSize);
        while (b.scrollWidth > b.clientWidth + 1 && size > 7.5) { size -= .5; b.style.setProperty('font-size', size + 'px', 'important'); }
        b.__x = 1;
      }
    });
  }
  setTimeout(trim, 300); addEventListener('load', trim);
  var rel = document.querySelector('section.gray .rel');
  if (rel) new MutationObserver(function () { setTimeout(trim, 50); }).observe(rel, { childList: true, subtree: true });
})();

/* (٢٩ نوفمبر · مراجعة ١ #15) «منجزون في نفس المجال»: سحب بالإصبع + تقدّم هادئ كل ٣ ثوانٍ يتوقف عند اللمس ويعود بعده */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var tries = 0;
  (function wait() {
    var rel = document.querySelector('.rel');
    if (!rel || !rel.querySelector('.rel-card')) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (rel.classList.contains('x-swipe')) return;
    rel.classList.add('x-swipe'); rel.classList.remove('rel-moving');
    var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, hold = 0, tm = null;
    var step = function () {
      if (RM || Date.now() < hold || !rel.isConnected) return;
      var card = rel.querySelector('.rel-card'), w = card ? card.getBoundingClientRect().width + 10 : 140;
      var max = rel.scrollWidth - rel.clientWidth, cur = Math.abs(rel.scrollLeft);
      if (cur >= max - 4) rel.scrollTo({ left: 0, behavior: 'smooth' }); else rel.scrollBy({ left: getComputedStyle(rel).direction === 'rtl' ? -w : w, behavior: 'smooth' });
    };
    var pause = function () { hold = Date.now() + 5000; };
    rel.addEventListener('touchstart', pause, { passive: true });
    rel.addEventListener('scroll', function () { if (Date.now() < hold) pause(); }, { passive: true });
    new IntersectionObserver(function (es) { clearInterval(tm); if (es[0].isIntersecting) tm = setInterval(step, 3000); }, { threshold: .4 }).observe(rel);
  })();
})();

}
