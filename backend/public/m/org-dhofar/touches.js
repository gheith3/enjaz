/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — جامعة ظفار.
   «عن الجامعة»: إنفوجرافيك «الحرم والاعتماد»: الوحيدة في ظفار، مخطط حرم يُرسم ومساحته ٤٥٠ ألف م²، عشرة طلاب يضيئون (١٠ آلاف طالب)، ختم الاعتماد ٢٠١٨.
   «محطات»: «الطريق»: صورة الحرم في الأعلى، ثم طريق متعرّج تتناوب المحطات على جانبيه وتظهر واحدة بعد الأخرى مع النزول.
   عند النقل إلى الموقع: تصبح الحقائق والصياغات حقولًا في لوحة التحكم. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var onView = function (el, fn, th) { if (!('IntersectionObserver' in window)) return fn(); var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { fn(); io.disconnect(); } }, { threshold: th || .3 }); io.observe(el); };
  var count = function (n, delay, dur) { var to = +n.dataset.n, t0 = null; setTimeout(function () { (function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / (dur || 1200)); n.textContent = ar(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); })(performance.now()); }, delay || 0); };
  // «عن الجامعة»: الإنفوجرافيك في مستطيل النبذة بارتفاع المستطيل المقابل، و«الموقع الرسمي» إلى جانب العنوان
  function about(cls, html, go) {
    var tries = 0;
    (function wait() {
      var box = document.querySelector('#u-about .x-about'), side = document.querySelector('#u-about .x-side');
      if (!box || !side) { if (tries++ < 60) setTimeout(wait, 120); return; }
      if (box.querySelector('.' + cls)) return;
      box.classList.remove('x-fold', 'x-open'); box.classList.add('x-uni-on');
      var ig = document.createElement('div'); ig.className = 'x-uni ' + cls; ig.innerHTML = html;
      var site = box.querySelector('.u-site'); box.insertBefore(ig, site || null);
      // «مراكز وكراسٍ بحثية» إن كانت داخل مستطيل النبذة (صحار وظفار): تنتقل تحت المستطيلين بعرض الصفحة
      var ctr = box.querySelector('.u-ctr'), pair = box.closest('.x-pair');
      if (ctr && pair) { ctr.classList.add('x-ctr-out'); pair.after(ctr); }
      var h = document.querySelector('#u-about .u-h');
      if (site && h && !document.querySelector('#u-about .x-site')) {
        var row = document.createElement('div'); row.className = 'x-h-row'; h.parentNode.insertBefore(row, h); row.appendChild(h);
        var a = document.createElement('a'); a.className = 'x-site'; a.href = site.href; a.target = '_blank'; a.rel = 'noopener';
        a.innerHTML = '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg></i>الموقع الرسمي';
        row.appendChild(a);
      }
      var fit = function () { box.style.height = side.offsetHeight + 'px'; };
      fit(); addEventListener('resize', fit); setTimeout(fit, 700);
      onView(box, function () { ig.classList.add('go'); go && go(ig); });
    })();
  }
  // «محطات»: البيانات من القائمة نفسها (السنة والنص)، والصياغة الأقصر من META بالترتيب إن تطابقت السنة
  function stations(META, build) {
    var tries = 0;
    (function wait() {
      var sec = document.querySelector('.u-page #u-ms'), um = sec && sec.querySelector('.um');
      if (!um) { if (tries++ < 60) setTimeout(wait, 150); return; }
      if (sec.querySelector('.x-ms')) return;
      var ST = [].map.call(um.querySelectorAll('li'), function (li, i) {
        var y = +li.querySelector('span').textContent.trim(), raw = li.querySelector('b').textContent.trim().replace(/\d+/g, function (d) { return ar(d); });
        var m = META[i] && META[i].y === y ? META[i] : {};
        return { y: y, t: m.t || raw, s: m.t ? m.s : '', tag: m.tag || '', img: m.img || '' };
      });
      var lib = (window.INJAZ_LIBRARY && window.INJAZ_LIBRARY.photos) || [];
      ST.forEach(function (s) { if (/^yt:/.test(s.img)) s.img = 'https://i.ytimg.com/vi/' + s.img.slice(3) + '/hqdefault.jpg'; else if (s.img) { var p = lib.filter(function (x) { return (x.src || '').indexOf(s.img) >= 0; })[0]; s.img = p ? p.src : ''; } });
      var box = document.createElement('div'); box.className = 'x-ms'; um.after(box);
      build(box, ST);
    })();
  }

  var man = '<svg viewBox="0 0 12 20" fill="currentColor"><circle cx="6" cy="3.4" r="3"/><path d="M1.5 9.5a4.5 4.5 0 0 1 9 0V20h-9z"/></svg>';
  about('x-dh',
    '<div class="x-dh-top"><b>الوحيدة في ظفار</b><small>التي تطرح الدبلوم والبكالوريوس والدراسات العليا</small></div>' +
    '<div class="x-dh-plan"><svg viewBox="0 0 160 70" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M4 66V20h20v-8h14v8h28V8l14-6 14 6v12h28v-8h14v8h20v46z"/>' +
      '<path pathLength="1" class="ar" d="M30 66V48a8 8 0 0 1 16 0v18M72 66V44a8 8 0 0 1 16 0v22M114 66V48a8 8 0 0 1 16 0v18"/></svg>' +
      '<div><b><span data-n="450">٠</span> ألف م²</b><small>عمارة عُمانية تقليدية وحديثة</small></div></div>' +
    '<div class="x-dh-cap"><i>' + Array(11).join('<u>' + man + '</u>') + '</i><small>يتسع لـ <b>١٠ آلاف</b> طالب</small></div>' +
    '<div class="x-dh-seal"><span class="sl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8l7.5 3v6c0 4.6-3.2 8-7.5 9.4C7.7 19.8 4.5 16.4 4.5 11.8v-6z"/><path d="M8.6 12l2.4 2.4 4.4-4.6"/></svg></span>' +
      '<span><b>٢٠١٨</b>أول جامعة خاصة عُمانية تنال الاعتماد المؤسسي</span></div>' +
    '<div class="x-dh-foot"><span>منذ ٢٠٠٤</span><span>صلالة</span><span>غير ربحية</span></div>',
    function (ig) { count(ig.querySelector('[data-n]'), 500, 1400); });

  stations([
    { y: 2004, t: 'قرار الإنشاء ٥/٢٠٠٤', s: 'في يناير، وبدء الدراسة في سبتمبر' },
    { y: 2010, t: 'الحرم الجديد', s: 'الانتقال إليه في نوفمبر' },
    { y: 2018, t: 'الاعتماد المؤسسي', s: 'أول جامعة خاصة عُمانية تناله (ديسمبر)' },
    { y: 2021, t: 'رئيس الجامعة', s: 'أ.د. عامر بن علي الرواس (أكتوبر)' },
    { y: 2025, t: 'QS العالمي وكلية الطب', s: 'أول دخول للتصنيف، وتأسيس كلية الطب' },
    { y: 2026, t: 'كلية الطب عالميًا', s: 'إدراجها في الدليل العالمي لكليات الطب' },
    { y: 2026, t: 'تصنيف التايمز العالمي', s: 'الفئة ٦٠١–٦٥٠ في تصنيف ٢٠٢٧' }
  ], function (box, ST) {
    box.classList.add('x-zz');
    var lib = (window.INJAZ_LIBRARY && window.INJAZ_LIBRARY.photos) || [], ph = lib.filter(function (x) { return /campus-2015/.test(x.src || ''); })[0];
    box.innerHTML = (ph ? '<div class="x-zz-hero"><img src="' + ph.src + '" alt="" loading="lazy"><span><b>' + ar(ST[0].y) + ' ← ' + ar(ST[ST.length - 1].y) + '</b><small>من صلالة، مسيرة ' + ar(ST[ST.length - 1].y - ST[0].y) + ' عامًا</small></span></div>' : '') +
      '<ol class="x-zz-road">' + ST.map(function (s, i) { return '<li style="--i:' + i + '"><i>' + ar(s.y) + '</i><div><b>' + esc(s.t) + '</b>' + (s.s ? '<small>' + esc(s.s) + '</small>' : '') + '</div></li>'; }).join('') + '</ol>';
    box.querySelectorAll('.x-zz-road li').forEach(function (li) { onView(li, function () { li.classList.add('in'); }, .6); });
    onView(box.querySelector('.x-zz-road'), function () { box.classList.add('go'); }, .05);
  });
})();

}
