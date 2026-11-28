/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — جامعة التقنية والعلوم التطبيقية: «عن الجامعة» إنفوجرافيك متحرك بدل النص، في المستطيل نفسه.
   القصة من النبذة نفسها من الأعلى إلى الأسفل: الأكبر في التعليم العالي ← الجذور ١٩٨٤ ← دمج الكليات في جامعة واحدة
   بالمرسوم ٧٦/٢٠٢٠ ← ٤٦ ألف طالب في ١١ فرعًا ← سلّم الدرجات ← رؤية عُمان ٢٠٤٠.
   عند النقل إلى الموقع: تُضاف هذه الحقائق حقولًا في لوحة التحكم ويُبنى القسم منها. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var tries = 0;
  (function wait() {
    var box = document.querySelector('#u-about .x-about'), side = document.querySelector('#u-about .x-side');
    if (!box || !side) { if (tries++ < 60) setTimeout(wait, 120); return; }
    build(box, side);
  })();
  function build(box, side) {
    if (box.querySelector('.x-ut')) return;
    box.classList.remove('x-fold', 'x-open'); box.classList.add('x-ut-on');
    var ig = document.createElement('div'); ig.className = 'x-ut';
    ig.innerHTML =
      '<span class="x-ut-top"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"/></svg>الأكبر للتعليم العالي في عُمان</span>' +
      '<div class="x-ut-root"><b>١٩٨٤</b><span><em>الجذور</em>الكلية الفنية الصناعية العُمانية بمبادرة من السلطان قابوس</span></div>' +
      '<div class="x-ut-merge">' +
        '<div class="x-ut-src"><span style="--i:0">الكليات التقنية</span><span style="--i:1">كليات العلوم التطبيقية</span><span style="--i:2">كلية التربية بالرستاق</span></div>' +
        '<svg class="x-ut-flow" viewBox="0 0 180 30" preserveAspectRatio="none" aria-hidden="true">' +
          '<path pathLength="1" d="M150 0 C150 18 90 12 90 30"/><path pathLength="1" d="M90 0 L90 30"/><path pathLength="1" d="M30 0 C30 18 90 12 90 30"/></svg>' +
        '<div class="x-ut-one"><i>٢٠٢٠</i><span><b>جامعة حكومية واحدة</b><small>بالمرسوم السلطاني <bdi dir="ltr">٧٦/٢٠٢٠</bdi></small></span></div>' +
      '</div>' +
      '<div class="x-ut-num"><div><b data-n="46">٠</b><span>ألف<br>طالب وطالبة</span></div>' +
        '<p><i>' + Array(12).join('<u></u>') + '</i><small>في ١١ فرعًا</small></p></div>' +
      '<div class="x-ut-deg"><small class="x-ut-cap">تمنح</small><ol>' +
        ['دبلوم', 'دبلوم متقدم', 'بكالوريوس', 'ماجستير'].map(function (d, i) { return '<li style="--i:' + i + '"><i></i><span>' + d + '</span></li>'; }).join('') + '</ol></div>' +
      '<div class="x-ut-vis"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>' +
        '<span>انسجامًا مع <b>رؤية عُمان ٢٠٤٠</b></span></div>';
    var site = box.querySelector('.u-site');
    box.insertBefore(ig, site || null);
    // «الموقع الرسمي» مقابل عنوان «عن الجامعة» جهة اليسار (كما في جامعة السلطان قابوس)
    var h = document.querySelector('#u-about .u-h');
    if (site && h && !document.querySelector('#u-about .x-site')) {
      var row = document.createElement('div'); row.className = 'x-h-row'; h.parentNode.insertBefore(row, h); row.appendChild(h);
      var a = document.createElement('a'); a.className = 'x-site'; a.href = site.href; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = '<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg></i>الموقع الرسمي';
      row.appendChild(a);
    }
    // المستطيل بالحجم نفسه: بارتفاع مستطيل الفروع المقابل
    // المستطيلان بارتفاع واحد: يمتد مستطيل الفروع ليساوي الإنفوجرافيك (انظر touches.css)
    box.style.height = '';
    var start = function () {
      ig.classList.add('go');
      var n = ig.querySelector('[data-n]'), to = +n.dataset.n, t0 = null;
      setTimeout(function () {
        (function step(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1200); n.textContent = ar(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); })(performance.now());
      }, 1700);
    };
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { start(); io.disconnect(); } }, { threshold: .3 }); io.observe(box); } else start();
  }
})();

/* ===== الفروع (٢٦ نوفمبر): «خط الفروع» بدل المستطيلات، رقم ١١ في الأعلى، وخط ذهبي يمر بالفروع واحدًا واحدًا
   وضوء يسري عليه. الأسماء من الصفحة نفسها، وما بين القوسين يصير سطرًا صغيرًا تحت الاسم. ===== */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var tries = 0;
  (function wait() {
    var br = document.querySelector('#u-about .x-side .u-br');
    if (!br) { if (tries++ < 60) setTimeout(wait, 120); return; }
    if (br.querySelector('.x-brl')) return;
    var names = [].map.call(br.querySelectorAll(':scope > div > span'), function (e) { return e.textContent.trim(); });
    var el = document.createElement('div'); el.className = 'x-brl';
    el.innerHTML = '<div class="x-brl-hd"><b>' + ar(names.length) + '</b><span>فرعًا<small>في محافظات السلطنة</small></span></div>' +
      '<ol>' + names.map(function (n, i) { var m = n.match(/^(.*?)\s*\((.*)\)\s*$/); return '<li style="--i:' + i + '"><span>' + esc(m ? m[1] : n) + (m ? '<small>' + esc(m[2]) + '</small>' : '') + '</span></li>'; }).join('') + '</ol>';
    br.appendChild(el); br.classList.add('x-brl-on'); br.closest('.x-side').classList.add('x-brl-side');
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { el.classList.add('go'); io.disconnect(); } }, { threshold: .25 }); io.observe(el); } else el.classList.add('go');
  })();
})();

/* ===== «محطات» (٢٦ نوفمبر): من وحي «رحلة عبر الزمن» في جامعة السلطان قابوس، بشكل آخر:
   بطاقة المحطة فيها أيقونة ذهبية تُرسم، وسنة متدحرجة، وسنة شفافة كبيرة في الخلفية، والعنوان والوصف.
   وتحتها «مسطرة الزمن» من ١٩٨٤ إلى ٢٠٢٣ بمقياس حقيقي: كل محطة في موضع سنتها، ومؤشر مضيء ينتقل إليها.
   تتبدل وحدها حين يظهر القسم، ويُنتقل بلمس المسطرة أو بسحب البطاقة. المحطات من الصفحة نفسها، والأيقونة والوسم والصياغة هنا.
   عند النقل إلى الموقع: يُضاف للمحطة في لوحة التحكم وسم وأيقونة ووصف قصير. ===== */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var IC = {
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/><circle cx="12" cy="12" r="6.6"/>',
    pins: '<path d="M7 11.5s-3.5-3-3.5-5.6a3.5 3.5 0 0 1 7 0C10.5 8.5 7 11.5 7 11.5z"/><path d="M17 11.5s-3.5-3-3.5-5.6a3.5 3.5 0 0 1 7 0c0 2.6-3.5 5.6-3.5 5.6z"/><path d="M12 21.5s-3.5-3-3.5-5.6a3.5 3.5 0 0 1 7 0c0 2.6-3.5 5.6-3.5 5.6z"/>',
    rise: '<path d="M3 21h18"/><path d="M5 21v-6h3v6M10.5 21V10h3v11M16 21V5h3v16"/><path d="M4 9l5-4 4 3 6-5"/>',
    pin: '<path d="M12 21.5s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10.5" r="2.4"/>',
    scroll: '<path d="M7 3.5h11a2 2 0 0 1 2 2v1H9"/><path d="M9 5.5v13a2 2 0 0 1-4 0v-2h11v2a2 2 0 0 1-2 2H7"/><path d="M12 9.5h5M12 12.5h5"/>',
    cap: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.2c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.2"/><path d="M21.5 9.5v5"/>',
    map: '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'
  };
  var META = {
    1984: { tag: 'البداية', ic: 'gear', t: 'الكلية الفنية الصناعية العُمانية', s: 'تُنشأ بمبادرة من السلطان قابوس' },
    1993: { tag: 'التوسّع', ic: 'pins', t: 'خمس كليات تقنية', s: 'تُفتتح في محافظات السلطنة' },
    2001: { tag: 'الارتقاء', ic: 'rise', t: 'الكلية التقنية العليا', s: 'تحوّل الكلية في مسقط إلى «الكلية التقنية العليا»' },
    2005: { tag: 'فرع جديد', ic: 'pin', t: 'الكلية التقنية بشناص', s: 'افتتاح كلية تقنية جديدة' },
    2007: { tag: 'مرسوم', ic: 'scroll', t: 'كليات العلوم التطبيقية', s: 'تُنشأ بالمرسوم السلطاني ٦٢/٢٠٠٧' },
    2008: { tag: 'فرع جديد', ic: 'pin', t: 'الكلية التقنية بعبري', s: 'افتتاح كلية تقنية جديدة' },
    2020: { tag: 'الجامعة', ic: 'cap', t: 'جامعة التقنية والعلوم التطبيقية', s: 'المرسوم ٧٦/٢٠٢٠ بإنشائها، و٨١/٢٠٢٠ بتعيين رئيسها' },
    2023: { tag: 'الفروع', ic: 'map', t: 'قرارات إنشاء الفروع', s: 'ومنها فرع مسندم' }
  };
  var tries = 0;
  (function wait() {
    var sec = document.querySelector('.u-page #u-ms'), um = sec && sec.querySelector('.um');
    if (!um) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (sec.querySelector('.x-ru')) return;
    var ST = [].map.call(um.querySelectorAll('li'), function (li) {
      var y = +li.querySelector('span').textContent.trim(), m = META[y] || {};
      var raw = li.querySelector('b').textContent.trim().replace(/\d+/g, function (d) { return ar(d); });
      return { y: y, tag: m.tag || '', ic: m.ic || 'pin', t: m.t || raw, s: m.s || '' };
    });
    if (!ST.length) return;
    var y0 = ST[0].y, y1 = ST[ST.length - 1].y, pos = function (y) { return (y - y0) / (y1 - y0 || 1) * 100; };
    var odo = String(y0).split('').map(function () { return '<i><b>' + '٠١٢٣٤٥٦٧٨٩'.split('').map(function (d) { return '<em>' + d + '</em>'; }).join('') + '</b></i>'; }).join('');
    var dec = []; for (var d = Math.ceil(y0 / 10) * 10; d <= y1; d += 10) dec.push(d);
    var box = document.createElement('div'); box.className = 'x-ru';
    box.innerHTML =
      '<div class="x-ru-card"><span class="x-ru-wm" aria-hidden="true"></span>' +
        '<div class="x-ru-top"><span class="x-ru-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></svg></span>' +
          '<div class="x-ru-yr"><span class="x-ru-tag"></span><span class="x-ru-odo" aria-hidden="true">' + odo + '</span></div></div>' +
        '<h3 class="x-ru-t"></h3><p class="x-ru-s"></p></div>' +
      '<div class="x-ru-ruler" role="tablist" aria-label="محطات الجامعة">' +
        '<div class="x-ru-track"><i class="x-ru-fill"></i>' +
          dec.map(function (d) { return '<span class="x-ru-dec" style="--p:' + pos(d) + '%"><small>' + ar(d) + '</small></span>'; }).join('') +
          ST.map(function (s, i) { return '<button type="button" role="tab" class="x-ru-mk" style="--p:' + pos(s.y) + '%" aria-label="' + ar(s.y) + ' ' + esc(s.t) + '"></button>'; }).join('') +
          '<span class="x-ru-cur"><b></b></span></div>' +
      '</div>';
    um.after(box);
    var $ = function (q) { return box.querySelector(q); }, mks = box.querySelectorAll('.x-ru-mk'), cur = -1, timer = null;
    function go(i) {
      if (i === cur) return; cur = i; var s = ST[i];
      box.querySelectorAll('.x-ru-odo i').forEach(function (c, k) { c.firstChild.style.transform = 'translateY(' + (-String(s.y)[k] * 10) + '%)'; c.firstChild.style.transitionDelay = (k * .09) + 's'; });
      $('.x-ru-wm').textContent = ar(s.y);
      var svg = $('.x-ru-ic svg'); svg.innerHTML = IC[s.ic]; svg.querySelectorAll('path,circle').forEach(function (p) { p.setAttribute('pathLength', '1'); });
      var card = $('.x-ru-card'); card.classList.remove('in'); void card.offsetWidth;
      $('.x-ru-tag').textContent = s.tag; $('.x-ru-tag').hidden = !s.tag;
      $('.x-ru-t').innerHTML = esc(s.t).split(' ').map(function (w, k) { return '<span style="--k:' + k + '">' + w + '</span>'; }).join(' ');
      $('.x-ru-s').textContent = s.s; card.classList.add('in');
      mks.forEach(function (m, k) { m.classList.toggle('on', k === i); m.classList.toggle('past', k < i); m.setAttribute('aria-selected', k === i); });
      box.style.setProperty('--cp', pos(s.y) + '%'); $('.x-ru-cur b').textContent = ar(s.y);
    }
    function play() { clearInterval(timer); timer = setInterval(function () { go((cur + 1) % ST.length); }, 4500); }
    // لمس المسطرة: أقرب محطة إلى موضع اللمس (المحطات المتقاربة مثل ٢٠٠٥ و٢٠٠٧ و٢٠٠٨)
    var tr = $('.x-ru-track');
    $('.x-ru-ruler').addEventListener('click', function (e) {
      var r = tr.getBoundingClientRect(), p = (r.right - e.clientX) / r.width * 100, best = 0;
      ST.forEach(function (s, k) { if (Math.abs(pos(s.y) - p) < Math.abs(pos(ST[best].y) - p)) best = k; });
      go(best); play();
    });
    var x0 = null, card = $('.x-ru-card');
    card.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    card.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { go((cur + (dx < 0 ? 1 : -1) + ST.length) % ST.length); play(); } }, { passive: true });
    go(0);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { box.classList.add('go'); play(); } else clearInterval(timer); }, { threshold: .4 });
      io.observe(box);
    } else play();
  })();
})();

}
