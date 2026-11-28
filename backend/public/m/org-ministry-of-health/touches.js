/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — وزارة الصحة (صفحة معاينة: الوزارة غير موجودة بعد في الموقع؛ «صفحات افتراضية.mjs» يبنيها من «بيانات.json»).
   التصميم نفسه المعتمد لوزارة الثقافة والرياضة والشباب، والمحتوى من «بيانات.json». */

(function () {
  if (!document.querySelector('.op-page') || !matchMedia('(max-width: 760px)').matches) return;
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

/* ===== من تعاقبوا على قيادتها (٢٦ نوفمبر): الصور داخل الإطار. المسؤول في دائرة ضوء ومعلوماته، وتحته داخل الإطار نفسه
   الوجوه كلها على قوس ذهبي، يكبر وجه المسؤول الحالي ويمتلئ القوس حتى موضعه. تتبدل وحدها، ولمس الوجه ينتقل إليه. ===== */
(function () {
  if (!document.querySelector('.op-page, body.op-page') || !matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var tries = 0;
  (function wait() {
    var box = document.querySelector('.op-heads'), slides = box && box.querySelectorAll('.oh-slide');
    if (!slides || !slides.length) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (box.querySelector('.x-oh')) return;
    var faces = box.querySelectorAll('.oh-dot');
    var D = [].map.call(slides, function (s, i) {
      var q = function (c) { var e = s.querySelector(c); return e ? e.textContent.replace(/\s+/g, ' ').replace('↗', '').trim() : ''; };
      var img = s.querySelector('.oh-pic img'), dec = s.querySelector('.op-decree'), f = faces[i];
      return { img: img ? img.getAttribute('src') : '', pos: img ? img.style.objectPosition : '', yrs: /ذي يزن/.test(q('.oh-name')) && !/–/.test(q('.oh-yrs')) ? '٢٠٢٠ – ٢٠٢٦' : q('.oh-yrs'), name: q('.oh-name'),  /* فترة السيد ذي يزن: ٢٠٢٠ – ٢٠٢٦ (أكّدها المستخدم ٢٦ نوفمبر؛ تُصحَّح في لوحة التحكم عند النشر) */
        role: q('.oh-role'),
        dec: dec ? dec.textContent.replace('↗', '').trim() : '', href: dec && dec.href ? dec.href : '', y: (f && f.querySelector('small') ? f.querySelector('small').textContent.trim() : '') || q('.oh-yrs'), now: s.classList.contains('is-now') || i === slides.length - 1 && /الحالي/.test(q('.oh-yrs') + (f ? f.textContent : '')) };
    });
    var n = D.length, el = document.createElement('div'); el.className = 'x-oh';
    el.innerHTML = '<span class="x-oh-wm" aria-hidden="true"></span>' +
      '<div class="x-oh-top"><div class="x-oh-ph"><span class="x-oh-ring"></span><span class="x-oh-pic"><img alt=""></span></div>' +
        '<div class="x-oh-info"><span class="x-oh-yrs"></span><b class="x-oh-n"></b><small class="x-oh-r"></small><a class="x-oh-d" target="_blank" rel="noopener"></a></div></div>' +
      '<div class="x-oh-arc" role="tablist"><svg aria-hidden="true"><path class="bg"/><path class="fg" pathLength="1"/></svg>' +
        D.map(function (d, i) { return '<button type="button" role="tab" class="x-oh-f" aria-label="' + esc(d.name) + '"><span><img src="' + d.img + '" alt="" loading="lazy"' + (d.pos ? ' style="object-position:' + d.pos + '"' : '') + '></span><small>' + esc(d.now && !/\d/.test(d.y) ? 'الحالي' : d.y) + '</small></button>'; }).join('') + '</div>';
    var stage = box.querySelector('.oh-stage'); (stage || box.firstChild).before(el); box.classList.add('x-oh-on');
    var fb = el.querySelectorAll('.x-oh-f'), arc = el.querySelector('.x-oh-arc'), cur = -1, timer, pts = [];
    // القوس: الوجوه على منحنى يبتسم داخل الإطار، الأول يمينًا
    function layout() {
      var W = arc.clientWidth, H = arc.clientHeight, pad = 20, dip = 32; pts = [];
      fb.forEach(function (b, i) { var t = n > 1 ? i / (n - 1) : .5, x = W - pad - t * (W - 2 * pad), y = 8 + dip * (1 - Math.pow(2 * t - 1, 2)); pts.push([x, y + 17]); b.style.left = x + 'px'; b.style.top = y + 'px'; });
      var d = 'M' + pts.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L');
      el.querySelectorAll('.x-oh-arc path').forEach(function (p) { p.setAttribute('d', d); });
      var fg = el.querySelector('.x-oh-arc .fg'), L = fg.getTotalLength(), acc = [0];
      for (var k = 1; k < pts.length; k++) acc.push(acc[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
      el.__acc = acc.map(function (a) { return a / (acc[acc.length - 1] || 1); }); if (cur >= 0) fg.style.strokeDashoffset = 1 - el.__acc[cur];
    }
    function go(i) {
      if (i === cur) return; cur = i; var d = D[i];
      var im = el.querySelector('.x-oh-pic img'); im.src = d.img; im.style.objectPosition = d.pos || '50% 20%';
      el.querySelector('.x-oh-yrs').textContent = d.yrs; el.querySelector('.x-oh-n').textContent = d.name; el.querySelector('.x-oh-r').textContent = d.role;
      var a = el.querySelector('.x-oh-d'); a.textContent = d.dec; a.hidden = !d.dec; if (d.href) a.href = d.href; else a.removeAttribute('href');
      el.querySelector('.x-oh-wm').textContent = ((d.y + ' ' + d.yrs).match(/[٠-٩\d]{4}/) || [''])[0].replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); });  // كما في رؤساء الجامعات: أرقام لاتينية مفرّغة
      el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); el.classList.toggle('now', !!d.now);
      fb.forEach(function (b, k) { b.classList.toggle('on', k === i); b.classList.toggle('past', k < i); b.setAttribute('aria-selected', k === i); });
      if (el.__acc) el.querySelector('.x-oh-arc .fg').style.strokeDashoffset = 1 - el.__acc[i];
      var nm = el.querySelector('.x-oh-n'); nm.style.removeProperty('font-size'); var s = parseFloat(getComputedStyle(nm).fontSize);
      while (nm.scrollWidth > nm.clientWidth + 1 && s > 11) { s -= .5; nm.style.fontSize = s + 'px'; }
    }
    function play() { clearInterval(timer); timer = setInterval(function () { go((cur + 1) % n); }, 3800); }
    fb.forEach(function (b, k) { b.addEventListener('click', function () { go(k); play(); }); });
    layout(); go(0); addEventListener('resize', layout);
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { el.classList.add('go'); play(); } else clearInterval(timer); }, { threshold: .35 }); io.observe(el);
  })();
})();

/* رأس الصفحة (٢٦ نوفمبر): «الموقع الرسمي» مع المجالات (كما في وزارة التراث والسياحة)، وشريط الأقسام سطر واحد:
   بلا «مؤسسات أخرى»، و«كلمة المسؤول» ← «كلمة الوزير». عند النقل إلى الموقع: يُضاف الموقع الرسمي في لوحة التحكم. */
(function () {
  if (!document.querySelector('.op-page') || !matchMedia('(max-width: 760px)').matches) return;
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


/* إنجازات المؤسسة (٢٦ نوفمبر): زر «جميع الإنجازات» تحت الإنجازات التسعة، إلى صفحة الإنجازات (فيها فلاتر الفترة والنوع على الهاتف) */
(function () {
  if (!document.querySelector('.op-page') || !matchMedia('(max-width: 760px)').matches) return;
  var sec = document.querySelector('#op-ach'), grid = sec && sec.querySelector('.op-grid');
  if (!grid || sec.querySelector('.x-ach-all')) return;
  var n = grid.querySelectorAll('.op-card-a').length, ar = function (x) { return String(x).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var slug = location.pathname.replace(/\/+$/, '').split('/').pop();
  var w = document.createElement('div'); w.className = 'x-ach-all';
  w.innerHTML = '<a href="/organizations/' + slug + '/achievements">جميع الإنجازات <small>' + ar(n) + '</small><i>←</i></a>';
  grid.after(w);
})();

/* شعار رأس الصفحة: الشعار صورة أفقية (الخنجر يمينًا والمسمى يسارًا)، فيُقصّ إلى جزأين: الخنجر فوق والمسمى تحته، أكبر. */
(function () {
  if (!document.querySelector('.op-page') || !matchMedia('(max-width: 760px)').matches) return;
  var logo = document.querySelector('.op-head .op-logo'), img = logo && logo.querySelector('img');
  if (!img || logo.classList.contains('x-logo-v')) return;
  var src = img.getAttribute('src');
  logo.classList.add('x-logo-v');
  logo.innerHTML = '<span class="x-lg-emb"><img src="' + src + '" alt=""></span><span class="x-lg-txt"><img src="' + src + '" alt="' + (img.alt || '') + '"></span>';
})();

/* المجالات و«الموقع الرسمي» في سطر واحد: يصغر الخط قليلًا إن لم تتسع */
(function () {
  if (!document.querySelector('.op-page') || !matchMedia('(max-width: 760px)').matches) return;
  var ul = document.querySelector('.op-head .op-areas'); if (!ul) return;
  var fit = function () { var s = 10; ul.querySelectorAll('li').forEach(function (l) { l.style.fontSize = ''; });
    while (ul.scrollWidth > ul.clientWidth + 1 && s > 8) { s -= .25; ul.querySelectorAll('li').forEach(function (l) { l.style.setProperty('font-size', s + 'px', 'important'); }); } };
  fit(); setTimeout(fit, 600); if (document.fonts) document.fonts.ready.then(fit);
})();

}
