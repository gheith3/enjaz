/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* وزارة التراث والسياحة — للكمبيوتر فقط. ملف مولَّد: عدّل «من الهاتف.txt» و«كمبيوتر.js» ثم شغّل «نقل من الهاتف.py». */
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

/* ← من الهاتف: وزارة التراث والسياحة/touches.js 6–103 */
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

  /* «عن المؤسسة» (تعديل ٢٦ نوفمبر): «مسار سياحي» بدل الميزان: خريطة صغيرة يتعرّج فيها طريق منقّط بين خمس محطات
     (صون التراث، إبراز مقومات عُمان، تجارب للزوار، سياسات وخطط، شراكات)، ومسافر صغير يسري عليه، وينتهي بعلم «تنمية اقتصادية واجتماعية». */
  about('x-mh', '<span class="x-tr-hd">رحلة من الموروث إلى التنمية</span>' +
    '<div class="x-trl"><svg class="x-trl-svg" aria-hidden="true"></svg><ol>' +
      '<li class="r" style="--i:0"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5V9h3V7h2v2h7V7h2v2h3v11.5z"/><path d="M10 20.5v-4a2 2 0 0 1 4 0v4"/></svg></i><p><b>صون التراث</b><small>الموروث التاريخي والثقافي</small></p></li>' +
      '<li class="l" style="--i:1"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 19.5l6-9 4 5.5 3-4 6 7.5z"/><circle cx="17" cy="6" r="2.2"/></svg></i><p><b>إبراز مقومات عُمان</b><small>وجهات متنوعة ومستدامة</small></p></li>' +
      '<li class="r" style="--i:2"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="12.5" rx="2.5"/><path d="M8.5 7l1.5-2.5h4L15.5 7"/><circle cx="12" cy="13.2" r="3.3"/></svg></i><p><b>تجارب للزوار</b><small>سياحة تحفظ المكان</small></p></li>' +
      '<li class="l" style="--i:3"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h9l3 3v14H6z"/><path d="M9 10h6M9 13.5h6M9 17h4"/></svg></i><p><b>سياسات وخطط</b><small>وتنظيم الأنشطة والمشروعات</small></p></li>' +
      '<li class="r" style="--i:4"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12l4-4 4 3 2-2 4 1 4 4"/><path d="M7 8l-2 9h3l3-4 3 3 3-2 2-2"/></svg></i><p><b>شراكات</b><small>مع المؤسسات والشركاء</small></p></li>' +
      '</ol></div>' +
    '<div class="x-trl-end"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4"/><path d="M5 4.5h11l-2 3.5 2 3.5H5"/></svg>تنمية اقتصادية واجتماعية</div>', function (ig) {
    var trl = ig.querySelector('.x-trl'), svg = ig.querySelector('.x-trl-svg');
    var draw = function () {
      var r = trl.getBoundingClientRect(); if (!r.width) return;
      var p = [].map.call(trl.querySelectorAll('li > i'), function (e) { var b = e.getBoundingClientRect(); return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top]; });
      var d = 'M' + p[0][0] + ' ' + (p[0][1] - 14);
      p.forEach(function (q, k) { if (!k) { d += ' L' + q[0] + ' ' + q[1]; return; } var a = p[k - 1], my = (a[1] + q[1]) / 2; d += ' C' + a[0] + ' ' + my + ' ' + q[0] + ' ' + my + ' ' + q[0] + ' ' + q[1]; });
      var l = p[p.length - 1]; d += ' L' + l[0] + ' ' + (r.height + 6);
      svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
      svg.innerHTML = '<path id="xTrlP" class="rt" pathLength="1" d="' + d + '"/><circle class="tv" r="4"><animateMotion dur="7s" repeatCount="indefinite" begin="1.8s"><mpath href="#xTrlP"/></animateMotion></circle>';
    };
    draw(); setTimeout(draw, 700); addEventListener('resize', draw);
  });

  story(function (box, S) {
    var heritage = function (p) { return !/سياحة/.test(p.b) || /تراث/.test(p.b); };
    box.innerHTML =
      '<div class="x-stp">' + S.stats.map(function (s, i) { return '<div style="--i:' + i + '"><b>' + esc(s.b) + '</b><small>' + esc(s.s) + '</small></div>'; }).join('') + '</div>' +
      (S.dir.length ? '<div class="x-dir"><div class="x-dir-tabs" role="tablist">' + S.dir.map(function (d, i) { return '<button type="button" role="tab"' + (i ? '' : ' class="on"') + '>' + esc(d.k) + '</button>'; }).join('') + '</div>' +
        '<div class="x-dir-card">' + S.dir.map(function (d, i) { return '<article' + (i ? '' : ' class="on"') + '><h4>' + esc(d.h) + '</h4><p>' + esc(d.p) + '</p></article>'; }).join('') + '</div></div>' : '') +
      (S.goals.length ? '<div class="x-cmp"><h3 class="x-hh">' + esc(S.goalsH || 'أولويات العمل') + '</h3><div class="x-cmp-in">' +
        S.goals.slice(0, 4).map(function (g, i) { return '<span class="g' + i + '">' + esc(g) + '</span>'; }).join('') +
        '<i class="rose"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27"/><circle cx="30" cy="30" r="20" class="in"/><path class="nd" d="M30 6l5 24-5 24-5-24z"/><path class="nd2" d="M30 6l5 24h-10z"/></svg></i></div></div>' : '') +
      '<div class="x-two"><h3 class="x-hh">' + esc(S.pathH || 'من النشأة إلى اليوم') + '</h3>' +
        '<div class="x-two-in"><svg class="x-two-svg" aria-hidden="true"></svg><span class="lane r">التراث</span><span class="lane l">السياحة</span>' +
        '<ol>' + S.path.map(function (p, i) { var side = p.now ? 'm' : heritage(p) ? 'r' : 'l'; return '<li class="' + side + '" style="--i:' + i + '"><i class="nd"></i><div><span class="y">' + esc(p.y) + '</span><b>' + esc(p.b) + '</b>' + (p.dec ? '<em>' + esc(p.dec) + '</em>' : '') + '<p>' + esc(p.p) + '</p></div></li>'; }).join('') + '</ol></div></div>';
    // البطاقة بوجهين: الرؤية والرسالة
    var tabs = box.querySelectorAll('.x-dir-tabs button'), arts = box.querySelectorAll('.x-dir-card article'), di = 0, dt;
    var show = function (i) { di = i; tabs.forEach(function (t, k) { t.classList.toggle('on', k === i); }); arts.forEach(function (a, k) { a.classList.toggle('on', k === i); }); };
    tabs.forEach(function (t, k) { t.addEventListener('click', function () { show(k); clearInterval(dt); }); });
    if (tabs.length > 1) dt = setInterval(function () { show((di + 1) % tabs.length); }, 5500);
    // المساران: خطّا التراث والسياحة يمرّان بعقد محطاتهما ويلتقيان في عقدة ٢٠٢٠
    var two = box.querySelector('.x-two-in'), svg = box.querySelector('.x-two-svg');
    function draw() {
      var r = two.getBoundingClientRect(), pt = function (e) { var b = e.getBoundingClientRect(); return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top]; };
      var nodes = [].map.call(two.querySelectorAll('li'), function (li) { return { s: li.className.split(' ')[0], p: pt(li.querySelector('.nd')) }; });
      var m = nodes.filter(function (x) { return x.s === 'm'; })[0]; if (!m) return;
      var lane = function (s, x0) { var ns = nodes.filter(function (x) { return x.s === s; }); if (!ns.length) return ''; var d = 'M' + ns[0].p[0] + ' ' + (ns[0].p[1] - 30);
        ns.forEach(function (x) { d += ' L' + x.p[0] + ' ' + x.p[1]; }); var l = ns[ns.length - 1].p; d += ' L' + l[0] + ' ' + (m.p[1] - 46) + ' C' + l[0] + ' ' + (m.p[1] - 12) + ' ' + m.p[0] + ' ' + (m.p[1] - 26) + ' ' + m.p[0] + ' ' + m.p[1]; return d; };
      svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
      svg.innerHTML = '<path class="r" pathLength="1" d="' + lane('r') + '"/><path class="l" pathLength="1" d="' + lane('l') + '"/><path class="m" pathLength="1" d="M' + m.p[0] + ' ' + m.p[1] + ' L' + m.p[0] + ' ' + (r.height - 4) + '"/>';
    }
    draw(); addEventListener('resize', draw); if (document.fonts) document.fonts.ready.then(draw); setTimeout(draw, 800);
    onView(two, function () { box.querySelector('.x-two').classList.add('go'); }, .08);
    onView(box.querySelector('.x-stp'), function () { box.querySelector('.x-stp').classList.add('go'); }, .5);
    var cmp = box.querySelector('.x-cmp'); if (cmp) onView(cmp, function () { cmp.classList.add('go'); }, .5);
  });
})();


/* ← من الهاتف: وزارة التراث والسياحة/touches.js 117–139 */
/* شعار رأس الصفحة (٢٦ نوفمبر): الشعار صورة أفقية واحدة (الخنجر يمينًا والمسمى يسارًا)، فتُقصّ إلى جزأين:
   الخنجر فوق والمسمى تحته، في بطاقة بيضاء أكبر. عند النقل إلى الموقع: الأفضل رفع شعار عمودي من لوحة التحكم. */
(function () {
  if (!document.querySelector('.op-page')) return;
  var logo = document.querySelector('.op-head .op-logo'), img = logo && logo.querySelector('img');
  if (!img || logo.classList.contains('x-logo-v')) return;
  var src = img.getAttribute('src');
  logo.classList.add('x-logo-v');
  logo.innerHTML = '<span class="x-lg-emb"><img src="' + src + '" alt=""></span><span class="x-lg-txt"><img src="' + src + '" alt="' + (img.alt || '') + '"></span>';
})();

/* شريط الأقسام في البنر (٢٦ نوفمبر): كما في وزارة الثقافة والرياضة والشباب: سطر واحد بخلفيات ذهبية، بلا «مؤسسات أخرى»، و«كلمة الوزير» */
(function () {
  if (!document.querySelector('.op-page')) return;
  var jump = document.querySelector('.op-head .op-jump');
  if (!jump || jump.classList.contains('x-seg')) return;
  jump.classList.add('x-one', 'x-seg');
  jump.querySelectorAll('a').forEach(function (a) {
    var h = a.getAttribute('href');
    if (h === '#op-others') a.remove();
    else if (h === '#op-word') a.textContent = 'كلمة الوزير';
  });
})();

}
