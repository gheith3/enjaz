/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* جامعة نزوى — للكمبيوتر فقط. ملف مولَّد: عدّل «من الهاتف.txt» و«كمبيوتر.js» ثم شغّل «نقل من الهاتف.py». */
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

/* ← من الهاتف: جامعة نزوى/touches.js 1–98 */
/* تعديلات الموبايل فقط — جامعة نزوى.
   «عن الجامعة»: إنفوجرافيك «صفحات التقويم»: ورقتا تقويم ليومي الإنشاء وأول دفعة، ونمو التخصصات من ٣٠ إلى ١١٠، والانتقال من بركة الموز إلى فرق.
   «محطات»: «ألبوم الصور»: صور المحطات بطاقات مكدّسة بإطار أبيض، تنقلب الأولى إلى الخلف فتظهر التالية. الصور من مكتبة الجامعة.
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

  about('x-nz',
    '<span class="x-nz-top">أول مؤسسة أهلية ذات نفع عام في عُمان</span>' +
    '<div class="x-nz-cal">' +
      '<div class="pg" style="--i:0"><i></i><b>٣</b><span>يناير ٢٠٠٤</span><small>قرار الإنشاء<br>١/٢٠٠٤</small></div>' +
      '<div class="pg" style="--i:1"><i></i><b>١٦</b><span>أكتوبر ٢٠٠٤</span><small>أول دفعة<br>من الطلبة</small></div></div>' +
    '<div class="x-nz-grow"><p>التخصصات</p>' +
      '<div><small>البداية</small><i><u style="--w:27%"></u></i><b>٣٠</b></div>' +
      '<div><small>اليوم</small><i><u style="--w:100%"></u></i><b data-n="110">٠</b></div>' +
      '<em>بكالوريوس · ماجستير · دكتوراه</em></div>' +
    '<div class="x-nz-mv"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/></svg><b>بركة الموز</b><small>الحرم المبدئي</small></span>' +
      '<i aria-hidden="true"></i><span class="on"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2" fill="#fff"/></svg><b>فرق</b><small>الحرم الرئيس</small></span></div>',
    function (ig) { count(ig.querySelector('[data-n]'), 1500, 1300); });

  stations([
    { y: 2004, tag: 'الإنشاء', t: 'قرار الإنشاء', s: 'رقم ١/٢٠٠٤ في ٣ يناير', img: 'early-sign-2008' },
    { y: 2004, tag: 'البداية', t: 'أول دفعة من الطلبة', s: 'في الحرم المبدئي ببركة الموز (١٦ أكتوبر)', img: 'early-campus-2008' },
    { y: 2010, tag: 'الحرم الرئيس', t: 'مباني الحرم الرئيس', s: 'عقد المجموعة الأولى بـ٣٥٫٧ مليون ريال', img: 'yt:MWAxgZfFLzc' },
    { y: 2022, tag: 'التخريج', t: 'الدفعة الرابعة عشرة', s: 'تخريج ٢١٦٣ خريجًا وخريجة', img: 'grad-14' },
    { y: 2025, tag: 'التخريج', t: 'الدفعة الثامنة عشرة', s: 'تخريج ١٥٧٨ خريجًا وخريجة', img: 'grad-18-stage' }
  ], function (box, ST) {
    box.classList.add('x-pl');
    box.innerHTML = '<div class="x-pl-stack">' + ST.map(function (s, i) {
        return '<figure class="x-pl-card" data-i="' + i + '"><span class="x-pl-ph">' + (s.img ? '<img src="' + s.img + '" alt="" loading="lazy">' : '') + '<em>' + esc(s.tag) + '</em></span>' +
          '<figcaption><b>' + ar(s.y) + '</b><span><strong>' + esc(s.t) + '</strong><small>' + esc(s.s) + '</small></span></figcaption></figure>'; }).join('') + '</div>' +
      '<div class="x-pl-nav">' + ST.map(function (s, i) { return '<button type="button" aria-label="' + ar(s.y) + ' ' + esc(s.t) + '"></button>'; }).join('') + '</div>';
    var cards = [].slice.call(box.querySelectorAll('.x-pl-card')), dots = box.querySelectorAll('.x-pl-nav button'), cur = 0, timer, n = ST.length;
    function lay() { cards.forEach(function (c, k) { var d = (k - cur + n) % n; c.style.setProperty('--d', d); c.classList.toggle('top', d === 0); c.style.zIndex = n - d; }); dots.forEach(function (b, k) { b.classList.toggle('on', k === cur); }); }
    function go(i, dir) {
      if (i === cur) return; var old = cards[cur];
      old.classList.remove('out', 'outr'); void old.offsetWidth; old.classList.add(dir < 0 ? 'outr' : 'out');
      setTimeout(function () { old.classList.remove('out', 'outr'); }, 650);
      cur = i; setTimeout(lay, 260);
    }
    function next() { go((cur + 1) % n, 1); }
    function play() { clearInterval(timer); timer = setInterval(next, 4600); }
    dots.forEach(function (b, k) { b.addEventListener('click', function () { go(k, 1); play(); }); });
    var st = box.querySelector('.x-pl-stack'), x0 = null;
    st.addEventListener('click', function () { next(); play(); });
    st.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    st.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go(dx < 0 ? (cur + 1) % n : (cur - 1 + n) % n, dx < 0 ? 1 : -1); play(); } }, { passive: true });
    lay();
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { box.classList.add('go'); play(); } else clearInterval(timer); }, { threshold: .4 }); io.observe(box);
  });
})();

}
