/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — جامعة السلطان قابوس: «عن الجامعة» إنفوجرافيك متحرك بدل النص، في المستطيل نفسه.
   المحتوى من النبذة نفسها: الأولى في عُمان، ١٩٨٠ الوعد، ١٩٨٢ البناء، ١٩٨٦ المرسوم ٩/٨٦ وأول دفعة،
   ٢٩ تخصص دكتوراه، دراسة مجانية للدبلوم والبكالوريوس، الخوض في مسقط بعمارة عُمانية وإسلامية.
   عند النقل إلى الموقع: تُضاف هذه الحقائق حقولًا في لوحة التحكم ويُبنى القسم منها. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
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

/* ===== «محطات» رحلة عبر الزمن (٢٦ نوفمبر): صورة المحطة وسنتها، عنوانها تحتها، وشريط ثمانية محطات متعرّج بخط ذهبي.
   الصور من مكتبة الجامعة نفسها (window.INJAZ_LIBRARY) بالعنوان، والفيديو بصورة يوتيوب المصغّرة ويفتح عند لمس الصورة.
   عند النقل إلى الموقع: تصبح المحطات سجلات في لوحة التحكم (السنة، العنوان، الوصف، الوسم، صورة أو فيديو). ===== */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var ST = [
    { y: 1980, tag: 'الوعد', t: 'وعدٌ من السلطان قابوس', s: 'في العيد الوطني العاشر: جامعةٌ لأبناء عُمان', ph: 'founding-committee-1981', pos: '50% 20%' },
    { y: 1982, tag: 'التأسيس', t: 'وضع حجر الأساس', s: 'السلطان قابوس يضع حجر الأساس ويطّلع على مجسّم الجامعة', ph: 'foundation-stone' },
    { y: 1986, tag: 'الافتتاح', t: 'افتتاح الجامعة', s: 'المرسوم السلطاني ٩/٨٦ واستقبال أول دفعة', ph: 'campus-1986', yt: 'rO0XBmxuB-Y' },
    { y: 1990, tag: 'التخريج', t: 'تخريج الدفعة الأولى', s: 'أول خريج يُنادى باسمه: عبدالله بن راشد العاصمي', yt: '7NiRg36UIuQ' },
    { y: 1991, tag: 'التخريج', t: 'تخريج الدفعة الثانية', s: 'الدفعة الثانية تواصل المسيرة', yt: 'VGQX4nruv0M' },
    { y: 2002, tag: 'زيارة سامية', t: 'زيارة السلطان قابوس', s: 'السلطان قابوس في رحاب جامعته', yt: 'udFoYH8krUE' },
    { y: 2010, tag: 'زيارة سامية', t: 'زيارة السلطان قابوس', s: 'افتتاح المركز الثقافي للجامعة', yt: 'u24I7DQA2gU' },
    { y: 2026, tag: 'احتفال', t: 'احتفال الجامعة', s: 'برعاية صاحب السمو السيد ذي يزن بن هيثم', yt: '1zMFFBI-c0E' }
  ];
  var tries = 0;
  (function wait() {
    var sec = document.querySelector('.u-page #u-ms'), um = sec && sec.querySelector('.um');
    if (!um) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (sec.querySelector('.x-trip')) return;
    var lib = (window.INJAZ_LIBRARY && window.INJAZ_LIBRARY.photos) || [];
    ST.forEach(function (s) {
      var p = s.ph && lib.filter(function (x) { return (x.src || '').indexOf(s.ph) >= 0; })[0];
      s.img = p ? p.src : (s.yt ? 'https://i.ytimg.com/vi/' + s.yt + '/hqdefault.jpg' : '');
      s.th = s.yt ? 'https://i.ytimg.com/vi/' + s.yt + '/mqdefault.jpg' : s.img;
    });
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
      $('.x-tr-s').textContent = s.s; cp.classList.add('in');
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
