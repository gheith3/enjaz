/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — المؤسسات.
   للمعاينة فقط: إن كانت المؤسسات المميزة أقل من ٣، تُكمَّل ببطاقتين فارغتين باسم تنمية نفط عُمان وصحار الدولي
   ليُرى شكل الصف. عند النقل إلى الموقع لا يُنقل هذا الملف: تُضاف المؤسستان في لوحة التحكم وتُعلَّم «مؤسسة مميزة». */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var WANT = ['تنمية نفط عُمان', 'صحار الدولي'];
  function fill() {
    var wrap = document.querySelector('.od-spot-wrap');
    if (!wrap || wrap.querySelector('.x-soon')) return;
    var have = [].map.call(wrap.querySelectorAll('.od-spot b'), function (b) { return b.textContent; }).join(' ');
    var missing = WANT.filter(function (n) { return have.indexOf(n) < 0; });
    missing.slice(0, 3 - wrap.querySelectorAll('.od-spot').length).forEach(function (name) {
      var d = document.createElement('div'); d.className = 'od-spot x-soon'; d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<span class="x-soon-ic">+</span><b>' + name + '</b><small>تُضاف من لوحة التحكم<br>وتُعلَّم «مؤسسة مميزة»</small>';
      wrap.appendChild(d);
    });
  }
  fill();
  var list = document.getElementById('od-list');
  if (list) new MutationObserver(fill).observe(list, { childList: true, subtree: true });
})();

/* ===== صفحة المؤسسات: ثلاثة خيارات للاختيار (٢٧ نوفمبر): ‎?x-oopt=1 «الدليل»، ‎?x-oopt=2 «جدار الشعارات»، ‎?x-oopt=3 «القطاعات».
   رأس الصفحة (صور جلالة السلطان ورسالته) باقٍ كما هو، وما تحته يُبنى من بيانات الصفحة نفسها (القطاعات، المؤسسات، شعاراتها،
   المؤسسة المميّزة)، بلا تحميل جديد. البحث في الخيارات يعمل في الصفحة نفسها. ===== */
(function () {
  // المعتمد (٢٧ نوفمبر): الخيار ٣ «القطاعات» بالقوائم المنسدلة هو الافتراضي؛ ‎?x-oopt=1 أو 2 لمعاينة الخيارين الآخرين
  var opt = +((''.match(/x/) || [])[1] || 3);
  if (!opt || !matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var COL = { gov: '#0C7F89', mil: '#4E6B3A', pvt: '#B7892F', edu: '#8E6A2C', sport: '#B5413B' };
  var NAME = { gov: 'الحكومية', mil: 'العسكرية', pvt: 'الخاصة', edu: 'الأكاديمية', sport: 'الرياضية' };
  var tries = 0;
  (function wait() {
    var secs = document.querySelectorAll('.od-sector');
    if (!secs.length) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (document.querySelector('.xo-orgs')) return;
    // (١ ديسمبر) في الموقع المنشور روابط البطاقات كاملة (https://injazat.om/…) فلا تطابق جدول الشعارات (MLOGO) ولا قائمة الإخفاء ← نسبية
    [].forEach.call(document.querySelectorAll('a.oc[href^="http"]'), function (a) {
      try { var u = new URL(a.href); if (u.origin === location.origin) a.setAttribute('href', u.pathname + u.search + u.hash); } catch (e) {}
    });
    var S = [].map.call(secs, function (s) {
      var k = (s.className.match(/s-(gov|mil|pvt|edu|sport)/) || [])[1] || 'gov';
      var items = [].map.call(s.querySelectorAll('a.oc:not(.oc-all)'), function (a) { var im = a.querySelector('img'), ol = a.querySelector('.oc-logo'); return { href: a.getAttribute('href'), logo: im ? im.getAttribute('src') : '', art: !im && ol ? ol.innerHTML : '', name: (a.querySelector('.oc-t b') || {}).textContent || '', type: (a.querySelector('.oc-t small') || {}).textContent || '' }; });
      var all = s.querySelector('a.oc-all'), more = all ? +((all.textContent.match(/[٠-٩\d]+/) || ['0'])[0].replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); })) : 0;
      return { k: k, id: s.id, title: (s.querySelector('h2') || {}).textContent || '', icon: (s.querySelector('.od-glyph') || {}).innerHTML || '', items: items, all: all ? all.getAttribute('href') : '', total: items.length + more };
    });
    // شعارات القطاع العسكري الرسمية (من المستخدم، ٢٧ نوفمبر) بدل الدرع المرسوم؛ عند النشر تُرفع في لوحة التحكم لكل مؤسسة
    var MLOGO = { '/organizations/royal-navy-of-oman': 'navy', '/organizations/royal-air-force-of-oman': 'airforce', '/organizations/royal-army-of-oman': 'army', '/organizations/royal-oman-police': 'police',
      // (٢٨ نوفمبر) الوزارات: شعار الدولة وحده من شعار كل وزارة، بالمقاس واللون نفسيهما (الاسم مكتوب تحت البطاقة)
      '/organizations/mcsy': 'min-mcsy', '/organizations/ministry-heritage-tourism': 'min-heritage', '/organizations/ministry-of-information': 'min-info', '/organizations/ministry-of-health': 'min-health', '/organizations/oman-investment-authority': 'min-oia' };
    S.forEach(function (s) { s.items.forEach(function (o) { var m = MLOGO[(o.href || '').replace(/\/+$/, '')]; if (m) { o.logo = '/m/img/organizations/' + m + '.png'; o.art = ''; } }); });
    S.forEach(function (sector) {
      if (sector.k !== 'gov') return;
      sector.items.forEach(function (item) {
        var logo = MLOGO[(item.href || '').replace(/\/+$/, '')];
        if (logo && logo.startsWith('min-')) item.cardLogo = '/m/img/organizations/' + logo + '-stack.png';
      });
    });
    // (٢٧ نوفمبر) لا تظهر وزارة الدفاع ولا الحرس السلطاني في القائمة
    var HIDE = ['/organizations/ministry-of-defence', '/organizations/royal-guard-of-oman']; if (matchMedia('(max-width: 1099.98px)').matches) HIDE.push('/organizations/oman-investment-authority');   // (٢٧ ديسمبر) جهاز الاستثمار العُماني للكمبيوتر فقط
    S.forEach(function (s) { s.items = s.items.filter(function (o) { return HIDE.indexOf((o.href || '').replace(/\/+$/, '')) < 0; }); s.total = s.items.length + Math.max(0, s.total - s.items.length - 0); });
    S.forEach(function (s) { if (s.k !== 'edu') s.total = s.items.length; });
    // المعتمد: الجامعات والكليات لها صفحتها، فلا تظهر هنا
    if (opt === 3) S = S.filter(function (s) { return s.k !== 'edu'; });
    var spot = document.querySelector('.od-spot:not(.x-soon)'), F = null;
    if (spot) F = { href: spot.getAttribute('href'), logo: (spot.querySelector('img') || {}).src || '', name: (spot.querySelector('.od-spot-t b') || {}).textContent || '', line: (spot.querySelector('.od-spot-line') || {}).textContent || '', areas: [].map.call(spot.querySelectorAll('.od-spot-areas i'), function (i) { return i.textContent; }) };
    var LG = function (o) { return o.logo ? '<img src="' + esc(o.logo) + '" alt="" loading="lazy">' : (o.art || ''); };
    var total = S.reduce(function (n, s) { return n + s.total; }, 0);
    document.documentElement.classList.add('x-oopt');
    var box = document.createElement('div'); box.className = 'wrap xo-orgs xo' + opt;
    var feat = F ? '<a class="xo-feat" href="' + esc(F.href) + '"><span class="lg"><img src="' + esc(F.logo) + '" alt=""></span><span class="t"><small>مؤسسة مميّزة</small><b>' + esc(F.name) + '</b><em>' + esc(F.line) + '</em></span><i class="go">←</i></a>' : '';
    var search = '<label class="xo-q"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input type="search" placeholder="ابحث في ' + ar(total) + ' مؤسسة"></label>';
    var more = function (s) { return s.all && s.total > s.items.length ? '<a class="xo-more" href="' + esc(s.all) + '">كل ' + esc(s.title.replace(/^المؤسسات\s*/, '')) + ' <b>' + ar(s.total) + '</b> ←</a>' : ''; };

    if (opt === 1) {
      box.innerHTML = search + '<div class="xo-seg">' + '<button class="on" data-k="">الكل</button>' + S.map(function (s) { return '<button data-k="' + s.k + '" style="--c:' + COL[s.k] + '">' + NAME[s.k] + '</button>'; }).join('') + '</div>' + feat +
        S.map(function (s) { return '<section class="xo-grp" data-k="' + s.k + '" style="--c:' + COL[s.k] + '"><h3><i>' + s.icon + '</i>' + esc(s.title) + '<b>' + ar(s.total) + '</b></h3><ul>' +
          s.items.map(function (o) { return '<li><a href="' + esc(o.href) + '"><span class="lg">' + LG(o) + '</span><span class="t"><b>' + esc(o.name) + '</b><small>' + esc(o.type) + '</small></span><i class="go">‹</i></a></li>'; }).join('') + '</ul>' + more(s) + '</section>'; }).join('');
    }
    if (opt === 2) {
      box.innerHTML = '<div class="xo-sec5">' + S.map(function (s) { return '<a href="#xo-' + s.k + '" style="--c:' + COL[s.k] + '"><i>' + s.icon + '</i><b>' + ar(s.total) + '</b><small>' + NAME[s.k] + '</small></a>'; }).join('') + '</div>' + search + feat +
        S.map(function (s) { return '<section class="xo-grp" id="xo-' + s.k + '" data-k="' + s.k + '" style="--c:' + COL[s.k] + '"><h3><span>' + esc(s.title) + '</span><b>' + ar(s.total) + '</b></h3><div class="xo-wall">' +
          s.items.map(function (o) { return '<a href="' + esc(o.href) + '"><span class="lg">' + LG(o) + '</span><b>' + esc(o.name) + '</b></a>'; }).join('') + '</div>' + more(s) + '</section>'; }).join('');
    }
    if (opt === 3) {
      // المؤسسات المميّزة: عنوان بخلفية ذهبية، وثلاث بطاقات بشعارات على ألواح يدور حولها إطار ذهبي.
      // وزارة الثقافة والرياضة والشباب من الموقع؛ وتنمية نفط عُمان وصحار الدولي للمعاينة (تُضافان في لوحة التحكم وتُعلَّمان «مميزة»).
      var FT = (F ? [{ href: F.href, logo: F.logo, name: F.name, line: F.line }] : []).concat([
        { href: '', logo: '/m/img/organizations/pdo-stacked.png', name: 'تنمية نفط عُمان', line: 'الشركة الرئيسية لاستكشاف النفط والغاز وإنتاجهما في سلطنة عُمان', wide: 1 },
        { href: '', logo: '/m/img/organizations/sohar-dark.svg', name: 'صحار الدولي', line: 'مصرف عُماني يقدّم خدماته للأفراد والشركات', wide: 1 }]);
      feat = '<section class="xo-ft"><h3><i>★</i><span>المؤسسات المميّزة</span><i>★</i></h3><div class="xo-ft-in">' + FT.map(function (o, i) {
        var tag = o.href ? 'a' : 'div';
        return '<' + tag + ' class="xo-fc" style="--i:' + i + '"' + (o.href ? ' href="' + esc(o.href) + '"' : '') + '><span class="pl' + (o.wide ? ' w' : '') + '"><img src="' + esc(o.logo) + '" alt=""></span><span class="t"><b>' + esc(o.name) + '</b><em>' + esc(o.line) + '</em></span>' + (o.href ? '<i class="go">←</i>' : '<small class="soon">قريبًا</small>') + '</' + tag + '>';
      }).join('') + '</div></section>';
      box.innerHTML = search + feat + '<div class="xo-acc">' + S.map(function (s, i) {
        return '<section class="xo-grp' + (i ? '' : ' open') + '" data-k="' + s.k + '" style="--c:' + COL[s.k] + '"><button type="button" class="hd"><i>' + s.icon + '</i><span><b>' + esc(s.title) + '</b><small>' + ar(s.total) + ' مؤسسة</small></span>' +
          '<span class="stk">' + s.items.filter(function (o) { return o.logo; }).slice(0, 4).map(function (o) { return '<img src="' + esc(o.logo) + '" alt="">'; }).join('') + '</span><em>⌄</em></button>' +
          '<div class="bd"><div class="in">' + s.items.map(function (o) { if (o.cardLogo) return '<a class="xo-ministry" href="' + esc(o.href) + '"><span class="lg"><img src="' + esc(o.cardLogo) + '" alt=""></span><b>' + esc(o.name) + '</b></a>'; return '<a href="' + esc(o.href) + '"><span class="lg">' + LG(o) + '</span><b>' + esc(o.name) + '</b></a>'; }).join('') + more(s) + '</div></div></section>'; }).join('') + '</div>';
      // المؤسسات الحكومية مفتوحة دائمًا، وبقية القطاعات تنفتح واحدًا واحدًا
      // (٢٧ نوفمبر) كل القطاعات مغلقة في البداية، ومنها الحكومية، والسهم يتحرك في كلها
      var openG = function (g, force) { var was = g.classList.contains('open'); box.querySelectorAll('.xo-acc .xo-grp').forEach(function (x) { x.classList.remove('open'); }); if (!was || force) { g.classList.add('open'); } };
      box.querySelectorAll('.xo-acc .xo-grp').forEach(function (x) { x.classList.remove('open', 'pin'); });
      box.querySelectorAll('.xo-acc .hd').forEach(function (b) { b.addEventListener('click', function () { openG(b.parentNode); }); });
      box.querySelectorAll('.xo-acc .bd .in > a:not(.xo-more)').forEach(function (a, i) { a.style.setProperty('--j', [].indexOf.call(a.parentNode.children, a)); });
      // الشريط الملوّن مكان شريط الأرقام في رأس الصفحة: لمس القطاع يفتح قائمته وينزل إليها
      var led = document.querySelector('.od-ledger');
      if (led && !document.querySelector('.od-head .xo-sec5')) {
        var strip = document.createElement('div'); strip.className = 'xo-sec5';
        strip.innerHTML = S.map(function (s) { return '<a href="#xo-' + s.k + '" data-k="' + s.k + '" style="--c:' + COL[s.k] + '"><i>' + s.icon + '</i><b>' + ar(s.total) + '</b><small>' + NAME[s.k] + '</small></a>'; }).join('');
        led.after(strip); led.classList.add('x-off');
        strip.addEventListener('click', function (e) { var a = e.target.closest('a'); if (!a) return; e.preventDefault(); var g = box.querySelector('.xo-grp[data-k="' + a.getAttribute('data-k') + '"]'); if (!g) return; openG(g, true); setTimeout(function () { g.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80); });
      }
      box.querySelectorAll('.xo-acc .xo-grp').forEach(function (g) { g.id = 'xo-' + g.getAttribute('data-k'); });
    }
    var list = document.getElementById('od-list'); list.parentNode.insertBefore(box, list);
    // البحث والتصفية في الصفحة نفسها
    var q = box.querySelector('.xo-q input'), seg = '';
    var apply = function () {
      var t = (q.value || '').trim();
      box.querySelectorAll('.xo-grp').forEach(function (g) {
        var n = 0; g.querySelectorAll('li, .xo-wall > a, .bd .in > a:not(.xo-more)').forEach(function (a) { var ok = !t || a.textContent.indexOf(t) >= 0; a.hidden = !ok; if (ok) n++; });
        g.hidden = (seg && g.getAttribute('data-k') !== seg) || (t && !n);
        if (t && n && opt === 3) g.classList.add('open');
      });
    };
    q.addEventListener('input', apply);
    box.querySelectorAll('.xo-seg button').forEach(function (b) { b.addEventListener('click', function () { seg = b.getAttribute('data-k'); box.querySelectorAll('.xo-seg button').forEach(function (x) { x.classList.toggle('on', x === b); }); apply(); }); });
  })();
})();

/* ===== لمسات ختامية لصفحة المؤسسات (٢٧ نوفمبر): عدّاد للشريط الملوّن، نتيجة البحث، شارة «مميّزة» داخل القوائم، ودعوة ختامية ===== */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var en = function (s) { return +String(s).replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }).replace(/\D/g, ''); };
  var tries = 0;
  (function wait() {
    var box = document.querySelector('.xo-orgs.xo3'), strip = document.querySelector('.od-head .xo-sec5');
    if (!box || !strip) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (box.__x) return; box.__x = 1;
    // ١) الأرقام في الشريط الملوّن تعدّ تصاعديًا عند ظهورها
    var bs = strip.querySelectorAll('b');
    var run = function () { bs.forEach(function (b, i) { var to = en(b.textContent), t0 = null; setTimeout(function () { (function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 900); b.textContent = ar(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); })(performance.now()); }, 250 + i * 120); }); };
    new IntersectionObserver(function (es, io) { if (es[0].isIntersecting) { run(); io.disconnect(); } }, { threshold: .5 }).observe(strip);
    // ٢) نتيجة البحث: العدد، ورسالة إن لم يوجد شيء
    var q = box.querySelector('.xo-q input'), res = document.createElement('p'); res.className = 'xo-res'; res.hidden = true;
    box.querySelector('.xo-q').after(res);
    q.addEventListener('input', function () {
      setTimeout(function () {
        var t = q.value.trim(); if (!t) { res.hidden = true; return; }
        var n = [].filter.call(box.querySelectorAll('.bd .in > a:not(.xo-more)'), function (a) { return !a.hidden && !a.closest('.xo-grp').hidden; }).length;
        res.hidden = false; res.classList.toggle('none', !n);
        res.textContent = n ? (n === 1 ? 'مؤسسة واحدة تطابق «' + t + '»' : n === 2 ? 'مؤسستان تطابقان «' + t + '»' : ar(n) + (n <= 10 ? ' مؤسسات تطابق «' : ' مؤسسة تطابق «') + t + '»') : 'لا توجد مؤسسة باسم «' + t + '»؛ جرّب كلمة أخرى';
      }, 0);
    });
    // ٣) شارة «مميّزة» على المؤسسات المميّزة داخل القوائم
    var feat = [].map.call(box.querySelectorAll('.xo-fc[href]'), function (a) { return a.getAttribute('href'); });
    // (٢٧ نوفمبر) أُلغيت شارة النجمة بطلب المستخدم
    // ٥) دعوة ختامية
    if (!box.querySelector('.xo-cta')) {
      var c = document.createElement('a'); c.className = 'xo-cta'; c.href = '/contact';
      c.innerHTML = '<span class="ic">+</span><span class="t"><b>تعرف مؤسسة عُمانية لها إنجازات؟</b><small>شاركنا بها، نوثّق كل إنجاز بمصادره</small></span><i>←</i>';
      box.appendChild(c);
    }
  })();
})();

/* (٣٠ نوفمبر · كما في الكمبيوتر) ١) «بخطّ يدي جلالة السلطان المعظم» فوق الرسالة */
(function () {
  var tries = 0;
  (function wait() {
    var l = document.querySelector('.od-letter'), s = l && l.querySelector('.od-letter-t small');
    if (!s) { if (tries++ < 80) setTimeout(wait, 150); return; }
    s.textContent = 'بخطّ يدي جلالة السلطان المعظم';
    l.setAttribute('aria-label', 'اقرأ رسالة جلالة السلطان المعظم بخط يديه');
  })();
})();

/* (٣٠ نوفمبر · كما في الكمبيوتر) ٣) المؤسسات المميّزة: شعار وزارة الثقافة والرياضة والشباب الأصلي كاملًا (الوصف يُخفى في touches.css) */
(function () {
  var tries = 0;
  (function wait() {
    var a = document.querySelector('.xo-ft a.xo-fc[href$="/organizations/mcsy"] img');
    if (!a) { if (tries++ < 80) setTimeout(wait, 150); return; }
    a.src = '/m/img/organizations/min-mcsy-crop.png';
  })();
})();

/* (٣٠ نوفمبر · كما في الكمبيوتر) ٥) القطاعات المنسدلة: عند الرجوع إلى الصفحة (مثلًا بعد فتح وزارة الإعلام) يبقى القطاع منسدلًا كما تُرك
   والصفحة في مكانها، للتنقل بين الوزارات. الحالة في الجلسة فقط. */
(function () {
  var K = 'xm-org-open', KY = 'xm-org-y';
  var get = function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} };
  var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type;
  var tries = 0;
  (function wait() {
    var G = document.querySelectorAll('.xo-acc .xo-grp');
    if (!G.length || !document.querySelector('.xo-acc .xo-grp .hd')) { if (tries++ < 80) setTimeout(wait, 120); return; }
    var save = function () {
      set(K, [].filter.call(document.querySelectorAll('.xo-acc .xo-grp'), function (g) { return g.classList.contains('open'); }).map(function (g) { return g.getAttribute('data-k'); }).join(','));
    };
    var saved = get(K);
    if (saved !== null && nav === 'back_forward') {
      var keys = saved ? saved.split(',') : [];
      G.forEach(function (g) { g.classList.toggle('open', keys.indexOf(g.getAttribute('data-k')) >= 0); });
      var y = +get(KY);
      if (y) { var h = document.documentElement, sb = h.style.scrollBehavior; h.style.scrollBehavior = 'auto'; requestAnimationFrame(function () { scrollTo(0, y); setTimeout(function () { scrollTo(0, y); h.style.scrollBehavior = sb; }, 350); }); }
    }
    document.querySelectorAll('.xo-acc .hd').forEach(function (b) { b.addEventListener('click', function () { setTimeout(save, 0); }); });
    document.addEventListener('click', function (e) { var a = e.target.closest('.xo-acc a[href]'); if (a) { save(); set(KY, String(Math.round(scrollY))); } }, true);
    addEventListener('pagehide', function () { save(); set(KY, String(Math.round(scrollY))); });
    save();
  })();
})();

/* ٣٠ نوفمبر ٢٠٢٦ — (الهاتف، كالكمبيوتر) شعارات الاتحادات الشفافة: يضع الصورة المحددة في --fed-art مصدرًا للشعار (يعمل في كل المتصفحات ومنها Firefox). */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var tries = 0;
  (function wait() {
    var links = document.querySelectorAll('.xo-grp[data-k="sport"] a');
    if (!links.length) { if (tries++ < 80) setTimeout(wait, 120); return; }
    links.forEach(function (a) {
      var img = a.querySelector('.lg img'), v = getComputedStyle(a).getPropertyValue('--fed-art').trim();
      var m = v.match(/^url\(\s*["']?(.*?)["']?\s*\)$/);
      if (img && m && img.getAttribute('src') !== m[1]) { img.removeAttribute('srcset'); img.setAttribute('src', m[1]); }
    });
  })();
})();

/* ٣٠ نوفمبر ٢٠٢٦ — أسماء الاتحادات (الهاتف) في سطرين: حجم خط واحد لكل الأسماء، يصغر حتى يتّسع أطولها في سطرين */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  function fit() {
    var bs = [].filter.call(document.querySelectorAll('.xo-grp[data-k="sport"] .bd .in > a:not(.xo-more) > b'), function (b) { return b.offsetParent; });
    if (!bs.length) return false;
    var size = 12;
    var over = function () { return bs.some(function (b) { var lh = parseFloat(getComputedStyle(b).lineHeight); return b.scrollHeight > lh * 2.5; }); };   // سطران (مع هامش التقريب)، لا ثلاثة
    bs.forEach(function (b) { b.style.setProperty('font-size', size + 'px', 'important'); });
    while (size > 8 && over()) { size -= .25; bs.forEach(function (b) { b.style.setProperty('font-size', size + 'px', 'important'); }); }
    return true;
  }
  // القائمة تُفتح عند الضغط: يُضبط الحجم حين تظهر الأسماء، وعند تغيّر المقاس
  document.addEventListener('click', function () { setTimeout(fit, 60); setTimeout(fit, 450); }, true);
  addEventListener('resize', function () { setTimeout(fit, 120); });
  if (document.fonts) document.fonts.ready.then(fit);
})();

}
