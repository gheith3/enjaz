/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* وزارة الإعلام — للكمبيوتر فقط. ملف مولَّد: عدّل «من الهاتف.txt» و«كمبيوتر.js» ثم شغّل «نقل من الهاتف.py». */
/* ← من الهاتف: صفحات المؤسسات (مشترك)/touches.js 2–36 */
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

  /* ---- ٢) من تعاقبوا على قيادتها: تحت كلمة المسؤول، والصور كلها ظاهرة (سطران إن كانوا أكثر من ٦) ---- */
  (function heads() {
    var box = $('.op-story .op-heads'), anchor = $('#op-word') || $('#op-about');
    if (!box) return;
    var n = box.querySelectorAll('.oh-dot').length, track = $('.oh-track', box);
    if (track) track.style.setProperty('--x-cols', n > 6 ? Math.ceil(n / 2) : n);
    if (!anchor) return;
    var title = (box.querySelector(':scope > h3') || {}).textContent || 'من تعاقبوا على قيادتها';
    var sec = document.createElement('section');
    sec.className = 'wrap op-sec x-heads-sec'; sec.id = 'op-heads';
    var kick = $('#op-word .op-kick') || $('.op-kick');
    sec.innerHTML = '<div class="op-h">' + (kick ? '<span class="op-kick">' + kick.textContent + '</span>' : '') + '<h2>' + title + '</h2></div>';
    sec.appendChild(box);
    anchor.after(sec);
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

/* ← من الهاتف: وزارة الإعلام/touches.js 4–147 */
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

  /* «عن المؤسسة» (وزارة الإعلام): «شاشة البث»: شاشة نشرة داكنة بإشارة بث تنبض و«منذ ١٩٧٠»، وعنوانها «إعلامٌ عُماني بأداء تنافسي»
     وشريط سفلي برسالة الوزارة، ثم ثلاث مهام بأيقونات، وفي الأسفل شريط «عاجل» يمرّ بأهداف الوزارة. المحتوى من رؤية الوزارة ورسالتها. */
  about('x-tv',
    '<div class="scr"><span class="live"><i></i>على الهواء منذ ١٩٧٠</span><span class="ant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V11"/><circle cx="12" cy="9" r="2"/><path d="M8 13a5.5 5.5 0 0 1 0-8M16 5a5.5 5.5 0 0 1 0 8M5.5 15.5a9 9 0 0 1 0-13M18.5 2.5a9 9 0 0 1 0 13"/></svg></span>' +
      '<b class="hl">إعلامٌ عُماني<br>بأداء تنافسي</b><div class="l3"><small>الرسالة</small><span>تطوير الأداء الإعلامي العُماني</span></div></div>' +
    '<ul class="ch"><li style="--i:0"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h9l3 3v14H6z"/><path d="M9 10h6M9 13.5h6M9 17h4"/></svg></i>تنظيم العمل الإعلامي</li><li style="--i:1"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 18l5-5 4 3 7-8"/><path d="M15 8h5v5"/></svg></i>الارتقاء بأداء الإعلاميين</li><li style="--i:2"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg></i>خدمات إعلامية ذكية</li></ul>' +
    '<div class="chn"><small>محطات البث</small><div>' +
      '<span><i></i><b>١٩٧٠</b><em>أول بث لإذاعة سلطنة عُمان</em></span>' +
      '<span><i></i><b>١٩٨٦</b><em>وكالة الأنباء العُمانية</em></span>' +
      '<span><i></i><b>٥</b><em>إذاعات اليوم</em></span></div></div>' +
    '<div class="tk"><span>عاجل</span><div><p><b>تعزيز مكانة عُمان داخليًا وخارجيًا ◆ خدمات إعلامية ذات فعالية وكفاءة عالية ◆ أداء تنافسي للإعلام العُماني ◆ </b><b>تعزيز مكانة عُمان داخليًا وخارجيًا ◆ خدمات إعلامية ذات فعالية وكفاءة عالية ◆ أداء تنافسي للإعلام العُماني ◆ </b></p></div></div>');

  /* «المؤسسة في سطور» (وزارة الإعلام): «الصفحة الأولى»: صفحة جريدة كاملة ظاهرة بلا تنقّل: ترويسة بخط الرقعة «سجلّ الإعلام العُماني»،
     ثم الأرقام عناوين كبيرة بين خطوط الأعمدة، ثم الرؤية والرسالة عمودا رأي، ثم المحطات عناوين أخبار بتاريخها، والمسمى الحالي خبر رئيسي في إطار. */
  story(function (box, S) {
    var P = S.path, last = P[P.length - 1];
    box.innerHTML = '<div class="x-np">' +
      '<div class="mast"><small><span>منذ ' + esc(P[0].y) + '</span><span>' + ar(P.length) + ' مسميات</span></small><b>سجلّ الإعلام العُماني</b><i></i></div>' +
      '<div class="nums">' + S.stats.map(function (s) { return '<div><b>' + esc(s.b) + '</b><small>' + esc(s.s) + '</small></div>'; }).join('') + '</div>' +
      (S.dir.length ? '<div class="ed">' + S.dir.map(function (d) { return '<article><small>' + esc(d.k) + '</small><h4>' + esc(d.h) + '</h4><p>' + esc(d.p) + '</p></article>'; }).join('') + '</div>' : '') +
      '<h3 class="sec"><span>' + esc(S.pathH || 'من النشأة إلى اليوم') + '</span></h3>' +
      '<div class="lead"><span class="dl">' + esc(last.y) + ' · المسمى الحالي</span><b>' + esc(last.b) + '</b>' + (last.dec ? '<em>' + esc(last.dec) + '</em>' : '') + '<p>' + esc(last.p) + '</p></div>' +
      '<ol class="news">' + P.slice(0, -1).reverse().map(function (p, i) { return '<li style="--i:' + i + '"><span class="dl">' + esc(p.y) + '</span><b>' + esc(p.b) + '</b>' + (p.dec ? '<em>' + esc(p.dec) + '</em>' : '') + '<p>' + esc(p.p) + '</p></li>'; }).join('') + '</ol></div>';
    var np = box.querySelector('.x-np'); onView(np, function () { np.classList.add('go'); }, .1);
  });
})();

/* ===== من تعاقبوا على قيادتها (٢٦ نوفمبر): الصور داخل الإطار. المسؤول في دائرة ضوء ومعلوماته، وتحته داخل الإطار نفسه
   الوجوه كلها على قوس ذهبي، يكبر وجه المسؤول الحالي ويمتلئ القوس حتى موضعه. تتبدل وحدها، ولمس الوجه ينتقل إليه. ===== */
(function () {
  if (!document.querySelector('.op-page, body.op-page')) return;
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



/* ← من الهاتف: وزارة الإعلام/touches.js 160–167 */
/* المجالات و«الموقع الرسمي» في سطر واحد: يصغر الخط قليلًا إن لم تتسع */
(function () {
  if (!document.querySelector('.op-page')) return;
  var ul = document.querySelector('.op-head .op-areas'); if (!ul) return;
  var fit = function () { var s = 10; ul.querySelectorAll('li').forEach(function (l) { l.style.fontSize = ''; });
    while (ul.scrollWidth > ul.clientWidth + 1 && s > 8) { s -= .25; ul.querySelectorAll('li').forEach(function (l) { l.style.setProperty('font-size', s + 'px', 'important'); }); } };
  fit(); setTimeout(fit, 600); if (document.fonts) document.fonts.ready.then(fit);
})();

/* ===== تنسيق الكمبيوتر (فوق المنقول) ===== */

/* (٣٠ نوفمبر) «المؤسسة في سطور»: ميكروفون مذيع قديم بجانب ترويسة الصحيفة، والتلفاز يلتقط الخبر الرئيسي بحركة ضبط القناة عند ظهوره */
(function () {
  var tries = 0;
  (function wait() {
    var np = document.querySelector('#op-story .x-np'), mast = np && np.querySelector('.mast'), lead = np && np.querySelector('.lead');
    if (!mast || !lead) { if (tries++ < 120) setTimeout(wait, 150); return; }
    if (!mast.querySelector('.xd-mic')) {
      var m = document.createElement('span'); m.className = 'xd-mic'; m.setAttribute('aria-hidden', 'true');
      m.innerHTML = '<svg viewBox="0 0 62 86" width="62" height="86"><defs><linearGradient id="xdmg" x1="0" x2="1"><stop offset="0" stop-color="#8C8C8C"/><stop offset=".45" stop-color="#F2F2F2"/><stop offset="1" stop-color="#6E6E6E"/></linearGradient></defs>' +
        '<rect x="17" y="4" width="28" height="40" rx="13" fill="url(#xdmg)" stroke="#3A3A3A" stroke-width="1.5"/>' +
        '<g stroke="#4A4A4A" stroke-width="1.2">' + [12, 17, 22, 27, 32, 37].map(function (y) { return '<line x1="20" x2="42" y1="' + y + '" y2="' + y + '"/>'; }).join('') + '</g>' +
        '<path d="M12 30 Q12 54 31 54 Q50 54 50 30" fill="none" stroke="#3A3A3A" stroke-width="2.5"/><rect x="29" y="54" width="4" height="18" fill="#3A3A3A"/>' +
        '<rect x="14" y="72" width="34" height="8" rx="3" fill="#2B2B2B"/></svg><span class="air">على الهواء</span>';
      mast.appendChild(m);
    }
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { lead.classList.add('xd-tune'); o.disconnect(); } }, { threshold: .4 }).observe(lead);
  })();
})();

/* (٣٠ نوفمبر) «المؤسسة في سطور»: مكتب إعلامي حقيقي فوق صفحة الصحيفة؛ كل قطعة تأخذك إلى جزئها وتبرزه.
   الصور من ويكيميديا كومنز (CC BY / CC BY-SA): التلفاز — متحف الاتصال، كلية سامي عوفر، هرتسليا؛ الآلة الكاتبة Olivetti Lettera 22 — متحف العلوم والتقنية، ميلانو؛
   الراديو — Permeky؛ بكرة الفيلم — mannyisdead؛ الخشب — مصاعد الفا. */
(function () {
  var IMG = '/m/img/organizations/media-';   // (٣٠ نوفمبر) صور المكتب في مجلد الصور المشترك ليُنشر معها
  var tries = 0;
  (function wait() {
    var np = document.querySelector('#op-story .x-np');
    if (!np) { if (tries++ < 120) setTimeout(wait, 150); return; }
    if (np.parentNode.querySelector('.xd-desk')) return;
    var ico = {
      heads: '<path d="M4 5h16v14H4zM8 5v14M16 5v14M4 9h4M4 15h4M16 9h4M16 15h4"/>',
      mission: '<path d="M12 12v9M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
      vision: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
      path: '<path d="M4 20h16M6 16l9-9 3 3-9 9H6v-3Z"/>'
    };
    var items = [
      ['reel', 'heads', 'بكرة', 'من تعاقبوا', 'بكرة فيلم'],
      ['radio', 'mission', 'راديو', 'الرسالة', 'راديو قديم'],
      ['tv', 'vision', 'تلفاز', 'الرؤية', 'تلفاز قديم'],
      ['type', 'path', 'آلة كاتبة', 'المسيرة', 'آلة كاتبة قديمة']
    ];
    var d = document.createElement('div');
    d.className = 'xd-desk'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'مكتب الإعلام: اختر قطعة');
    d.innerHTML = '<div class="xd-wall"></div><div class="xd-top"></div><span class="xd-lamp"></span>' +
      '<div class="xd-note"><b>من مكتب الإعلام</b>منذ ١٩٧٠ — اضغط على أي قطعة على المكتب لتقرأ جزءًا من حكاية الوزارة</div>' +
      items.map(function (it) {
        return '<button type="button" class="xd-o xd-' + it[0] + '" data-go="' + it[1] + '"><img src="' + IMG + it[0] + '.webp" alt="' + it[4] + '" draggable="false">' +
          (it[0] === 'tv' ? '<span class="xd-glow"></span>' : '') +
          '<span class="xd-tag"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ico[it[1]] + '</svg>' + it[3] + '</span></button>';
      }).join('') + '<span class="xd-vig"></span>';
    np.parentNode.insertBefore(d, np);
    var target = {
      heads: function () { return document.getElementById('op-heads'); },
      mission: function () { return np.querySelectorAll('.ed article')[1]; },
      vision: function () { return np.querySelectorAll('.ed article')[0]; },
      path: function () { return np.querySelector('h3.sec') || np.querySelector('.lead'); }
    };
    d.addEventListener('click', function (e) {
      var b = e.target.closest('.xd-o'); if (!b) return;
      var t = target[b.dataset.go] && target[b.dataset.go](); if (!t) return;
      var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      var flash = b.dataset.go === 'path' ? (np.querySelector('.lead') || t) : t;
      setTimeout(function () { flash.classList.remove('xd-flash'); void flash.offsetWidth; flash.classList.add('xd-flash'); }, reduce ? 0 : 450);
    });
  })();
})();


}
