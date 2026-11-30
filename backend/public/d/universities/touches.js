/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* الجامعات — للكمبيوتر فقط. ملف مولَّد: عدّل «من الهاتف.txt» و«كمبيوتر.js» ثم شغّل «نقل من الهاتف.py». */
/* ← من الهاتف: الجامعات/touches.js 3–133 */
(function () {
  function brief() {
    document.querySelectorAll('.u-group[data-g="uni"] > .u-tech, .u-group[data-g="tech"] .u-tech').forEach(function (a) {
      if (a.querySelector('.x-tech-go')) return;
      var go = document.createElement('em'); go.className = 'x-tech-go'; go.innerHTML = 'الملف التعريفي <span aria-hidden="true">←</span>';
      a.appendChild(go);
    });
  }
  // قابوس: «الملف التعريفي» فقط (بدل «الملف التعريفي والرؤساء والمنجزون»)
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  function spot() {
    var g = document.querySelector('.u-group[data-g="uni"]');
    if (!g) return;
    var em = g.querySelector(':scope > .u-spot .u-spot-txt em');
    if (em && !em.__x) { em.innerHTML = 'الملف التعريفي <span aria-hidden="true">←</span>'; em.__x = 1; }
    // إطاران بالتنسيق نفسه: سطر بارز وسطر صغير
    var st = g.querySelector(':scope > .u-spot .u-spot-txt');
    if (st && !st.querySelector('.x-frame')) { var f = document.createElement('span'); f.className = 'x-frame'; f.innerHTML = '<b>وعد السلطان قابوس</b><span>لأبناء شعبه في العيد الوطني</span>'; st.insertBefore(f, st.querySelector('em')); }
    var ti = g.querySelector(':scope > .u-tech .u-info');
    if (ti && !ti.querySelector('.x-frame')) {
      var n = g.querySelectorAll(':scope > .u-tech .u-branches > span').length || 11;
      var f2 = document.createElement('span'); f2.className = 'x-frame'; f2.innerHTML = '<b>' + ar(n) + ' ' + (n > 10 ? 'فرعًا' : 'فروع') + '</b><span>في جميع محافظات السلطنة</span>'; ti.appendChild(f2);
    }
    // «الجامعات الخاصة» فوق شبكة الجامعات (بعد البطاقتين)
    var grid = g.querySelector(':scope > .u-grid');
    var publicCount = g.querySelectorAll(':scope > a.u-spot, :scope > a.u-tech').length;
    var heading = g.querySelector(':scope > .u-gh:not(.x-priv)');
    if (heading) {
      heading.hidden = !publicCount;
      var count = heading.querySelector('b');
      if (count && count.textContent !== ar(publicCount)) count.textContent = ar(publicCount);
    }
    if (!grid) return;
    ['asu', 'nust', 'gutech'].forEach(function (slug) {
      var image = grid.querySelector('a[href$="/' + slug + '"] .u-logo img');
      var source = '/m/img/universities/' + slug + (slug === 'gutech' ? '.png' : '-stack.png');
      if (image && image.getAttribute('src') !== source) image.setAttribute('src', source);
    });
    grid.querySelectorAll('a[href$="/aou"] .u-info > b, a[href$="/gutech"] .u-info > b').forEach(function (label) {
      var shortName = label.textContent.replace(/\s*(?:[–—-]\s*)?(?:فرع|في)\s+ع[ُ]?مان\s*$/u, '');
      if (shortName !== label.textContent) label.textContent = shortName;
    });
    var privateCount = grid.children.length;
    var privateHeading = g.querySelector(':scope > .x-priv');
    if (!privateHeading && privateCount) {
      privateHeading = document.createElement('h2');
      privateHeading.className = 'u-gh x-priv';
      privateHeading.innerHTML = '<span>الجامعات الخاصة</span><b></b>';
      g.insertBefore(privateHeading, grid);
    }
    if (privateHeading) {
      privateHeading.hidden = !privateCount;
      var badge = privateHeading.querySelector('b');
      if (badge.textContent !== ar(privateCount)) badge.textContent = ar(privateCount);
    }
  }
  var _b = brief; brief = function () { _b(); spot(); };
  brief();
  var root = document.querySelector('[data-unis]');
  if (root) new MutationObserver(brief).observe(root, { childList: true, subtree: true });
})();

/* (٢٨ نوفمبر) شريط عرضي بعد البنر: الجامعات الحكومية / الجامعات الخاصة / الكليات / فروع التقنية —
   الأرقام تُعدّ من الصفحة نفسها وتتصاعد عند الظهور، ولمس أي خانة ينقل إلى قسمها. */
(function () {
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var hero = document.querySelector('.uh');
  var universities = window.INJAZ_UNIS;
  if (!hero || !Array.isArray(universities) || !universities.length) return;
  var universityCount = universities.filter(function (entry) { return entry.group === 'uni'; }).length;
  var collegeCount = universities.filter(function (entry) { return entry.group === 'college'; }).length;
  var technology = universities.find(function (entry) { return entry.group === 'tech'; });
  var branchCount = technology ? technology.branches.length : 0;

  var reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stats = hero.querySelector('[data-uh-stats]');
  if (stats && !hero.querySelector('.x-utot')) {
    var total = document.createElement('div');
    total.className = 'x-utot';
    var count = universityCount + collegeCount + branchCount;
    total.innerHTML = '<div class="ut-number"><b aria-hidden="true">' + AR(count) + '</b></div> <span><span class="ut-sr">' + AR(count) + ' </span><em>مؤسسة تعليمية</em> <small>في سلطنة عُمان</small></span>';
    stats.after(total);
    stats.classList.add('x-utot-src');

    if (!reduceMotion) {
      total.classList.add('x-utot-motion');
      var number = total.querySelector('b');
      number.textContent = AR(0);
      var started;
      requestAnimationFrame(function countUp(now) {
        if (started === undefined) started = now;
        var progress = Math.min((now - started) / 1150, 1);
        number.textContent = AR(Math.round(count * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(countUp);
      });
    }
  }

  var tries = 0;
  (function wait() {
    var u = document.querySelector('.u-group[data-g="uni"]');
    var colleges = document.querySelector('.u-group[data-g="college"]');
    var privateHeading = u && u.querySelector('.u-gh.x-priv');
    if (!u || !colleges || !privateHeading) {
      if (tries++ < 80) setTimeout(wait, 150);
      return;
    }
    if (document.querySelector('.x-ustrip')) return;
    var governmentCount = u.querySelectorAll(':scope > a.u-spot, :scope > a.u-tech').length;
    var privateCount = privateHeading.nextElementSibling.children.length;
    var T = [
      { n: governmentCount, b: 'جامعات حكومية', c: '#C6A15A', to: u.querySelector('.u-gh') },
      { n: privateCount, b: 'جامعات خاصة', c: '#18A3AD', to: privateHeading },
      { n: collegeCount, b: 'كلية', c: '#7DBB66', to: colleges.querySelector('.u-gh') },
      { n: branchCount, b: 'فرعًا لجامعة التقنية', c: '#E59A4B', to: u.querySelector('a.u-tech') }
    ];
    var sum = T.reduce(function (a, t) { return a + t.n; }, 0) || 1;
    var x = document.createElement('div'); x.className = 'x-ustrip';
    x.innerHTML = '<div class="us-g">' + T.map(function (t, i) { return '<button type="button" class="us-t" data-i="' + i + '" style="--c:' + t.c + ';--i:' + i + '"><b data-n="' + t.n + '">' + AR(reduceMotion ? t.n : 0) + '</b><span>' + t.b + '</span></button>'; }).join('') + '</div>' +
      '<div class="us-bar">' + T.map(function (t, i) { return '<i style="--c:' + t.c + ';--w:' + (t.n / sum * 100).toFixed(1) + '%;--i:' + i + '"></i>'; }).join('') + '</div>';
    hero.after(x);
    x.querySelectorAll('.us-t').forEach(function (b) { b.addEventListener('click', function () { var t = T[+b.getAttribute('data-i')].to; if (t) scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' }); }); });
    if (reduceMotion) { x.classList.add('in'); return; }
    new IntersectionObserver(function (es, o) {
      if (!es[0].isIntersecting) return; o.disconnect(); x.classList.add('in');
      x.querySelectorAll('.us-t b').forEach(function (b) { var n = +b.getAttribute('data-n'), k = 0, st = Math.max(1, Math.round(n / 14)); (function f() { k = Math.min(n, k + st); b.textContent = AR(k); if (k < n) setTimeout(f, 50); })(); });
    }, { threshold: .4 }).observe(x);
  })();
})();

/* ===== تنسيق الكمبيوتر (فوق المنقول) ===== */
/* عنوان المجموعة الأولى: «الجامعات الحكومية» (والثانية «الجامعات الخاصة» من تصميم الهاتف) */
(function () {
  var tries = 0;
  (function wait() {
    var h = document.querySelector('.u-group > .u-gh:not(.x-priv) span');
    if (!h) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (h.textContent.trim() === 'الجامعات') h.textContent = 'الجامعات الحكومية';
  })();
})();

/* شريط الأعداد بعرض مستطيل البحث نفسه */
(function () {
  var tries = 0;
  (function wait() {
    var s = document.querySelector('.x-ustrip'), t = document.querySelector('.ul-tools');
    if (!s || !t) { if (tries++ < 60) setTimeout(wait, 150); return; }
    function fit() { s.style.setProperty('width', t.getBoundingClientRect().width + 'px', 'important'); s.style.setProperty('max-width', 'none', 'important'); }
    fit(); setTimeout(fit, 600);
    var tm; addEventListener('resize', function () { clearTimeout(tm); tm = setTimeout(fit, 120); });
  })();
})();

/* (٢٩ نوفمبر) «٣٨ مؤسسة تعليمية»: الرقم يعدّ تصاعديًا من صفر عند ظهور الصفحة */
(function () {
  var tries = 0;
  (function wait() {
    var b = document.querySelector('.x-utot .ut-number b');
    if (!b) { if (tries++ < 60) setTimeout(wait, 150); return; }
    var A = '٠١٢٣٤٥٦٧٨٩', txt = b.textContent.trim();
    var n = parseInt(txt.replace(/[٠-٩]/g, function (d) { return A.indexOf(d); }), 10);
    if (!n || b.getAttribute('data-x-count') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    b.setAttribute('data-x-count', '1');
    var ar = function (v) { return String(v).replace(/\d/g, function (d) { return A[d]; }); };
    var t0 = null, dur = 1300;
    b.style.minWidth = b.getBoundingClientRect().width + 'px'; b.style.display = 'inline-block'; b.style.textAlign = 'center';
    b.textContent = ar(0);
    requestAnimationFrame(function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      b.textContent = ar(Math.round(n * e));
      if (p < 1) requestAnimationFrame(step); else b.textContent = txt;
    });
  })();
})();

/* ٣٠ نوفمبر ٢٠٢٦ — عرض النسخ الشفافة من شعارات الكليات عند عرض البطاقات أو تصفيتها. */
(function () {
  var colleges = new Set('bayan cbfs gcet gulf icem imco majan mazoon mcbs mec muscatcollege ochs ocmt odc otc scd zahra'.split(' '));
  function update() {
    document.querySelectorAll('.u-group[data-g="college"] a.u-card').forEach(function (card) {
      var slug = new URL(card.href).pathname.split('/').filter(Boolean).pop();
      var box = card.querySelector('.u-logo');
      if (!colleges.has(slug) || !box) return;
      var src = '/m/img/organizations/college-' + slug + (slug === 'majan' ? '.svg' : '.png');
      var img = box.querySelector('img');
      if (!img) {
        img = document.createElement('img');
        img.alt = '';
        box.replaceChildren(img);
      }
      if (img.getAttribute('src') !== src) img.setAttribute('src', src);
    });
  }
  update();
  /* يراقب قائمة المؤسسات وحدها (لا الصفحة كلها)، ويجمع التغييرات المتتالية في تحديث واحد */
  var group = document.querySelector('.u-group[data-g="college"]'), queued = false;
  var root = (group && group.parentElement) || document.body;
  new MutationObserver(function () {
    if (queued) return; queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }).observe(root, {childList: true, subtree: true});
})();


}
