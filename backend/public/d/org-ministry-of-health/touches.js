/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* وزارة الصحة — للكمبيوتر فقط. ملف مولَّد: عدّل «من الهاتف.txt» و«كمبيوتر.js» ثم شغّل «نقل من الهاتف.py». */
/* ← من الهاتف: صفحات المؤسسات (مشترك)/touches.js 2–21 */
(function () {
  if (!document.querySelector('.op-page, body.op-page')) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---- ١) عن المؤسسة + بطاقتها متقابلتان: نص النبذة يخرج من العمود ليجاور البطاقة ---- */
  (function about() {
    var grid = $('.op-about-grid'), text = grid && $('.op-about-main > .op-text', grid), card = grid && $('.op-card', grid);
    if (!text || !card) return;
    text.classList.add('x-about-text');
    grid.insertBefore(text, card);
    requestAnimationFrame(function () {
      var limit = Math.max(280, card.offsetHeight);
      if (text.scrollHeight <= limit + 40) return;
      text.style.setProperty('--x-h', limit + 'px'); text.classList.add('x-fold');
      var more = document.createElement('button'); more.type = 'button'; more.className = 'x-more'; more.textContent = 'اقرأ المزيد';
      more.addEventListener('click', function () { var open = text.classList.toggle('x-open'); more.textContent = open ? 'إخفاء' : 'اقرأ المزيد'; });
      text.appendChild(more);
    });
  })();


/* ← من الهاتف: صفحات المؤسسات (مشترك)/touches.js 38–67 */
  /* ---- ٣) المحطات: لمس المحطة يُظهر تفاصيلها ---- */
  document.addEventListener('click', function (e) {
    var li = e.target.closest('.op-path li');
    if (!li || e.target.closest('a')) return;
    li.classList.toggle('x-open');
  });
})();


/* شعار رأس الصفحة بالنسبة الذهبية: الشعار المقسوم (الخنجر فوق والمسمى تحته) يُصغَّر ليتسع داخل البطاقة الموحّدة */
(function () {
  if (!document.querySelector('.op-page')) return;
  var tries = 0;
  (function wait() {
    var logo = document.querySelector('.op-head .op-logo.x-logo-v');
    if (!logo) { if (tries++ < 30) setTimeout(wait, 150); return; }
    if (!logo.querySelector('.x-lg-in')) { var w = document.createElement('div'); w.className = 'x-lg-in'; while (logo.firstChild) w.appendChild(logo.firstChild); logo.appendChild(w); }
    var inn = logo.querySelector('.x-lg-in');
    var fit = function () { inn.style.transform = ''; var cs = getComputedStyle(logo), aw = logo.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), ah = logo.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      var s = Math.min(1, aw / inn.offsetWidth, ah / inn.offsetHeight) * .94; inn.style.transform = 'scale(' + s + ')'; };
    fit(); setTimeout(fit, 500);
  })();
})();

/* (٢٧ نوفمبر) في صفحات الوزارات: عنوان القسم «كلمة الوزير» بدل «كلمة المسؤول» */
(function () {
  if (!document.querySelector('.op-page')) return;
  var h1 = document.querySelector('.op-head h1'), h2 = document.querySelector('#op-word h2, #o-word-h');
  if (h1 && h2 && /^\s*وزارة/.test(h1.textContent)) h2.textContent = 'كلمة الوزير';
})();

/* ← من الهاتف: وزارة الصحة/touches.js 4–76 */
(function () {
  if (!document.querySelector('.op-page')) return;
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var onView = function (el, fn, th) { if (!('IntersectionObserver' in window)) return fn(); var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { fn(); io.disconnect(); } }, { threshold: th || .3 }); io.observe(el); };
  var txt = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').replace('↗', '').trim() : ''; };
  // «عن المؤسسة»: الإنفوجرافيك بدل النص، في مستطيل النص نفسه وبارتفاع «بطاقة المؤسسة» المقابلة
  function about(cls, html, go) {
    var tries = 0;
    (function wait() {
      var box = document.querySelector('.op-about-grid > .x-about-text'), card = document.querySelector('.op-about-grid > .op-card');
      if (!box || !card) { if (tries++ < 60) setTimeout(wait, 120); return; }
      if (box.querySelector('.x-mi')) return;
      box.classList.remove('x-fold', 'x-open'); box.classList.add('x-mi-on');
      var ig = document.createElement('div'); ig.className = 'x-mi ' + cls; ig.innerHTML = html; box.appendChild(ig);
      var fit = function () { box.style.height = card.offsetHeight + 'px'; };
      fit(); addEventListener('resize', fit); setTimeout(fit, 700);
      onView(box, function () { ig.classList.add('go'); go && go(ig); });
    })();
  }
  // «المؤسسة في سطور»: البيانات من الصفحة نفسها (الأرقام، الرؤية والرسالة، الأولويات، المحطات)
  function story(build) {
    var tries = 0;
    (function wait() {
      var sb = document.querySelector('.op-story .op-story-box'), path = sb && sb.querySelector('.op-path li');
      if (!path) { if (tries++ < 60) setTimeout(wait, 150); return; }
      if (sb.querySelector('.x-sto')) return;
      var S = {
        stats: [].map.call(sb.querySelectorAll('.op-ribbon li'), function (li) { return { b: txt(li.querySelector('b')), s: txt(li.querySelector('span')) }; }),
        dir: [].map.call(sb.querySelectorAll('.op-direction article'), function (a) { return { k: txt(a.querySelector('span')), h: txt(a.querySelector('h3')), p: txt(a.querySelector('p')) }; }),
        goalsH: txt(sb.querySelector('.op-goals h3')), goals: [].map.call(sb.querySelectorAll('.op-goals li'), txt),
        pathH: txt(sb.querySelector('.op-path h3')),
        path: [].map.call(sb.querySelectorAll('.op-path li'), function (li) { var st = li.querySelector('.op-step'); return { y: txt(li.querySelector('.op-y')), b: txt(st && st.querySelector('b')), dec: txt(st && st.querySelector('.op-decree')), p: txt(st && st.querySelector('p')), now: li.classList.contains('is-now') }; })
      };
      var box = document.createElement('div'); box.className = 'x-sto'; sb.appendChild(box); sb.classList.add('x-sto-on');
      build(box, S);
    })();
  }

  /* «عن المؤسسة» (وزارة الصحة): «لوحة النبض»: شاشة مراقبة داكنة يُرسم عليها خط نبض أخضر مستمر وعنوانها «صحة رائدة مستدامة للجميع»،
     ثم الرؤية والرسالة والشعار كقراءات حيوية، وفي الأسفل قيم الوزارة السبع. المحتوى من موقع الوزارة الرسمي. */
  about('x-ecg',
    '<div class="mon"><svg class="pl" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 22h40l6-14 8 28 7-22 5 8h40l6-14 8 28 7-22 5 8h68"/></svg><b>صحة رائدة<br>مستدامة للجميع</b></div>' +
    '<ul class="vt">' +
      '<li style="--i:0"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10C19.5 15.4 12 20 12 20z"/></svg></i><span><small>الرؤية</small>عناية راقية وصحة مستدامة</span></li>' +
      '<li style="--i:1"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7.5 3v6c0 4.6-3.2 8-7.5 9.4C7.7 20 4.5 16.6 4.5 12V6z"/><path d="M8.6 12l2.4 2.4 4.4-4.6"/></svg></i><span><small>الرسالة</small>رعاية صحية عالية الجودة</span></li>' +
      '<li style="--i:2"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9.5" r="2.3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M14.5 19a4 4 0 0 1 6.5-3"/></svg></i><span><small>الشعار</small>الصحة للجميع وبالجميع</span></li></ul>' +
    '<div class="vl"><small>قيمنا</small><p><u>المهنية</u><u>الرحمة</u><u>الجودة</u><u>النزاهة</u><u>الشفافية</u><u>العدالة</u><u>التركيز على المريض</u></p></div>');

  /* «المؤسسة في سطور» (وزارة الصحة): «خط النبض»: الأرقام شاشات مراقبة صغيرة، والرؤية والرسالة، والأهداف قائمة بعلامات،
     ثم المحطات كلها ظاهرة على خط نبض عمودي: عند كل محطة نبضة يُرسم بها الخط، والمحطة الحالية بإطار أخضر. */
  story(function (box, S) {
    var P = S.path;
    box.innerHTML = '<div class="x-pu">' +
      '<div class="mons">' + S.stats.map(function (s, i) { return '<div style="--i:' + i + '"><svg viewBox="0 0 60 14" preserveAspectRatio="none"><path d="M0 8h16l3-6 4 11 3-8 2 3h32"/></svg><b>' + esc(s.b) + '</b><small>' + esc(s.s) + '</small></div>'; }).join('') + '</div>' +
      (S.dir.length ? '<div class="dir">' + S.dir.map(function (d) { return '<article><small>' + esc(d.k) + '</small><h4>' + esc(d.h) + '</h4><p>' + esc(d.p) + '</p></article>'; }).join('') + '</div>' : '') +
      (S.goals.length ? '<div class="gl"><h3>' + esc(S.goalsH || 'الأهداف') + '</h3><ul>' + S.goals.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div>' : '') +
      '<h3 class="sec">' + esc(S.pathH || 'من النشأة إلى اليوم') + '</h3>' +
      '<div class="tl"><svg class="trace" aria-hidden="true"><path pathLength="1"/></svg><ol>' + P.map(function (p, i) { return '<li class="' + (i === P.length - 1 ? 'now' : '') + '" style="--i:' + i + '"><i class="bt"></i><div><span class="y">' + esc(p.y) + '</span><b>' + esc(p.b) + '</b>' + (p.dec ? '<em>' + esc(p.dec) + '</em>' : '') + '<p>' + esc(p.p) + '</p></div></li>'; }).join('') + '</ol></div></div>';
    var tl = box.querySelector('.tl'), svg = tl.querySelector('.trace'), path = svg.querySelector('path');
    var draw = function () {
      var r = tl.getBoundingClientRect(); if (!r.width) return;
      var x = r.width - 14, d = 'M' + x + ' 0';
      [].forEach.call(tl.querySelectorAll('.bt'), function (b) { var c = b.getBoundingClientRect(), y = c.top + c.height / 2 - r.top;
        d += ' L' + x + ' ' + (y - 14) + ' L' + (x - 6) + ' ' + (y - 8) + ' L' + (x + 7) + ' ' + (y + 6) + ' L' + (x - 3) + ' ' + (y + 12) + ' L' + x + ' ' + (y + 16); });
      d += ' L' + x + ' ' + r.height; svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height); path.setAttribute('d', d);
    };
    draw(); setTimeout(draw, 800); addEventListener('resize', draw);
    var pu = box.querySelector('.x-pu'); onView(pu, function () { pu.classList.add('go'); }, .1);
    onView(tl, function () { tl.classList.add('go'); }, .15);
  });
})();


/* ← من الهاتف: وزارة الصحة/touches.js 132–154 */
/* رأس الصفحة (٢٦ نوفمبر): «الموقع الرسمي» مع المجالات (كما في وزارة التراث والسياحة)، وشريط الأقسام سطر واحد:
   بلا «مؤسسات أخرى»، و«كلمة المسؤول» ← «كلمة الوزير». عند النقل إلى الموقع: يُضاف الموقع الرسمي في لوحة التحكم. */
(function () {
  if (!document.querySelector('.op-page')) return;
  var areas = document.querySelector('.op-head .op-areas');
  if (areas && !areas.querySelector('a')) {
    var li = document.createElement('li');
    li.innerHTML = '<a href="https://www.mcsy.gov.om/" target="_blank" rel="noopener">الموقع الرسمي ↗</a>';
    areas.appendChild(li);
  }
  // شريط الأقسام (تعديل ٢٦ نوفمبر): بسيط وواضح: أربعة أجزاء متساوية بنص واضح، بلا «مؤسسات أخرى»، و«كلمة الوزير»
  var jump = document.querySelector('.op-head .op-jump');
  if (jump && !jump.classList.contains('x-one')) {
    jump.classList.add('x-one', 'x-seg');
    jump.querySelectorAll('a').forEach(function (a) {
      var h = a.getAttribute('href');
      if (h === '#op-others') a.remove();
      else if (h === '#op-word') a.textContent = 'كلمة الوزير';
    });
  }
})();



/* ← من الهاتف: وزارة الصحة/touches.js 167–184 */
/* شعار رأس الصفحة: الشعار صورة أفقية (الخنجر يمينًا والمسمى يسارًا)، فيُقصّ إلى جزأين: الخنجر فوق والمسمى تحته، أكبر. */
(function () {
  if (!document.querySelector('.op-page')) return;
  var logo = document.querySelector('.op-head .op-logo'), img = logo && logo.querySelector('img');
  if (!img || logo.classList.contains('x-logo-v')) return;
  var src = img.getAttribute('src');
  logo.classList.add('x-logo-v');
  logo.innerHTML = '<span class="x-lg-emb"><img src="' + src + '" alt=""></span><span class="x-lg-txt"><img src="' + src + '" alt="' + (img.alt || '') + '"></span>';
})();

/* المجالات و«الموقع الرسمي» في سطر واحد: يصغر الخط قليلًا إن لم تتسع */
(function () {
  if (!document.querySelector('.op-page')) return;
  var ul = document.querySelector('.op-head .op-areas'); if (!ul) return;
  var fit = function () { var s = 10; ul.querySelectorAll('li').forEach(function (l) { l.style.fontSize = ''; });
    while (ul.scrollWidth > ul.clientWidth + 1 && s > 8) { s -= .25; ul.querySelectorAll('li').forEach(function (l) { l.style.setProperty('font-size', s + 'px', 'important'); }); } };
  fit(); setTimeout(fit, 600); if (document.fonts) document.fonts.ready.then(fit);
})();

/* ===== تنسيق الكمبيوتر (فوق المنقول) ===== */
/* (٢٩ نوفمبر) «من النشأة إلى اليوم»: خط نبض أفقي فوق المحطات، تنبض عند كل محطة (بدل الخط العمودي في الهاتف) */
(function () {
  var tries = 0;
  (function wait() {
    var tl = document.querySelector('#op-story .x-pu .tl');
    if (!tl || !tl.querySelector('.bt')) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (tl.querySelector('.xd-ecg')) return;
    tl.style.setProperty('--xn', tl.querySelectorAll('ol > li').length);
    var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), path = document.createElementNS(NS, 'path');
    svg.setAttribute('class', 'xd-ecg'); svg.setAttribute('aria-hidden', 'true'); path.setAttribute('pathLength', '1'); svg.appendChild(path); tl.insertBefore(svg, tl.firstChild);
    function draw() {
      var r = tl.getBoundingClientRect(); if (!r.width) return;
      var y = 26, xs = [].map.call(tl.querySelectorAll('.bt'), function (b) { var c = b.getBoundingClientRect(); return c.left + c.width / 2 - r.left; }).sort(function (a, b) { return b - a; });
      var d = 'M' + r.width + ' ' + y;
      xs.forEach(function (x) { d += ' L' + (x + 22) + ' ' + y + ' L' + (x + 12) + ' ' + (y + 6) + ' L' + (x + 4) + ' ' + (y - 22) + ' L' + (x - 6) + ' ' + (y + 18) + ' L' + (x - 13) + ' ' + (y - 4) + ' L' + (x - 22) + ' ' + y; });
      d += ' L0 ' + y;
      svg.setAttribute('viewBox', '0 0 ' + r.width + ' 56'); path.setAttribute('d', d);
    }
    draw(); setTimeout(draw, 800); addEventListener('resize', draw); if (document.fonts) document.fonts.ready.then(draw);
  })();
})();

/* ================= (٣٠ نوفمبر) «المؤسسة في سطور» — خيار «نبض» بصور حقيقية (‎?x-alt=2): يُبنى من بيانات القسم نفسه.
   الصور مؤقتة (ويكيميديا كومنز: ملكية عامة / CC0 / CC BY / CC BY-SA) وتُستبدل بصور الوزارة: غيّر IMG أدناه ================= */
(function () {
  if (!/[?&]x-alt=2\b/.test(location.search)) return;
  var B = '/m/img/organizations/';
  var IMG = { hero: B + 'health-hero.jpg', vision: B + 'health-vision.jpg', mission: B + 'health-u-squh.jpg', pri: [B + 'health-lab.jpg', B + 'health-surgery.jpg', B + 'health-icu.jpg', ''], tl: [B + 'health-u-salalah.jpg', B + 'health-u-plaque.jpg', B + 'health-u-ribbon.jpg', B + 'health-u-haitham.jpg'] };
  var TLCAP = ['مستشفى قابوس · صلالة', '', '', ''];
  var CREDITS = 'صور مؤقتة من ويكيميديا كومنز: طبيبة تفحص طفلة وطبيبة بالسمّاعة — Shixart1985 (CC BY 2.0) · مختبر — Frankincense Diala (CC0) · جراحة — Tyler Frew MD (CC BY-SA 4.0) · ممرضة العناية المركزة — Bill Branson, NIH (ملكية عامة)';
  var ECG = 'M0 60 H260 L280 60 L292 34 L306 96 L322 12 L338 84 L350 60 H640 L652 40 L666 92 L682 18 L698 80 L710 60 H1000 L1012 36 L1026 94 L1042 14 L1058 82 L1070 60 H1400';
  var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var txt = function (el) { return el ? el.textContent.trim() : ''; };
  var tries = 0;
  (function wait() {
    var pu = document.querySelector('#op-story .x-pu');
    if (!pu || !pu.querySelector('.tl li')) { if (tries++ < 160) setTimeout(wait, 150); return; }
    if (pu.parentNode.querySelector('.xd-hp')) return;
    var mons = [].map.call(pu.querySelectorAll('.mons > div'), function (d) { return { v: txt(d.querySelector('b')), l: txt(d.querySelector('small')) }; });
    var arts = pu.querySelectorAll('.dir article');
    var vm = [0, 1].map(function (i) { return { k: txt(arts[i] && arts[i].querySelector('small')), h: txt(arts[i] && arts[i].querySelector('h4')), p: txt(arts[i] && arts[i].querySelector('p')) }; });
    var goals = [].map.call(pu.querySelectorAll('.gl li'), txt);
    var tl = [].map.call(pu.querySelectorAll('.tl ol > li'), function (li) { return { now: li.classList.contains('now'), y: txt(li.querySelector('.y')), t: txt(li.querySelector('b')), d: txt(li.querySelector('em')), p: txt(li.querySelector('p')) }; });
    var slogan = (document.querySelector('#op-about .x-ecg .mon b') || {}).innerHTML || 'صحة رائدة<br>مستدامة للجميع';
    var AR = '١٢٣٤٥٦٧٨٩';
    var h = '<div class="xd-hp">' +
      '<section class="hp-hero"><img class="bg" src="' + IMG.hero + '" alt="" loading="lazy" decoding="async"><i class="shade"></i>' +
        '<svg class="hp-ecg" viewBox="0 0 1400 110" preserveAspectRatio="none" aria-hidden="true"><path class="base" d="' + ECG + '"/><path class="run" pathLength="1" d="' + ECG + '"/></svg>' +
        '<div class="hp-copy"><small class="hp-kick"><i class="beat"></i>وزارة الصحة · سلطنة عُمان</small><h3>' + slogan + '</h3><p>' + esc(vm[1].p) + '</p></div>' +
        '<ul class="hp-vitals">' + mons.map(function (m, i) { return '<li style="--i:' + i + '"><svg viewBox="0 0 120 24" preserveAspectRatio="none"><path pathLength="1" d="M0 12 H40 L46 12 L50 4 L55 20 L60 2 L65 16 L69 12 H120"/></svg><b>' + esc(m.v) + '</b><span>' + esc(m.l) + '</span></li>'; }).join('') + '</ul></section>' +
      '<section class="hp-vm">' + [[vm[0], IMG.vision, ''], [vm[1], IMG.mission, 'افتتاح مستشفى جامعة السلطان قابوس']].map(function (d, i) {
        return '<article style="--i:' + i + '"><img src="' + d[1] + '" alt="" loading="lazy" decoding="async"><i class="shade"></i>' + (d[2] ? '<span class="hp-place">' + d[2] + '</span>' : '') + '<div class="tx"><small>' + esc(d[0].k) + '</small><h4>' + esc(d[0].h) + '</h4><p>' + esc(d[0].p) + '</p></div></article>'; }).join('') + '</section>' +
      '<section class="hp-pr"><h4 class="hp-h"><span>أولويات العمل</span></h4><ol>' + goals.map(function (g, i) {
        var im = IMG.pri[i % 4];
        return '<li class="' + (im ? '' : 'pulse') + '" style="--i:' + i + '">' + (im ? '<img src="' + im + '" alt="" loading="lazy" decoding="async"><i class="shade"></i>' : '<svg class="mini" viewBox="0 0 200 60" preserveAspectRatio="none"><path pathLength="1" d="M0 30 H70 L80 30 L88 10 L98 52 L108 4 L118 44 L126 30 H200"/></svg>') +
          '<div class="tx"><span class="n">' + AR[i] + '</span><b>' + esc(g) + '</b></div></li>'; }).join('') + '</ol></section>' +
      '<section class="hp-tl"><h4 class="hp-h"><span>من النشأة إلى اليوم</span></h4><div class="hp-track" style="--n:' + tl.length + '">' +
        '<svg class="hp-line" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 40 H90 L100 40 L108 18 L118 66 L128 8 L138 56 L146 40 H340 L350 40 L358 18 L368 66 L378 8 L388 56 L396 40 H590 L600 40 L608 18 L618 66 L628 8 L638 56 L646 40 H840 L850 40 L858 18 L868 66 L878 8 L888 56 L896 40 H1000"/></svg>' +
        tl.map(function (s, i) {
          return '<article class="hp-st' + (s.now ? ' now' : '') + (i === 0 ? ' first' : '') + '" style="--i:' + i + '"><figure><img src="' + IMG.tl[i % IMG.tl.length] + '" alt="" loading="lazy" decoding="async">' + (TLCAP[i] ? '<span class="hp-place">' + TLCAP[i] + '</span>' : '') + '</figure>' +
            '<div class="tx"><span class="y">' + esc(s.y) + '</span><b>' + esc(s.t) + '</b>' + (s.d ? '<em>' + esc(s.d) + '</em>' : '') + '<p>' + esc(s.p) + '</p></div></article>'; }).join('') +
        '</div></section><p class="hp-credits">' + esc(CREDITS) + '</p></div>';
    pu.insertAdjacentHTML('beforebegin', h);
    pu.classList.add('xd-hidden');
    pu.parentNode.querySelectorAll('.xd-hp section').forEach(function (sec) {
      new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { sec.classList.add('on'); o.disconnect(); } }, { threshold: .2 }).observe(sec);
    });
  })();
})();


}
