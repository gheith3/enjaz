/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — صفحة «إنجازات المؤسسة» (‎/organizations/<المؤسسة>/achievements) للوزارات والمؤسسات (غير الجامعات).
   فلتران فوق الإنجازات:
   ١) النوع: الكل · إنجازات المؤسسة · إنجازات الأفراد (إنجاز المؤسسة: صاحبه المؤسسة نفسها، وغيره إنجاز فرد).
   ٢) الفترة: «من سنة … إلى سنة» بقائمتين منسدلتين (من أقدم سنة في الإنجازات إلى اليوم)، و«الكل» يعيدها.
   الفلترة في الصفحة نفسها بلا تحميل، والعدد يتحدث، وإن لم يبقَ شيء تظهر رسالة.
   عند النقل إلى الموقع: يصبح الفلتران جزءًا من مكوّن Livewire (نوع صاحب الإنجاز في قاعدة البيانات بدل التخمين من الاسم). */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var ar = function (x) { return String(x).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var en = function (s) { return String(s).replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }); };
  var plural = function (n) { return n === 1 ? 'إنجاز واحد' : n === 2 ? 'إنجازان' : n <= 10 ? ar(n) + ' إنجازات' : ar(n) + ' إنجازًا'; };
  var tries = 0;
  (function wait() {
    var cards = [].slice.call(document.querySelectorAll('main a[href*="/achievements/"]')).filter(function (a) { return a.querySelector('img') && a.querySelector('b'); });
    if (!cards.length) { if (tries++ < 60) setTimeout(wait, 150); return; }
    var grid = cards[0].parentElement;
    if (grid.previousElementSibling && grid.previousElementSibling.classList.contains('x-af')) return;
    var org = (document.querySelector('main h1') || {}).textContent || '';
    org = org.replace(/^\s*إنجازات\s*/, '').trim();
    var D = cards.map(function (a) {
      var sm = (a.querySelector('small') || {}).textContent || '', who = sm.split('·')[0].trim(), y = +(en(sm).match(/(\d{4})(?!.*\d{4})/) || [])[1] || 0;
      var isOrg = !who || who === org || /^(وزارة|هيئة|المؤسسة|الوزارة)/.test(who);
      return { a: a, y: y, t: isOrg ? 'org' : 'ind' };
    });
    var now = new Date().getFullYear(), decs = {};
    D.forEach(function (d) { if (!d.y) return; var k = Math.floor(d.y / 10) * 10; decs[k] = (decs[k] || 0) + 1; });
    var keys = Object.keys(decs).map(Number).sort(function (a, b) { return b - a; });
    var cnt = function (f) { return D.filter(f).length; };
    var ys = D.map(function (d) { return d.y; }).filter(Boolean), ymin = Math.min.apply(null, ys), ymax = Math.max(Math.max.apply(null, ys), now);
    var yopts = function (sel) { var o = ''; for (var y = ymax; y >= ymin; y--) o += '<option value="' + y + '"' + (y === sel ? ' selected' : '') + '>' + ar(y) + '</option>'; return o; };
    var bar = document.createElement('div'); bar.className = 'x-af';
    bar.innerHTML =
      '<div class="x-af-type" role="group" aria-label="صاحب الإنجاز">' +
        '<button type="button" data-t="" class="on"><b>الكل</b><small>' + ar(D.length) + '</small></button>' +
        '<button type="button" data-t="org"><b>إنجازات المؤسسة</b><small>' + ar(cnt(function (d) { return d.t === 'org'; })) + '</small></button>' +
        '<button type="button" data-t="ind"><b>إنجازات الأفراد</b><small>' + ar(cnt(function (d) { return d.t === 'ind'; })) + '</small></button></div>' +
      '<div class="x-af-per" role="group" aria-label="الفترة الزمنية"><span>الفترة من</span><select data-f aria-label="من سنة">' + yopts(ymin) + '</select><span>إلى</span><select data-to aria-label="إلى سنة">' + yopts(ymax) + '</select>' +
        '<button type="button" class="x-af-reset" hidden>الكل</button></div>' +
      '<p class="x-af-n" aria-live="polite"></p>';
    grid.before(bar);
    var empty = document.createElement('p'); empty.className = 'x-af-empty'; empty.textContent = 'لا توجد إنجازات بهذا الاختيار.'; grid.after(empty);
    var st = { t: '', f: ymin, to: ymax };
    var apply = function () {
      var shown = 0, lo = Math.min(st.f, st.to), hi = Math.max(st.f, st.to);
      D.forEach(function (d) { var ok = (!st.t || d.t === st.t) && (!d.y || (d.y >= lo && d.y <= hi)); d.a.classList.toggle('x-hide', !ok); if (ok) shown++; });
      bar.querySelector('.x-af-n').textContent = plural(shown);
      empty.hidden = shown > 0;
      bar.querySelector('.x-af-reset').hidden = lo === ymin && hi === ymax;
    };
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-t')) { st.t = b.getAttribute('data-t'); bar.querySelectorAll('[data-t]').forEach(function (x) { x.classList.toggle('on', x === b); }); }
      if (b.classList.contains('x-af-reset')) { st.f = ymin; st.to = ymax; bar.querySelector('[data-f]').value = ymin; bar.querySelector('[data-to]').value = ymax; }
      apply();
    });
    bar.addEventListener('change', function (e) {
      if (e.target.hasAttribute('data-f')) st.f = +e.target.value;
      if (e.target.hasAttribute('data-to')) st.to = +e.target.value;
      apply();
    });
    apply();
  })();
})();

}
