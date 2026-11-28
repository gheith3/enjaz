/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — جامعة نزوى.
   «عن الجامعة»: إنفوجرافيك «صفحات التقويم»: ورقتا تقويم ليومي الإنشاء وأول دفعة، ونمو التخصصات من ٣٠ إلى ١١٠، والانتقال من بركة الموز إلى فرق.
   «محطات»: «ألبوم الصور»: صور المحطات بطاقات مكدّسة بإطار أبيض، تنقلب الأولى إلى الخلف فتظهر التالية. الصور من مكتبة الجامعة.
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

  about('x-nz',
    '<span class="x-nz-top">أول مؤسسة أهلية ذات نفع عام في عُمان</span>' +
    '<div class="x-nz-cal">' +
      '<div class="pg" style="--i:0"><i></i><b>٣</b><span>يناير ٢٠٠٤</span><small>قرار الإنشاء<br>١/٢٠٠٤</small></div>' +
      '<div class="pg" style="--i:1"><i></i><b>١٦</b><span>أكتوبر ٢٠٠٤</span><small>أول دفعة<br>من الطلبة</small></div></div>' +
    '<div class="x-nz-grow"><p>التخصصات</p>' +
      '<div><small>البداية</small><i><u style="--w:27%"></u></i><b>٣٠</b></div>' +
      '<div><small>اليوم</small><i><u style="--w:100%"></u></i><b data-n="110">٠</b></div>' +
      '<em>بكالوريوس · ماجستير · دكتوراه</em></div>' +
    '<div class="x-nz-mv"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg><b>بركة الموز</b><small>الحرم المبدئي</small></span>' +
      '<i aria-hidden="true"></i><span class="on"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2" fill="#fff"/></svg><b>فرق</b><small>الحرم الرئيس</small></span></div>',
    function (ig) { count(ig.querySelector('[data-n]'), 1500, 1300); });

  stations([
    { y: 2004, tag: 'الإنشاء', t: 'قرار الإنشاء', s: 'رقم ١/٢٠٠٤ في ٣ يناير', img: 'early-sign-2008' },
    { y: 2004, tag: 'البداية', t: 'أول دفعة من الطلبة', s: 'في الحرم المبدئي ببركة الموز (١٦ أكتوبر)', img: 'early-campus-2008' },
    { y: 2010, tag: 'الحرم الرئيس', t: 'مباني الحرم الرئيس', s: 'عقد المجموعة الأولى بـ٣٥٫٧ مليون ريال', img: 'yt:MWAxgZfFLzc' },
    { y: 2022, tag: 'التخريج', t: 'الدفعة الرابعة عشرة', s: 'تخريج ٢١٦٣ خريجًا وخريجة', img: 'grad-14' },
    { y: 2025, tag: 'التخريج', t: 'الدفعة الثامنة عشرة', s: 'تخريج ١٥٧٨ خريجًا وخريجة', img: 'grad-18-stage' }
  ], function (box, ST) {
    box.classList.add('x-pl');
    box.innerHTML = '<div class="x-pl-stack">' + ST.map(function (s, i) {
        return '<figure class="x-pl-card" data-i="' + i + '"><span class="x-pl-ph">' + (s.img ? '<img src="' + s.img + '" alt="" loading="lazy">' : '') + '<em>' + esc(s.tag) + '</em></span>' +
          '<figcaption><b>' + ar(s.y) + '</b><span><strong>' + esc(s.t) + '</strong><small>' + esc(s.s) + '</small></span></figcaption></figure>'; }).join('') + '</div>' +
      '<div class="x-pl-nav">' + ST.map(function (s, i) { return '<button type="button" aria-label="' + ar(s.y) + ' ' + esc(s.t) + '"></button>'; }).join('') + '</div>';
    var cards = [].slice.call(box.querySelectorAll('.x-pl-card')), dots = box.querySelectorAll('.x-pl-nav button'), cur = 0, timer, n = ST.length;
    function lay() { cards.forEach(function (c, k) { var d = (k - cur + n) % n; c.style.setProperty('--d', d); c.classList.toggle('top', d === 0); c.style.zIndex = n - d; }); dots.forEach(function (b, k) { b.classList.toggle('on', k === cur); }); }
    function go(i, dir) {
      if (i === cur) return; var old = cards[cur];
      old.classList.remove('out', 'outr'); void old.offsetWidth; old.classList.add(dir < 0 ? 'outr' : 'out');
      setTimeout(function () { old.classList.remove('out', 'outr'); }, 650);
      cur = i; setTimeout(lay, 260);
    }
    function next() { go((cur + 1) % n, 1); }
    function play() { clearInterval(timer); timer = setInterval(next, 4600); }
    dots.forEach(function (b, k) { b.addEventListener('click', function () { go(k, 1); play(); }); });
    var st = box.querySelector('.x-pl-stack'), x0 = null;
    st.addEventListener('click', function () { next(); play(); });
    st.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    st.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go(dx < 0 ? (cur + 1) % n : (cur - 1 + n) % n, dx < 0 ? 1 : -1); play(); } }, { passive: true });
    lay();
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { box.classList.add('go'); play(); } else clearInterval(timer); }, { threshold: .4 }); io.observe(box);
  });
})();

}
