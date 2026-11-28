/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — وزارة الثقافة والرياضة والشباب.
   «عن المؤسسة»: إنفوجرافيك من النبذة نفسها: ثلاثة قطاعات في وزارة واحدة، ما تقدّمه، ومن الأندية إلى المجتمع الرقمي.
   «المؤسسة في سطور»: لوحة نتائج رياضية للأرقام، و«درج الأسماء»: سبع درجات من ١٩٧٦ إلى ٢٠٢٠ تُصعد درجةً درجة، ولمس الدرجة يُظهر تفاصيلها.
   عند النقل إلى الموقع: تصبح عناصر الإنفوجرافيك حقولًا في لوحة التحكم. */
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

  /* «عن المؤسسة» (تعديل ٢٦ نوفمبر): إنفوجرافيك بالأساسيات فقط، بجانب «بطاقة المؤسسة» وبارتفاعها (من عائلة إنفوجرافيك الجامعات):
     ثلاثة قطاعات في وزارة واحدة، ثم ما تقدّمه (الخدمات والتسهيلات والمرافق، البرامج والأنشطة)،
     ثم الأمس: الأندية الحاضنة الأولى للشباب ← اليوم: مجتمع رقمي متكامل (فرص للأعمال، الفعاليات، المواهب، الخدمات).
     التصاميم السابقة محفوظة في مجلدات «نسخة سابقة». */
  about('x-ess',
    '<span class="x-es-top">ثلاثة قطاعات في وزارة واحدة</span>' +
    '<div class="x-es-tri"><span style="--i:0"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5c-2-1.6-4.8-2-8-1.6v13c3.2-.4 6 0 8 1.6 2-1.6 4.8-2 8-1.6v-13c-3.2-.4-6 0-8 1.6z"/><path d="M12 6.5v13"/></svg></i><b>الثقافة</b></span><span style="--i:1"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5l3.6 2.6-1.4 4.2H9.8L8.4 10.1z"/></svg></i><b>الرياضة</b></span><span style="--i:2"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7" r="3"/><path d="M6.5 20.5v-3.5a5.5 5.5 0 0 1 11 0v3.5"/></svg></i><b>الشباب</b></span></div>' +
    '<div class="x-es-do"><small>تقدّم لها</small>' +
      '<p><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20.5h18M5 20.5V10l7-5 7 5v10.5"/><path d="M9.5 20.5v-5h5v5"/></svg></i><span>الخدمات والتسهيلات والمرافق</span></p>' +
      '<p><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9.5h16M8.5 3v4M15.5 3v4"/></svg></i><span>البرامج والأنشطة</span></p></div>' +
    '<div class="x-es-jr">' +
      '<div><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20.5V9.5L12 4l8 5.5v11"/><path d="M12 4V1.5h3l-1 1 1 1h-3"/></svg></i><p><small>الأمس</small><b>الأندية</b><em>الحاضنة الأولى للشباب</em></p></div>' +
      '<u aria-hidden="true"></u>' +
      '<div class="on"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="18" r="2.2"/><path d="M12 7.2v4.3M12 11.5l-5.5 4.8M12 11.5l5.5 4.8"/></svg></i><p><small>اليوم</small><b>مجتمع رقمي متكامل</b></p></div>' +
      '<ul><li>فرص للأعمال</li><li>الفعاليات</li><li>إبراز المواهب</li><li>الخدمات</li></ul></div>');

  /* «المؤسسة في سطور» (تعديل ٢٦ نوفمبر): «خريطة المسيرة» بأسلوب خرائط المترو، كلها ظاهرة بلا تنقّل:
     الأرقام لوحات إرشاد، ثم خط رئيسي تمر عليه المسميات من ١٩٧٦ إلى ٢٠٠٤ (وعند ٢٠٠٤ تخرج الأنشطة الثقافية من الخط)،
     ثم تلتقي الخطوط في محطة تبادل كبيرة ٢٠٢٠: الخط الرئيسي (وزارة الشؤون الرياضية) ومعه وزارة شؤون الفنون واللجنة الوطنية للشباب
     والشؤون الثقافية العائدة من وزارة التراث والثقافة، وهي الجهات الأربع التي اندمجت في الوزارة (من نص محطة ٢٠٢٠ نفسه). */
  story(function (box, S) {
    var P = S.path, last = P[P.length - 1], mid = P.slice(0, -1);
    var FEED = [{ t: 'اللجنة الوطنية للشباب', re: /اللجنة الوطنية للشباب/, c: '#4DB38A' }, { t: 'وزارة شؤون الفنون', re: /شؤون الفنون/, c: '#C0704F' }, { t: 'الشؤون الثقافية', s: 'تعود من وزارة التراث والثقافة', re: /الشؤون الثقافية/, c: '#C6A15A' }]
      .filter(function (f) { return f.re.test(last.p || ''); });
    box.innerHTML =
      '<div class="x-sign">' + S.stats.map(function (s, i) { return '<div style="--i:' + i + '"><b>' + esc(s.b) + '</b><small>' + esc(s.s) + '</small></div>'; }).join('') + '</div>' +
      '<div class="x-mt-hd"><h3>' + esc(S.pathH || 'من النشأة إلى اليوم') + '</h3><small>خريطة المسيرة · ' + ar(P.length) + ' محطات</small></div>' +
      '<div class="x-map"><svg class="x-map-svg" aria-hidden="true"></svg>' +
        '<ol>' + mid.map(function (p, i) {
          var out = /الثقافية إلى وزارة التراث/.test(p.p || '');
          return '<li style="--i:' + i + '"><i class="dot"></i><div><span class="y">' + esc(p.y) + '</span><b>' + esc(p.b) + '</b>' + (p.dec ? '<em>' + esc(p.dec) + '</em>' : '') +
            (p.p ? '<p>' + esc(p.p) + '</p>' : '') + (out && FEED.length ? '<span class="exit">الأنشطة الثقافية تغادر الخط… وتعود في ' + esc(last.y) + '</span>' : '') + '</div></li>';
        }).join('') + '</ol>' +
        (FEED.length ? '<div class="x-feed">' + FEED.map(function (f, i) { return '<span class="fd" style="--c:' + f.c + ';--i:' + i + '"><i></i><span><b>' + esc(f.t) + '</b>' + (f.s ? '<small>' + esc(f.s) + '</small>' : '') + '</span></span>'; }).join('') + '</div>' : '') +
        '<div class="x-hub"><span class="tag">محطة التبادل · اليوم</span><div><span class="y">' + esc(last.y) + '</span><b>' + esc(last.b) + '</b></div>' + (last.dec ? '<em>' + esc(last.dec) + '</em>' : '') + (last.p ? '<p>' + esc(last.p) + '</p>' : '') + '</div>' +
      '</div>';
    var map = box.querySelector('.x-map'), svg = box.querySelector('.x-map-svg');
    var draw = function () {
      var r = map.getBoundingClientRect(); if (!r.width) return;
      var c = function (e) { var b = e.getBoundingClientRect(); return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top]; };
      var dots = [].map.call(map.querySelectorAll('li .dot'), c), hub = map.querySelector('.x-hub').getBoundingClientRect(), hy = hub.top - r.top + 2;
      var g = '', ends = [];
      var x0 = dots[0][0];
      g += '<path class="ln main" pathLength="1" style="--d:0s;--t:1.6s" d="M' + x0 + ' ' + (dots[0][1] - 18) + ' L' + x0 + ' ' + hy + '"/>';
      ends.push([x0, '#0C7F89']);
      [].forEach.call(map.querySelectorAll('.fd'), function (f, i) {
        var p = c(f.querySelector('i')), col = getComputedStyle(f).getPropertyValue('--c');
        g += '<path class="ln" pathLength="1" style="stroke:' + col + ';--d:' + (1.4 + i * .25) + 's;--t:.7s" d="M' + p[0] + ' ' + p[1] + ' L' + p[0] + ' ' + hy + '"/>';
        ends.push([p[0], col]);
      });
      dots.forEach(function (d) { g += '<circle class="st" cx="' + d[0] + '" cy="' + d[1] + '" r="6"/>'; });
      ends.forEach(function (e, i) { g += '<circle class="ix" style="--d:' + (2.1 + i * .08) + 's;stroke:' + e[1] + '" cx="' + e[0] + '" cy="' + hy + '" r="6"/>'; });
      svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height); svg.innerHTML = g;
    };
    draw(); setTimeout(draw, 700); addEventListener('resize', draw); if (document.fonts) document.fonts.ready.then(draw);
    onView(box.querySelector('.x-sign'), function () { box.querySelector('.x-sign').classList.add('go'); }, .5);
    onView(map, function () { map.classList.add('go'); }, .12);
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

}
