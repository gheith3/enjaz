/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* جامعة صحار — للكمبيوتر فقط. ملف مولَّد: عدّل «من الهاتف.txt» و«كمبيوتر.js» ثم شغّل «نقل من الهاتف.py». */
/* ← من الهاتف: صفحات الجامعات (مشترك)/touches.js 2–143 */
(function () {
  var page = document.querySelector('.u-page');
  if (!page) return;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var slug = (document.querySelector('[data-org]') || page).getAttribute('data-org') || '';

  /* ---- ١) النبذة ومستطيل بجانبها: التصنيف (قابوس، صحار، ظفار)، أو الفروع (التقنية، والفروع يمينًا)، أو المراكز ---- */
  (function about() {
    var sec = $('#u-about'), body = sec && sec.querySelector(':scope > div');
    if (!body) return;
    var ranks = $('#u-ranks'), branches = $('.u-br', body), centers = $('.u-ctr', body), side = null, sideFirst = false;
    if (branches) { side = branches; sideFirst = true; }
    else if (ranks) {
      side = el('div', 'x-rank');
      var h = ranks.querySelector('.u-h');
      side.appendChild(el('b', 'x-side-h', h ? h.textContent : 'التصنيف'));
      side.appendChild(ranks.querySelector('.uk'));
      ranks.hidden = true;
    } else if (centers) side = centers;
    if (!side) return;
    var pair = el('div', 'x-pair' + (sideFirst ? ' x-side-first' : ''));
    var main = el('div', 'x-about');
    [].slice.call(body.childNodes).forEach(function (n) { if (n !== side) main.appendChild(n); });
    var sideBox = el('div', 'x-side'); sideBox.appendChild(side);
    if (sideFirst) { pair.appendChild(sideBox); pair.appendChild(main); } else { pair.appendChild(main); pair.appendChild(sideBox); }
    body.appendChild(pair);
    // النص الطويل: يُطوى إلى ارتفاع المستطيل المقابل، و«اقرأ المزيد» يفتحه
    requestAnimationFrame(function () {
      var limit = Math.max(260, sideBox.offsetHeight);
      if (main.scrollHeight <= limit + 40) return;
      main.style.setProperty('--x-h', limit + 'px'); main.classList.add('x-fold');
      var more = el('button', 'x-more', 'اقرأ المزيد'); more.type = 'button';
      more.addEventListener('click', function () { var open = main.classList.toggle('x-open'); more.textContent = open ? 'إخفاء' : 'اقرأ المزيد'; });
      main.appendChild(more);
    });
  })();

  /* ---- ٢) الرؤساء: منصّة مثل «من تعاقبوا على قيادتها» — الرئيس في دائرة ضوء ومعلوماته، والصور كلها في سطر واحد تحتها ---- */
  (function presidents() {
    var sec = $('#u-pres'), rail = sec && $('.up-rail[data-u-pres]', sec);
    if (!rail) return;
    var cards = $$('.up-card', rail);
    if (cards.length < 2) return;
    var data = cards.map(function (c) {
      var img = c.querySelector('.up-ph img'), txt = function (s) { var e = c.querySelector(s); return e ? e.textContent.trim() : ''; };
      var y = txt('.up-y').match(/\d{4}/);
      return { img: img ? img.getAttribute('src') : '', alt: img ? img.alt : '', k: txt('.up-k'), t: txt('.up-t'), n: txt('.up-n'), y: txt('.up-y'), d: txt('.up-d'), note: txt('.up-note'), from: y ? y[0] : '', now: c.classList.contains('is-now') };
    });
    var box = el('div', 'x-ps');
    var stage = el('div', 'x-ps-stage');
    stage.innerHTML = '<span class="x-ps-year" aria-hidden="true"></span><div class="x-ps-photo"><span class="x-ps-ring"></span><span class="x-ps-pic"><img alt=""></span></div>' +
      '<div class="x-ps-info"><span class="x-ps-no"></span><small class="x-ps-k"></small><small class="x-ps-t"></small><b class="x-ps-n"></b><span class="x-ps-y"></span><span class="x-ps-d"></span><small class="x-ps-note"></small></div>';
    var track = el('div', 'x-ps-track'); track.setAttribute('role', 'tablist'); track.style.setProperty('--n', data.length);
    track.appendChild(el('span', 'x-ps-line', '<i></i>'));
    data.forEach(function (p, i) {
      var b = el('button', 'x-ps-dot', '<span class="x-ps-face">' + (p.img ? '<img src="' + p.img + '" alt="" loading="lazy">' : '') + '</span><small>' + p.from + '</small>');
      b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-label', p.n);
      b.addEventListener('click', function () { stop(); show(i); });
      track.appendChild(b);
    });
    box.appendChild(stage); box.appendChild(track);
    rail.parentNode.insertBefore(box, rail);
    sec.classList.add('x-ps-on');
    var ar = function (s) { return String(s).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
    var cur = -1, timer = null;
    function show(i) {
      if (i === cur) return; cur = i;
      var p = data[i];
      stage.classList.remove('x-in'); void stage.offsetWidth;
      $('.x-ps-pic img', stage).src = p.img; $('.x-ps-pic img', stage).alt = p.alt;
      $('.x-ps-no', stage).textContent = ar((i + 1 < 10 ? '0' : '') + (i + 1)) + ' / ' + ar((data.length < 10 ? '0' : '') + data.length);
      $('.x-ps-k', stage).textContent = p.k; $('.x-ps-t', stage).textContent = p.t; $('.x-ps-n', stage).textContent = p.n;
      $('.x-ps-y', stage).textContent = p.y; $('.x-ps-d', stage).textContent = p.d; $('.x-ps-note', stage).textContent = p.note;
      $('.x-ps-year', stage).textContent = p.from;
      fitName();
      stage.classList.toggle('is-now', p.now);
      stage.classList.add('x-in');
      $$('.x-ps-dot', track).forEach(function (b, k) { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); b.setAttribute('aria-selected', String(k === i)); });
      track.style.setProperty('--p', data.length > 1 ? i / (data.length - 1) : 0);
    }
    function stop() { clearInterval(timer); timer = null; }
    // الاسم في سطر واحد دائمًا: يصغر خطه إن طال
    function fitName() {
      var n = $('.x-ps-n', stage); if (!n) return;
      n.style.removeProperty('font-size');
      var size = parseFloat(getComputedStyle(n).fontSize);
      while (n.scrollWidth > n.clientWidth + 1 && size > 11) { size -= .5; n.style.fontSize = size + 'px'; }
    }
    // تبدأ بالرئيس الأول، وحين تصل إليها الصفحة تمر على الرؤساء واحدًا واحدًا حتى الحالي ثم تتوقف (مثل «من تعاقبوا»)
    var last = data.findIndex(function (p) { return p.now; }); if (last < 0) last = data.length - 1;
    show(RM ? last : 0);
    if (!RM && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; io.disconnect();
        timer = setInterval(function () { if (cur >= last) return stop(); show(cur + 1); }, 2600);
      }, { threshold: .45 });
      io.observe(box);
    }
  })();

  /* ---- ٣) الكليات: تصميم متحرك — شعار الجامعة في المركز، وخيوط ذهبية تُرسم منه إلى كل كلية ---- */
  (function colleges() {
    var sec = $('#u-colleges');
    if (!sec) return;
    if ($('.ug', sec)) return;                                  // «كيف نمت كلياتها»: يخفيه مجلد الجامعة
    var groups = $$('.uu > li', sec);
    groups.forEach(function (li) {
      var label = (li.querySelector('.uu-l') || {}).textContent || '';
      if (/المؤهلات|التخصصات/.test(label)) li.hidden = true;   // تُحذف على الهاتف
    });
    var col = groups.find(function (li) { return /^\s*الكليات/.test((li.querySelector('.uu-l') || {}).textContent || ''); });
    if (!col) return;
    var names = $$('.uu-list > span', col).map(function (s) { return s.textContent.trim(); });
    if (!names.length) return;
    var logo = $('.uh-emb img');
    var cm = el('div', 'x-cm');
    cm.innerHTML = '<svg class="x-cm-lines" aria-hidden="true"></svg><div class="x-cm-core"><span class="x-cm-orb"><i></i><i></i>' +
      (logo ? '<img src="' + logo.getAttribute('src') + '" alt="">' : '') + '</span><b>' + names.length.toLocaleString('ar-EG') + '</b><small>' + (names.length > 10 ? 'كلية' : 'كليات') + '</small></div>' +
      '<ol class="x-cm-grid">' + names.map(function (n, i) { return '<li style="--i:' + i + '"><span class="x-cm-no">' + (i + 1).toLocaleString('ar-EG') + '</span><b>' + n + '</b></li>'; }).join('') + '</ol>';
    col.hidden = true;
    var list = $('.uu', sec); list.parentNode.insertBefore(cm, list);
    var svg = $('.x-cm-lines', cm), core = $('.x-cm-core', cm);
    function draw() {
      var r = cm.getBoundingClientRect(), c = core.getBoundingClientRect(), cx = c.left + c.width / 2 - r.left, cy = c.bottom - r.top - 4;
      svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
      svg.innerHTML = $$('.x-cm-grid > li', cm).map(function (li, i) {
        var q = li.getBoundingClientRect(), x = q.left + q.width / 2 - r.left, y = q.top - r.top + 2, my = (cy + y) / 2;
        var d = 'M' + cx + ' ' + cy + ' C' + cx + ' ' + my + ' ' + x + ' ' + my + ' ' + x + ' ' + y;
        return '<path class="x-cm-path" style="--i:' + i + '" pathLength="1" d="' + d + '"/><path class="x-cm-run" style="--i:' + i + '" pathLength="1" d="' + d + '"/>';
      }).join('');
    }
    requestAnimationFrame(draw);
    var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(draw, 150); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { draw(); cm.classList.add('x-go'); io.disconnect(); } }, { threshold: .3 });
      io.observe(cm);
    } else cm.classList.add('x-go');
  })();
})();

/* ← من الهاتف: جامعة صحار/touches.js 1–101 */
/* تعديلات الموبايل فقط — جامعة صحار.
   «عن الجامعة»: إنفوجرافيك «اليوبيل الفضي»: الأولى بين الجامعات الخاصة، حلقة فضية تُرسم حول ٢٥ عامًا، الافتتاح، الكليات الست، الدرجات.
   «محطات»: «لوحة المطار»: السنة على بطاقات تنقلب، والعنوان تحتها، وسطر السنوات للتنقل، وشريط وقت يملأ حتى المحطة التالية.
   عند النقل إلى الموقع: تصبح الحقائق والصياغات حقولًا في لوحة التحكم. */
(function () {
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

/* ===== تنسيق الكمبيوتر (فوق المنقول) ===== */
/* (٢٩ نوفمبر) «مراكز وكراسٍ بحثية» في السطر الأول مع «عن الجامعة» ومستطيلها: ثلاثة مستطيلات */
(function () {
  var tries = 0;
  (function wait() {
    var pair = document.querySelector('#u-about .x-pair'), ctr = document.querySelector('#u-about .u-ctr');
    if (!pair || !ctr || !pair.querySelector('.x-about')) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (pair.contains(ctr)) return;
    pair.appendChild(ctr); pair.classList.add('xd-three');
  })();
})();

/* (٣٠ نوفمبر) «محطات»: التنقل بين المحطات أسرع بثانية (٣٫٥ ثانية بدل ٤٫٥؛ المؤقّت الوحيد بهذه المدة في الصفحة) */
(function () {
  var si = window.setInterval;
  window.setInterval = function (fn, ms) { if (ms === 4500) ms = 3500; return si.apply(window, [fn, ms].concat([].slice.call(arguments, 2))); };
})();

/* (٣٠ نوفمبر) «محطات»: صورة لكل تاريخ يسار المستطيل، تتبدل مع المحطة. الصور مؤقتة (أول صورة في «ذاكرة الجامعة»): ضع رابط صورة كل محطة في IMGS
   بالترتيب (٢٠٠١، ٢٠٠٧، ٢٠٠٨، ٢٠٢٤، ٢٠٢٥، ٢٠٢٦، ٢٠٢٦) */
(function () {
  var IMGS = [];
  var tries = 0;
  (function wait() {
    var box = document.querySelector('#u-ms .x-sf'), board = box && box.querySelector('.x-sf-board'), yb = box && box.querySelectorAll('.x-sf-years button');
    if (!board || !yb.length) { if (tries++ < 120) setTimeout(wait, 150); return; }
    if (board.querySelector('.xd-sf-ph')) return;
    var heroImg = document.querySelector('#u-lib img') || document.querySelector('.u-hero img');
    var TMP = heroImg ? (heroImg.currentSrc || heroImg.src) : '';
    var ph = document.createElement('figure'); ph.className = 'xd-sf-ph'; ph.setAttribute('aria-hidden', 'true');
    ph.innerHTML = '<img alt="" class="on"><img alt="">'; board.appendChild(ph);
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
