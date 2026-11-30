/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* جامعة السلطان قابوس — للكمبيوتر فقط. ملف مولَّد: عدّل «من الهاتف.txt» و«كمبيوتر.js» ثم شغّل «نقل من الهاتف.py». */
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

/* ← من الهاتف: جامعة السلطان قابوس/touches.js 5–51 */
(function () {
  var tries = 0;
  (function wait() {
    var box = document.querySelector('#u-about .x-about'), side = document.querySelector('#u-about .x-side');
    if (!box || !side) { if (tries++ < 60) setTimeout(wait, 120); return; }
    setTimeout(function () { build(box, side); }, 60);   // بعد أن يطوي السكربت المشترك النص
  })();
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  function build(box, side) {
    if (box.querySelector('.x-ig')) return;
    box.classList.remove('x-fold', 'x-open'); box.classList.add('x-ig-on');
    var ig = document.createElement('div'); ig.className = 'x-ig';
    ig.innerHTML =
      '<span class="x-ig-first"><i>١</i>أول جامعة في عُمان</span>' +
      '<ol class="x-ig-tl">' +
        '<li style="--i:0"><b>١٩٨٠</b><span>وعدٌ من السلطان قابوس في العيد الوطني العاشر</span></li>' +
        '<li style="--i:1"><b>١٩٨٢</b><span>بدء البناء</span></li>' +
        '<li style="--i:2"><b>١٩٨٦</b><span>المرسوم ٩/٨٦ واستقبال أول دفعة</span></li>' +
      '</ol>' +
      '<div class="x-ig-st"><div style="--i:0"><b data-n="29">٠</b><small>تخصصًا في الدكتوراه</small></div>' +
        '<div style="--i:1"><b class="w">مجانية</b><small>الدبلوم والبكالوريوس</small></div></div>' +
      '<div class="x-ig-pl"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>' +
        '<span><b>الخوض · مسقط</b><br>عمارة مستوحاة من الطراز العُماني والإسلامي</span></div>';
    var site = box.querySelector('.u-site');
    box.insertBefore(ig, site || null);
    // «الموقع الرسمي» مقابل عنوان «عن الجامعة» جهة اليسار
    var h = document.querySelector('#u-about .u-h');
    if (site && h && !document.querySelector('#u-about .x-site')) {
      var row = document.createElement('div'); row.className = 'x-h-row'; h.parentNode.insertBefore(row, h); row.appendChild(h);
      var a = document.createElement('a'); a.className = 'x-site'; a.href = site.href; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg></i>الموقع الرسمي';
      row.appendChild(a);
    }
    // المستطيل بالحجم نفسه: بارتفاع المستطيل المقابل
    var fit = function () { box.style.height = side.offsetHeight + 'px'; };
    fit(); addEventListener('resize', fit);
    var start = function () {
      ig.classList.add('go');
      var n = ig.querySelector('[data-n]'), to = +n.dataset.n, t0 = null;
      setTimeout(function () {
        (function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1100); n.textContent = ar(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); })(performance.now());
      }, 1350);
    };
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { start(); io.disconnect(); } }, { threshold: .35 }); io.observe(box); } else start();
  }
})();

/* ===== تنسيق الكمبيوتر (فوق المنقول) ===== */
/* ===== «محطات» للكمبيوتر (٣٠ نوفمبر ٢٠٢٦): أربع عشرة محطة بصورها (مجلد SQU-14-Milestones ← الجامعات/صور/squ-ms-*)،
   مرتبة زمنيًا، ولكل محطة سطر ذهبي تحت العنوان: التاريخ ثم أهم معلومة. نسخة الهاتف (٨ محطات) لم تتغيّر. ===== */
(function () {
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var IMG = '/m/img/universities/squ-ms-';
  var ST = [
    { y: 1980, tag: 'الوعد السامي', t: 'الإعلان عن إنشاء الجامعة', d: '١٨ نوفمبر ١٩٨٠', s: 'أعلنها السلطان قابوس في خطاب العيد الوطني العاشر: جامعةٌ لأبناء عُمان', n: '01' },
    { y: 1982, tag: 'التأسيس', t: 'وضع حجر الأساس', d: '٢٠ نوفمبر ١٩٨٢', s: 'السلطان قابوس يضع حجر الأساس في موقع الجامعة بالخوض', n: '02', pos: '50% 35%' },
    { y: 1986, tag: 'مجلس الجامعة', t: 'أول اجتماع لمجلس الجامعة', d: '٢ مارس ١٩٨٦', s: 'برئاسة صاحب السمو السيد فهد بن محمود آل سعيد', n: '03' },
    { y: 1986, tag: 'الافتتاح', t: 'افتتاح الجامعة', d: '٩ نوفمبر ١٩٨٦', s: 'السلطان قابوس يقص شريط الافتتاح الرسمي، بعد استقبال أول دفعة: ٥٥٧ طالبًا وطالبة في خمس كليات', n: '04', pos: '50% 25%', yt: 'rO0XBmxuB-Y' },
    { y: 1986, tag: 'زيارة ملكية', t: 'زيارة الأمير تشارلز والأميرة ديانا', d: '١٢ نوفمبر ١٩٨٦', s: 'الأميرة ديانا تلتقي طالبات الجامعة بعد افتتاحها بثلاثة أيام', n: '11', pos: '50% 30%' },
    { y: 1990, tag: 'الصحة', t: 'افتتاح مستشفى جامعة السلطان قابوس', d: '٦ فبراير ١٩٩٠', s: 'السلطان قابوس يقص شريط افتتاح المستشفى الجامعي', n: '10', pos: '50% 30%' },
    { y: 1990, tag: 'التخريج', t: 'تخريج الدفعة الأولى', d: '٣٠ أكتوبر ١٩٩٠', s: 'السلطان قابوس يسلّم الشهادات، وأول خريج يُنادى باسمه: عبدالله بن راشد العاصمي', n: '05', pos: '50% 25%', yt: '7NiRg36UIuQ' },
    { y: 1991, tag: 'التخريج', t: 'تخريج الدفعة الثانية', d: 'أكتوبر ١٩٩١', s: 'خريجات الدفعة الثانية في صورة جماعية', n: '06', yt: 'VGQX4nruv0M' },
    { y: 1992, tag: 'التخريج', t: 'تخريج الدفعة الثالثة', d: '١٩٩٢', s: 'السلطان قابوس يرعى حفل تخريج الدفعة الثالثة', n: '07', pos: '50% 30%' },
    { y: 1993, tag: 'الكليات', t: 'افتتاح مبنى كلية الآداب', d: '١٦ نوفمبر ١٩٩٣', s: 'افتتاح المبنى الجديد، وقد بدأت الدراسة في الكلية منذ ١٩٨٧', n: '08' },
    { y: 1993, tag: 'الكليات', t: 'افتتاح مبنى كلية التجارة والاقتصاد', d: '١٦ نوفمبر ١٩٩٣', s: 'تُعرف اليوم بكلية الاقتصاد والعلوم السياسية', n: '09' },
    { y: 2002, tag: 'زيارة سامية', t: 'زيارة السلطان قابوس للجامعة', d: '٢٠٠٢', s: 'السلطان قابوس في رحاب جامعته ولقاؤه بأسرة الجامعة', n: '12', pos: '50% 30%', yt: 'udFoYH8krUE' },
    { y: 2010, tag: 'زيارة سامية', t: 'زيارة السلطان قابوس وافتتاح المركز الثقافي', d: '١٨ ديسمبر ٢٠١٠', s: 'السلطان قابوس يزيح الستار عن لوحة افتتاح المركز الثقافي', n: '13', pos: '50% 30%', yt: 'u24I7DQA2gU' },
    { y: 2026, tag: 'احتفال', t: 'أربعون عامًا على افتتاح الجامعة', d: '٩ نوفمبر ٢٠٢٦', s: 'الاحتفال برعاية صاحب السمو السيد ذي يزن بن هيثم آل سعيد', n: '14', yt: '1zMFFBI-c0E' }
  ];
  var tries = 0;
  (function wait() {
    var sec = document.querySelector('.u-page #u-ms'), um = sec && sec.querySelector('.um');
    if (!um) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (sec.querySelector('.x-trip')) return;
    ST.forEach(function (s) { s.img = IMG + s.n + '.jpg'; s.th = IMG + s.n + '-t.jpg'; });
    var odo = function (y) { return '<span class="x-tr-odo" aria-label="' + ar(y) + '">' + String(y).split('').map(function () { return '<i><b>' + '٠١٢٣٤٥٦٧٨٩'.split('').map(function (d) { return '<em>' + d + '</em>'; }).join('') + '</b></i>'; }).join('') + '</span>'; };
    var box = document.createElement('div'); box.className = 'x-trip';
    box.innerHTML =
      '<div class="x-tr-stage">' + ST.map(function (s, i) { return '<img src="' + s.img + '" alt="" loading="lazy" style="object-position:' + (s.pos || '50% 50%') + '" data-i="' + i + '">'; }).join('') +
        '<a class="x-tr-play" target="_blank" rel="noopener" hidden><i>▶</i>شاهد</a>' + odo(ST[0].y) + '<span class="x-tr-tag"></span></div>' +
      '<div class="x-tr-copy"><h3 class="x-tr-t"></h3><p class="x-tr-s"></p></div>' +
      '<div class="x-tr-rail"><svg class="x-tr-line" aria-hidden="true"><path class="bg"/><path class="fg" pathLength="1"/></svg>' +
        ST.map(function (s, i) { return '<button type="button" style="--i:' + i + '" aria-label="' + ar(s.y) + ' ' + esc(s.t) + '"><span class="th"><img src="' + s.th + '" alt="" loading="lazy"></span><small>' + ar(s.y) + '</small></button>'; }).join('') + '</div>';
    um.after(box);
    var $ = function (s) { return box.querySelector(s); };
    var imgs = box.querySelectorAll('.x-tr-stage img'), btns = box.querySelectorAll('.x-tr-rail button');
    var cur = -1, timer = null;
    // الخط المتعرّج يمر بمراكز الصور: الصف الأول من اليمين إلى اليسار، والثاني يعود من اليسار
    function draw() {
      var rail = $('.x-tr-rail'), r = rail.getBoundingClientRect(), pts = [].map.call(btns, function (b) { var t = b.querySelector('.th').getBoundingClientRect(); return [t.left + t.width / 2 - r.left, t.top + t.height / 2 - r.top]; });
      if (!pts.length || !r.width) return;
      var d = 'M' + pts[0][0] + ' ' + pts[0][1];
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i];
        if (Math.abs(a[1] - b[1]) > 4) { var bend = 26; d += ' C' + (a[0] - bend) + ' ' + a[1] + ' ' + (b[0] - bend) + ' ' + b[1] + ' ' + b[0] + ' ' + b[1]; }
        else d += ' L' + b[0] + ' ' + b[1];
      }
      box.querySelectorAll('.x-tr-line path').forEach(function (p) { p.setAttribute('d', d); });
      var fg = $('.x-tr-line .fg'), len = fg.getTotalLength(), seg = [0];
      // نسبة كل محطة على طول الخط، ليمتد الخط الذهبي حتى المحطة الحالية
      var acc = 0, tmp = document.createElementNS('http://www.w3.org/2000/svg', 'path'); $('.x-tr-line').appendChild(tmp);
      for (var k = 1; k < pts.length; k++) { tmp.setAttribute('d', d.split(/ (?=[LC])/).slice(0, k + 1).join(' ')); seg.push(tmp.getTotalLength() / len); }
      tmp.remove(); box.__seg = seg; if (cur >= 0) fg.style.strokeDashoffset = 1 - seg[cur];
    }
    function setOdo(y) {
      box.querySelectorAll('.x-tr-odo i').forEach(function (c, k) { c.firstChild.style.transform = 'translateY(' + (-String(y)[k] * 10) + '%)'; c.style.transitionDelay = (k * .08) + 's'; c.firstChild.style.transitionDelay = (k * .09) + 's'; });
      $('.x-tr-odo').setAttribute('aria-label', ar(y));
    }
    function go(i) {
      if (i === cur) return; cur = i; var s = ST[i];
      imgs.forEach(function (im, k) { im.classList.toggle('on', k === i); });
      btns.forEach(function (b, k) { b.classList.toggle('on', k === i); b.classList.toggle('past', k < i); });
      setOdo(s.y);
      var tag = $('.x-tr-tag'); tag.classList.remove('in'); void tag.offsetWidth; tag.textContent = s.tag; tag.classList.add('in');
      var pl = $('.x-tr-play'); if (s.yt) { pl.href = 'https://www.youtube.com/watch?v=' + s.yt; pl.hidden = false; } else pl.hidden = true;
      var cp = $('.x-tr-copy'); cp.classList.remove('in'); void cp.offsetWidth;
      $('.x-tr-t').innerHTML = esc(s.t).split(' ').map(function (w, k) { return '<span style="--k:' + k + '">' + w + '</span>'; }).join(' ');
      $('.x-tr-s').innerHTML = '<b>' + esc(s.d) + '</b>' + esc(s.s); cp.classList.add('in');
      if (box.__seg) $('.x-tr-line .fg').style.strokeDashoffset = 1 - box.__seg[i];
    }
    function play() { clearInterval(timer); timer = setInterval(function () { go((cur + 1) % ST.length); }, 4800); }
    btns.forEach(function (b, k) { b.addEventListener('click', function () { go(k); play(); }); });
    // سحب الصورة يمينًا أو يسارًا ينقل بين المحطات
    var x0 = null, stg = $('.x-tr-stage');
    stg.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    stg.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go((cur + (dx > 0 ? 1 : -1) + ST.length) % ST.length); play(); } }, { passive: true });
    go(0); draw(); addEventListener('resize', draw); if (document.fonts) document.fonts.ready.then(draw); setTimeout(draw, 900);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { box.classList.add('go'); play(); } else clearInterval(timer); }, { threshold: .4 });
      io.observe(box);
    } else play();
  })();
})();


}
