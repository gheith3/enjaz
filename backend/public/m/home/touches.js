/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — الصفحة الرئيسية. يعمل بعد site.js. */
(function () {
  var mobile = matchMedia('(max-width: 760px)');

  /* المقالات: نسخة من المقال الرئيسي بنفس شكل بقية المقالات (تظهر على الموبايل فقط) */
  function articles() {
    var lead = document.querySelector('.home-articles .article-lead'), list = document.querySelector('.home-articles .am-list');
    if (!lead || !list || list.querySelector('.x-lead-item')) return;
    var a = lead.querySelector('h3 a'), img = lead.querySelector(':scope > img'), kick = lead.querySelector('.am-kick'),
      av = lead.querySelector('.article-av'), by = lead.querySelector('.article-by b');
    var li = document.createElement('li');
    li.className = 'am-item x-lead-item';
    li.innerHTML = '<a href="' + (a ? a.href : '#') + '"><span class="am-th"><img src="' + (img ? img.src : '') + '" alt="" loading="lazy"></span>' +
      '<span class="am-b"><span class="am-kick">' + (kick ? kick.textContent : '') + '</span><strong class="am-t">' + (a ? a.textContent : '') + '</strong>' +
      '<span class="am-by">' + (av ? '<img src="' + av.src + '" alt="" width="22" height="22">' : '') + (by ? by.textContent : '') + '</span></span>' +
      '<span class="am-go" aria-hidden="true">←</span></a>';
    list.insertBefore(li, list.firstChild);
  }

  /* رحلة عبر الزمن: خط الصور على سطرين متصلين (الأول من اليمين إلى اليسار، والثاني يعود من اليسار) */
  function snake() {
    var rail = document.querySelector('.t-time .tt-rail');
    if (!rail) return;
    var btns = [].slice.call(rail.querySelectorAll(':scope > button'));
    var svg = rail.querySelector('.x-snake-line');
    if (!mobile.matches) {
      rail.classList.remove('x-snake');
      btns.forEach(function (b) { b.style.gridColumn = ''; b.style.gridRow = ''; });
      if (svg) svg.remove();
      return;
    }
    var perRow = Math.ceil(btns.length / 2);
    rail.classList.add('x-snake');
    rail.style.gridTemplateColumns = 'repeat(' + perRow + ', minmax(0, 1fr))';
    btns.forEach(function (b, k) {
      var row = k < perRow ? 1 : 2, col = row === 1 ? k + 1 : perRow - (k - perRow);
      b.style.gridColumn = col; b.style.gridRow = row;
    });
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'x-snake-line'); svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = '<path/>'; rail.insertBefore(svg, rail.firstChild);
    }
    requestAnimationFrame(function () {
      var r = rail.getBoundingClientRect(), pts = btns.map(function (b) {
        var th = b.querySelector('.th') || b, q = th.getBoundingClientRect();
        return [q.left - r.left + q.width / 2, q.top - r.top + q.height / 2];
      });
      if (!pts.length) return;
      // نهاية السطر الأول ثم منعطف نصف دائري إلى بداية السطر الثاني
      var d = 'M' + pts[0][0] + ' ' + pts[0][1];
      for (var i = 1; i < pts.length; i++) {
        var p = pts[i], q = pts[i - 1];
        if (i === perRow) {
          var bend = Math.min(q[0], p[0]) - 18;
          d += ' C' + bend + ' ' + q[1] + ' ' + bend + ' ' + p[1] + ' ' + p[0] + ' ' + p[1];
        } else d += ' L' + p[0] + ' ' + p[1];
      }
      svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
      svg.querySelector('path').setAttribute('d', d);
    });
  }

  /* رحلة عبر الزمن: الأسهم والعدّاد في الخانة الفارغة آخر السطر الثاني (يمينًا)، بمحاذاة صور ذلك السطر */
  function navSlot() {
    var sec = document.querySelector('.t-time'), box = sec && sec.querySelector('.tt-box'), nav = sec && sec.querySelector('.tt-nav'), rail = sec && sec.querySelector('.tt-rail');
    if (!nav || !rail) return;
    var btns = [].slice.call(rail.querySelectorAll(':scope > button')), per = Math.ceil(btns.length / 2);
    if (!mobile.matches || btns.length % 2 === 0) { nav.classList.remove('x-slot'); nav.style.right = nav.style.top = ''; return; }
    var b = box.getBoundingClientRect(), top1 = btns[0], row2 = btns[per];
    var x = top1.querySelector('.th') || top1, y = row2.querySelector('.th') || row2;
    var qx = x.getBoundingClientRect(), qy = y.getBoundingClientRect();
    nav.classList.add('x-slot');
    nav.style.right = (b.right - (qx.left + qx.width / 2)) + 'px';
    nav.style.top = (qy.top + qy.height / 2 - b.top) + 'px';
  }

  /* آخر الصفحة: الكلمات المتطايرة في مسارات منفصلة ومتباعدة زمنيًا فلا تتداخل */
  function words() {
    var ws = [].slice.call(document.querySelectorAll('.t-cta .words i'));
    if (!ws.length) return;
    ws.forEach(function (w, i) {
      if (!mobile.matches) { w.style.removeProperty('display'); return; }
      if (i % 2) { w.style.display = 'none'; return; }
      var n = i / 2, lane = n % 4, dur = 16;
      w.style.display = '';
      w.style.setProperty('--x', (4 + lane * 24) + '%');
      w.style.setProperty('--dur', dur + 's');
      w.style.setProperty('--dl', '-' + ((Math.floor(n / 4) * dur / 4) + lane * 1.7).toFixed(1) + 's');
      w.style.setProperty('--sw', '0px');
    });
  }

  // الرياضة: كل اسم في سطر واحد، يصغر الخط حتى يتسع لعرض البطاقة
  function fitNames() {
    document.querySelectorAll('.home-sports .sports-caption h3, .home-sports .sports-field, .t-time .tt-name').forEach(function (h) {
      h.style.fontSize = '';
      if (!mobile.matches) return;
      var box = h.parentElement.clientWidth, size = parseFloat(getComputedStyle(h).fontSize);
      while (h.scrollWidth > box && size > 8.5) { size -= .5; h.style.setProperty('font-size', size + 'px', 'important'); }
    });
  }


  /* رحلة عبر الزمن (معتمد، ٢٥ نوفمبر): «اقرأ القصة» لكل المحطات (ما ليس له قصة بعد يفتح البحث باسمه، وتحل القصة محله
     حين تُضاف)، وحركة ظهور مع كل محطة: كلمات العنوان واحدة بعد الأخرى، والاسم يُكشف بمسحة. */
  function timeCopy() {
    var sec = document.querySelector('.t-time'), copy = sec && sec.querySelector('.tt-copy');
    if (!copy || copy.__x) return;
    copy.__x = true;
    // العام: عدّاد — الأرقام التي تغيّرت يصعد قديمها ويختفي ويصعد جديدها، رقمًا بعد رقم
    var prevYear = '';
    function odo() {
      var yr = copy.querySelector('.tt-year');
      if (!yr) return;
      var val = (yr.querySelector('.x-odo') ? yr.getAttribute('data-x') : yr.textContent).trim();
      if (!/^[٠-٩]+$/.test(val)) return;                              // ليست سنة (كلمة): تبقى كما هي
      if (yr.querySelector('.x-odo') && yr.getAttribute('data-x') === val) return;
      var from = prevYear.length === val.length ? prevYear : '';
      yr.setAttribute('data-x', val); yr.setAttribute('aria-label', val);
      var k = 0;
      yr.innerHTML = '<span class="x-odo" aria-hidden="true">' + val.split('').map(function (c, i) {
        if (from && from[i] === c) return '<span><b>' + c + '</b></span>';
        var dl = ' style="--d:' + (k++ * 0.08).toFixed(2) + 's"';
        return '<span>' + (from ? '<b class="x-old"' + dl + '>' + from[i] + '</b>' : '') + '<b class="x-new"' + dl + '>' + c + '</b></span>';
      }).join('') + '</span>';
      prevYear = val;
      var sec = copy.closest('.t-time');
      if (sec) { sec.classList.remove('x-yr'); void sec.offsetWidth; sec.classList.add('x-yr'); }
    }
    function fix() {
      odo();
      var go = copy.querySelector('.tt-go'), name = copy.querySelector('.tt-name'), title = copy.querySelector('.tt-title');
      if (title && !title.querySelector('.x-w') && title.textContent.trim()) {
        title.innerHTML = title.textContent.trim().split(/\s+/).map(function (w, i) { return '<span class="x-w" style="--i:' + i + '">' + w + '</span>'; }).join(' ');
      }
      if (!go) return;
      if (!go.getAttribute('href') && name) go.setAttribute('href', '/search?q=' + encodeURIComponent(name.textContent.trim()));
      if (!go.querySelector('i')) go.innerHTML = 'اقرأ القصة <i aria-hidden="true">←</i>';
      if (go.hidden) go.hidden = false;
    }
    var busy = false;
    new MutationObserver(function () {
      if (busy) return; busy = true;
      requestAnimationFrame(function () {
        fix();
        if (!copy.classList.contains('out')) { sec.classList.remove('x-swap'); void sec.offsetWidth; sec.classList.add('x-swap'); fitNames(); }
        busy = false;
      });
    }).observe(copy, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'href'] });
    fix();
  }

  /* تعديلات ٢٥ نوفمبر: أسماء صور العرض (الاسم والقبيلة)، «المزيد من المبدعين» ثابت، «كل المقالات» في الأسفل،
     وحذف محمد المشايخي من الرياضة */
  function nov25() {
    // الاسم والقبيلة فقط: أول اسم وآخر اسم (بلا اللقب «د.»)
    document.querySelectorAll('.home-achievers .strip-name').forEach(function (n) {
      if (n.__x === n.textContent) return;
      var w = n.textContent.trim().replace(/^د\.\s*/, '').split(/\s+/);
      n.textContent = w.length > 2 ? w[0] + ' ' + w[w.length - 1] : w.join(' ');
      n.style.removeProperty('font-size'); n.__x = n.textContent;
    });
    var sec = document.querySelector('.home-achievers'), disc = sec && sec.querySelector('.strip-discover');
    if (disc && !sec.querySelector('.x-discover')) {
      var box = document.createElement('div'); box.className = 'x-discover'; box.innerHTML = '<a class="x-discover-a" href="' + disc.getAttribute('href') + '">المزيد <span aria-hidden="true">←</span></a>';
      sec.appendChild(box);
    }
    // «المزيد» في سطر الاسم: بمحاذاة منتصف اسم الصورة الوسطى
    var cn = sec && sec.querySelector('.strip > button.center .strip-name');
    if (cn) { var sr = sec.getBoundingClientRect(), nr = cn.getBoundingClientRect(); sec.style.setProperty('--x-dy', (nr.top - sr.top + nr.height / 2) + 'px'); }
    // عائشة: الشريطان يتمددان رأسيًا مع القسم فيلتفّان حول الصورة
    document.querySelectorAll('.aisha-feature svg.aisha-lines').forEach(function (v) { if (v.getAttribute('preserveAspectRatio') !== 'none') v.setAttribute('preserveAspectRatio', 'none'); });
    var art = document.querySelector('.home-articles'), all = art && art.querySelector('.am-all');
    if (all && !art.querySelector('.x-all')) {
      var b = document.createElement('div'); b.className = 'x-all'; b.innerHTML = all.outerHTML.replace('class="am-all"', 'class="x-all-a"');
      art.appendChild(b);
    }
    document.querySelectorAll('.home-sports .sports-caption').forEach(function (c) {
      var h = c.querySelector('h3');
      if (h && /المشايخي/.test(h.textContent)) { var card = c.closest('a, li, figure') || c.parentElement; card.style.display = 'none'; }
    });
  }

  function all() { articles(); nov25(); snake(); timeCopy(); words(); fitNames(); requestAnimationFrame(navSlot); setTimeout(navSlot, 700); }
  var tries = 0;
  (function wait() {
    if (document.querySelector('.t-time .tt-rail button') && document.querySelector('.t-cta') || tries++ > 50) { all(); return; }
    setTimeout(wait, 120);
  })();
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(all, 150); });
})();

/* «إنجازات المؤسسات» أسفل الصفحة (٢٧ نوفمبر): شريط «القطاع العسكري والأمني» بالشعارات الرسمية بدل الخوذة المرسومة:
   الجيش السلطاني، سلاح الجو السلطاني، البحرية السلطانية، شرطة عُمان السلطانية (الشعارات في مجلد «المؤسسات/صور»).
   يبقى عدد العناصر كما هو في الشريط المتحرك فلا تتغير سرعته. عند النشر تُرفع الشعارات لكل مؤسسة في لوحة التحكم. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var L = [['royal-army-of-oman', 'army', 'الجيش السلطاني'], ['royal-air-force-of-oman', 'airforce', 'سلاح الجو السلطاني'],
           ['royal-navy-of-oman', 'navy', 'البحرية السلطانية'], ['royal-oman-police', 'police', 'شرطة عُمان السلطانية']];
  var tries = 0;
  (function wait() {
    var row = [].filter.call(document.querySelectorAll('.partners-row'), function (r) { return /العسكري/.test(r.textContent); })[0];
    if (!row) { if (tries++ < 60) setTimeout(wait, 200); return; }
    if (row.classList.contains('x-mil')) return; row.classList.add('x-mil');
    row.querySelectorAll('.partners-group').forEach(function (g, gi) {
      var n = g.children.length, html = '';
      for (var i = 0; i < n; i++) { var l = L[i % L.length];
        html += '<a class="partner x-mil-logo" href="/organizations/' + l[0] + '" title="' + l[2] + '"' + (gi ? ' tabindex="-1"' : '') + '><img src="/m/img/organizations/' + l[1] + '.png" alt="" decoding="async"><small>' + l[2] + '</small></a>'; }
      g.innerHTML = html;
    });
  })();
})();

/* (٢٩ نوفمبر · مراجعة ١ #2) رحلة عبر الزمن: عند الوصول إلى القسم تظهر الدوائر واحدة بعد أخرى بترتيب الرحلة (من فاطمة حتى عمر)،
   ويُرسم الخط الذهبي بينها بالمدة نفسها. مرة واحدة. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tries = 0;
  (function wait() {
    var rail = document.querySelector('.t-time .tt-rail.x-snake'), path = rail && rail.querySelector('.x-snake-line path');
    if (!rail || !path) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (rail.classList.contains('x-seq')) return;
    var B = rail.querySelectorAll(':scope > button');
    B.forEach(function (b, k) { b.style.setProperty('--k', k); });
    path.setAttribute('pathLength', '1');
    rail.style.setProperty('--x-dur', (B.length * .14 + .3).toFixed(2) + 's');
    rail.classList.add('x-seq');
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { rail.classList.add('x-go'); o.disconnect();
      // (٣٠ نوفمبر) بعد انتهاء الظهور تُفصل الحركة عن الدوائر، فلا تعود عند تبدّل المحطة
      setTimeout(function () { rail.classList.add('x-done'); }, (B.length * 140) + 900); } }, { threshold: .15 }).observe(rail);
  })();
})();

}
