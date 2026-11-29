/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* جامعة ظفار — للكمبيوتر فقط. ملف مولَّد: عدّل «من الهاتف.txt» و«كمبيوتر.js» ثم شغّل «نقل من الهاتف.py». */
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

/* ← من الهاتف: جامعة ظفار/touches.js 1–83 */
/* تعديلات الموبايل فقط — جامعة ظفار.
   «عن الجامعة»: إنفوجرافيك «الحرم والاعتماد»: الوحيدة في ظفار، مخطط حرم يُرسم ومساحته ٤٥٠ ألف م²، عشرة طلاب يضيئون (١٠ آلاف طالب)، ختم الاعتماد ٢٠١٨.
   «محطات»: «الطريق»: صورة الحرم في الأعلى، ثم طريق متعرّج تتناوب المحطات على جانبيه وتظهر واحدة بعد الأخرى مع النزول.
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


}
