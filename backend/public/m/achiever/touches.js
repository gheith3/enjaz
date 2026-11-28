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
