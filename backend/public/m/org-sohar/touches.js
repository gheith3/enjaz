/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — جامعة صحار.
   «عن الجامعة»: إنفوجرافيك «اليوبيل الفضي»: الأولى بين الجامعات الخاصة، حلقة فضية تُرسم حول ٢٥ عامًا، الافتتاح، الكليات الست، الدرجات.
   «محطات»: «لوحة المطار»: السنة على بطاقات تنقلب، والعنوان تحتها، وسطر السنوات للتنقل، وشريط وقت يملأ حتى المحطة التالية.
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

  about('x-so',
    '<div class="x-so-top"><span class="x-so-medal">١</span><span><b>أول جامعة خاصة في عُمان</b><small>والثانية بعد جامعة السلطان قابوس</small></span></div>' +
    '<div class="x-so-jub"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="xSoSil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F7F8"/><stop offset=".5" stop-color="#A9B6BA"/><stop offset="1" stop-color="#E3E9EA"/></linearGradient></defs>' +
      '<circle class="bg" cx="50" cy="50" r="44"/><circle class="fg" cx="50" cy="50" r="44" pathLength="1"/></svg>' +
      '<div><b data-n="25">٠</b><small>عامًا</small></div></div>' +
    '<p class="x-so-cap"><b>اليوبيل الفضي</b> ٢٠٢٦</p>' +
    '<div class="x-so-row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg><span>فتحت أبوابها <b>سبتمبر ٢٠٠١</b> في صحار</span></div>' +
    '<div class="x-so-col"><i>' + Array(7).join('<u></u>') + '</i><span><b>٦</b> كليات</span></div>' +
    '<ol class="x-so-deg"><li>دبلوم</li><li>بكالوريوس</li><li>ماجستير</li><li class="dr">دكتوراه<small>أول دفعة ٢٠٢٥</small></li></ol>',
    function (ig) { count(ig.querySelector('[data-n]'), 300, 1500); });

  stations([
    { y: 2001, tag: 'الافتتاح', t: 'افتتاح الجامعة', s: 'في سبتمبر، أول جامعة خاصة في عُمان' },
    { y: 2007, tag: 'القيادة', t: 'أول رئيس عُماني', s: 'د. عبود بن حامد الصوافي' },
    { y: 2008, tag: 'الحرم', t: 'الحرم الجامعي الجديد', s: 'تكليف تصميمه' },
    { y: 2024, tag: 'التصنيف', t: 'تصنيف QS العالمي', s: 'أول دخول للجامعة' },
    { y: 2025, tag: 'الدكتوراه', t: 'أول دفعة دكتوراه', s: 'تخريج أول دفعة من طلبة الدكتوراه' },
    { y: 2026, tag: 'الاعتماد', t: 'إعادة الاعتماد المؤسسي', s: 'من الهيئة العُمانية للاعتماد الأكاديمي (مارس)' },
    { y: 2026, tag: '٢٥ عامًا', t: 'اليوبيل الفضي', s: 'والمركز ٦٥ عربيًا في تصنيف QS ٢٠٢٧' }
  ], function (box, ST) {
    box.classList.add('x-sf');
    box.innerHTML = '<div class="x-sf-board"><span class="x-sf-tag"></span><div class="x-sf-yr" dir="ltr">' + Array(5).join('<span class="fl"><b></b></span>') + '</div>' +
      '<h3 class="x-sf-t"></h3><p class="x-sf-s"></p><i class="x-sf-time"><i></i></i></div>' +
      '<div class="x-sf-years" role="tablist">' + ST.map(function (s, i) { return '<button type="button" role="tab" aria-label="' + ar(s.y) + ' ' + esc(s.t) + '">' + ar(s.y) + '</button>'; }).join('') + '</div>';
    var $ = function (q) { return box.querySelector(q); }, fl = box.querySelectorAll('.fl'), yb = box.querySelectorAll('.x-sf-years button'), cur = -1, timer;
    function go(i) {
      if (i === cur) return; var prev = cur; cur = i; var s = ST[i], ys = ar(s.y);
      fl.forEach(function (c, k) {
        var b = c.firstChild, d = ys[k];
        if (b.textContent === d && prev >= 0) return;
        setTimeout(function () { c.classList.remove('f'); void c.offsetWidth; c.classList.add('f'); setTimeout(function () { b.textContent = d; }, 160); }, k * 90);
      });
      var tg = $('.x-sf-tag'); tg.textContent = s.tag; tg.hidden = !s.tag;
      var t = $('.x-sf-t'), p = $('.x-sf-s'); t.classList.remove('in'); p.classList.remove('in'); void t.offsetWidth;
      t.textContent = s.t; p.textContent = s.s; t.classList.add('in'); p.classList.add('in');
      yb.forEach(function (b, k) { b.classList.toggle('on', k === i); b.classList.toggle('past', k < i); b.setAttribute('aria-selected', k === i); });
      var tm = $('.x-sf-time i'); tm.classList.remove('run'); void tm.offsetWidth; if (box.classList.contains('go')) tm.classList.add('run');
    }
    function play() { clearInterval(timer); var tm = $('.x-sf-time i'); tm.classList.remove('run'); void tm.offsetWidth; tm.classList.add('run'); timer = setInterval(function () { go((cur + 1) % ST.length); }, 4500); }
    yb.forEach(function (b, k) { b.addEventListener('click', function () { go(k); play(); }); });
    var x0 = null, bd = $('.x-sf-board');
    bd.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    bd.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go((cur + (dx < 0 ? 1 : -1) + ST.length) % ST.length); play(); } }, { passive: true });
    go(0);
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { box.classList.add('go'); play(); } else clearInterval(timer); }, { threshold: .4 }); io.observe(box);
  });
})();

/* ٣٠ نوفمبر ٢٠٢٦ — «محطات» (الهاتف، كالكمبيوتر): التاريخ المتغيّر وعنوانه يمينًا، وصورة المحطة يسارًا في إطار ذهبي تتبدل مع المحطة.
   الصور مؤقتة (أول صورة في «ذاكرة الجامعة») حتى تُحدَّد صورة لكل محطة: ضع روابطها في IMGS بالترتيب (٢٠٠١، ٢٠٠٧، ٢٠٠٨، ٢٠٢٤، ٢٠٢٥، ٢٠٢٦، ٢٠٢٦) */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var IMGS = [];
  var tries = 0;
  (function wait() {
    var box = document.querySelector('#u-ms .x-sf'), board = box && box.querySelector('.x-sf-board'), yb = box && box.querySelectorAll('.x-sf-years button');
    if (!board || !yb.length) { if (tries++ < 120) setTimeout(wait, 150); return; }
    if (board.querySelector('.xm-sf-ph')) return;
    var heroImg = document.querySelector('#u-lib img') || document.querySelector('.u-hero img');
    var TMP = heroImg ? (heroImg.currentSrc || heroImg.src) : '';
    var ph = document.createElement('figure'); ph.className = 'xm-sf-ph'; ph.setAttribute('aria-hidden', 'true');
    ph.innerHTML = '<img alt="" class="on"><img alt="">'; board.appendChild(ph); board.classList.add('xm-sf-split');
    var im = ph.querySelectorAll('img'), shown = -1, front = 0;
    function sync() {
      var i = [].findIndex.call(yb, function (b) { return b.classList.contains('on'); }); if (i < 0) i = 0;
      if (i === shown) return; shown = i;
      var src = IMGS[i] || TMP, next = im[1 - front];
      if (!src || im[front].getAttribute('src') === src) { if (!im[front].getAttribute('src') && src) im[front].src = src; return; }
      next.src = src; next.classList.add('on'); im[front].classList.remove('on'); front = 1 - front;
    }
    im[0].src = IMGS[0] || TMP; shown = 0;
    new MutationObserver(sync).observe(box.querySelector('.x-sf-years'), { subtree: true, attributes: true, attributeFilter: ['class'] });
    sync();
  })();
})();

}
