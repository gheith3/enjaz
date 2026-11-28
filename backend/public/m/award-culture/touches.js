/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — جائزة السلطان قابوس للثقافة (٢٦ نوفمبر).
   ١) نبذة «عن الجائزة» مختصرة: يُحذف منها ما تكرره الأهداف تحتها (دعم المجالات، والتكريم، والمساهمة العُمانية).
      عند النقل إلى الموقع: تُختصر النبذة نفسها من لوحة التحكم بدل هذا السكربت.
   ٢) الفروع تنبثق عند الوصول إليها. */
(function () {
  if (!matchMedia('(max-width: 1099px)').matches) return;
  // «عن الجائزة»: جملة التعريف فقط، وتفاصيلها إنفوجرافيك من أربعة عناصر (المرسوم، جهة الإشراف، التناوب بين العامين).
  // تُستخرج من النبذة نفسها؛ عند النقل إلى الموقع تُختصر النبذة من لوحة التحكم.
  var lead = document.querySelector('[data-award] .aw-charter .aw-lead'), charter = document.querySelector('[data-award] .aw-charter');
  if (lead && charter && !charter.querySelector('.x-info')) {
    var t = lead.textContent.replace(/\s+/g, ' ').trim();
    var decree = (t.match(/رقم\s*([0-9٠-٩]+\s*\/\s*[0-9٠-٩]+)/) || [])[1] || '';
    var sup = ((t.match(/يُشرف عليها\s*([^،.]+)/) || [])[1] || '').trim();
    var intro = t.split(/\s*بالمرسوم/)[0].replace(/[،–\-\s]+$/, '') + '.';
    lead.textContent = intro;
    var ic = {
      doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 12h6M10 16h6"/></svg>',
      bld: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/></svg>',
      om: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 21c0-4 3.2-7 7-7s7 3 7 7"/></svg>',
      ar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></svg>'
    };
    var box = document.createElement('div'); box.className = 'x-info';
    var dg = function (s) { return String(s).replace(/\d/g, function (x) { return '٠١٢٣٤٥٦٧٨٩'[x]; }).replace(/\s*\/\s*/, '/'); };
    box.innerHTML =
      '<div class="x-facts">' +
        '<div class="x-fact" style="--i:0"><span class="x-fact-l">' + ic.doc + 'المرسوم السلطاني</span><b class="x-num">' + dg(decree || '18/2011') + '</b></div>' +
        '<div class="x-fact" style="--i:1"><span class="x-fact-l">' + ic.bld + 'جهة الإشراف</span><b class="x-sup">' + (sup || 'مركز السلطان قابوس العالي للثقافة والعلوم') + '</b></div>' +
      '</div>' +
      '<div class="x-rot" style="--i:2"><span class="x-rot-h">تُمنح بالتناوب كل عام</span>' +
        '<div class="x-rot-bar"><span class="x-rot-a">' + ic.om + '<em>عامٌ</em><b>للعُمانيين فقط</b></span>' +
        '<i class="x-coin" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg></i>' +
        '<span class="x-rot-b">' + ic.ar + '<em>وعامٌ</em><b>للعُمانيين والعرب</b></span></div></div>';
    var goals = charter.querySelector('.aw-charter-goals');
    charter.insertBefore(box, goals || null);
    if ('IntersectionObserver' in window) { var io2 = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { box.classList.add('x-in'); io2.disconnect(); } }, { threshold: .3 }); io2.observe(box); } else box.classList.add('x-in');
  }

  // رأس «سجلّ الأوسمة»: الوصف سطر واحد، و«اضغط على أي وسام لتفاصيله» تلميح مستقل تحته
  var wh = document.querySelector('[data-award] .aw-win-head'), wp = wh && wh.querySelector('p');
  if (wp && !wh.querySelector('.x-win-hint')) {
    var parts = wp.textContent.trim().split(/(?<=\.)\s+/);
    if (parts.length > 1) {
      wp.textContent = parts[0];
      var hint = document.createElement('span'); hint.className = 'x-win-hint';
      hint.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.5a6 6 0 0 1-5-2.7L4 14.5a1.5 1.5 0 0 1 2.4-1.8L9 15"/></svg>' + parts.slice(1).join(' ').replace(/\.$/, '');
      wh.appendChild(hint);
    }
  }
  var pil = document.querySelector('[data-award] .aw-pillars');
  if (pil) {
    [].forEach.call(pil.querySelectorAll('.aw-pil'), function (p, i) { p.style.setProperty('--x-i', i); });
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { pil.classList.add('x-in'); io.disconnect(); } }, { threshold: .35 });
      io.observe(pil);
    } else pil.classList.add('x-in');
  }
})();

/* أهداف الجائزة (٢٨ نوفمبر): «وسام الأهداف» — مستطيل عرضي قصير من هوية الجائزة (الفيروزي والذهبي ووسامها وشريطها):
   وسام ذهبي معلّق بشريط بألوان الفروع الثلاثة (الثقافة/الفنون/الآداب) محفور عليه رقم الهدف؛ عند الانتقال يتأرجح الوسام كالبندول
   ويحل محله التالي، ونص الهدف يظهر كالحبر من الضبابية إلى الوضوح. شريط الوسام في الأسفل مقسّم أربعة يمتلئ. لمس/سحب للتنقل. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var tries = 0;
  (function wait() {
    var box = document.querySelector('.aw-charter-goals'), ol = box && box.querySelector('.aw-goals');
    if (!ol || !ol.children.length) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (box.querySelector('.x-gm')) return;
    var G = [].map.call(ol.children, function (li) { var b = li.querySelector('b'); return { n: b ? b.textContent.trim() : '', t: li.textContent.replace(b ? b.textContent : '', '').replace(/\s+/g, ' ').trim() }; });
    var N = G.length, DUR = 4600, AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
    var x = document.createElement('div'); x.className = 'x-gm'; x.setAttribute('aria-hidden', 'true'); x.style.setProperty('--dur', DUR + 'ms');
    x.innerHTML = '<div class="gm-hang"><i class="gm-rib"></i><div class="gm-med"><span class="gm-ring"></span><b class="gm-n"></b></div></div>' +
      '<div class="gm-tx"><small class="gm-k"></small><p class="gm-p"></p></div>' +
      '<div class="gm-bar">' + G.map(function (_, i) { return '<button type="button" data-i="' + i + '" aria-label="الهدف ' + AR(i + 1) + '"><i></i></button>'; }).join('') + '</div>';
    ol.after(x); ol.classList.add('x-gm-src');
    var med = x.querySelector('.gm-hang'), num = x.querySelector('.gm-n'), k = x.querySelector('.gm-k'), p = x.querySelector('.gm-p'), B = x.querySelectorAll('.gm-bar button');
    var cur = -1, tm = null, vis = false;
    function go(i) {
      i = (i + N) % N; var first = cur < 0; cur = i;
      med.classList.remove('sw-in'); med.classList.add('sw-out'); x.classList.add('fade');
      setTimeout(function () {
        num.textContent = G[i].n || AR(i + 1); k.textContent = 'الهدف ' + AR(i + 1) + ' من ' + AR(N);
        p.innerHTML = G[i].t.split(' ').map(function (w, j) { return '<span style="--j:' + j + '">' + esc(w) + '</span>'; }).join(' ');
        med.classList.remove('sw-out'); void med.offsetWidth; med.classList.add('sw-in'); x.classList.remove('fade');
      }, first ? 0 : 380);
      B.forEach(function (b, j) { b.classList.toggle('on', j === i); b.classList.toggle('done', j < i); var ii = b.querySelector('i'); ii.style.animation = 'none'; void ii.offsetWidth; ii.style.animation = ''; });
      clearTimeout(tm); if (vis) tm = setTimeout(function () { go(cur + 1); }, DUR);
    }
    B.forEach(function (b) { b.addEventListener('click', function () { go(+b.getAttribute('data-i')); }); });
    var x0 = null;
    x.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    x.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 35) go(cur + (dx > 0 ? 1 : -1)); }, { passive: true });
    x.addEventListener('click', function (e) { if (!e.target.closest('.gm-bar')) go(cur + 1); });
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; x.classList.toggle('run', vis); if (vis) go(cur < 0 ? 0 : cur); else clearTimeout(tm); }, { threshold: .5 }).observe(x);
  })();
})();

/* «كيف تُمنح الجائزة؟» (٢٨ نوفمبر): «عملة التناوب» — وسام واحد بوجهين (عُماني: قرص ذهبي كامل / عربي: إطار ذهبي بقلب فيروزي).
   عند ظهور القسم تجري السنوات من ٢٠١٢ إلى ٢٠٢٦: مع كل سنة ينقلب الوسام إلى وجهها، وتتبدل التفاصيل بجانبه (الدورة، الوسام، على ماذا يُمنح)،
   ويتحرك مؤشر على خط السنوات. في ٢٠٢٠–٢١ يقف الوسام على حافته باهتًا «توقّف». ثم يتناوب بهدوء، ولمس الوسام يقلبه يدويًا. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var AR = function (s) { return String(s).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var tries = 0;
  (function wait() {
    var st = document.querySelector('#aw-how .aw-how-stage'), alt = st && st.querySelector('.aw-alt'), pz = st && st.querySelector('.aw-prizes');
    if (!alt || !pz) { if (tries++ < 80) setTimeout(wait, 150); return; }
    return; // «عملة التناوب» أُوقفت (٢٨ نوفمبر): المعلومة مكررة — حلّ محلها العرض المبسّط أدناه
    var Y = [].map.call(alt.children, function (li) { return { y: li.querySelector('b').textContent.trim(), t: li.classList.contains('t-oman') ? 'o' : li.classList.contains('t-arab') ? 'a' : 'p' }; });
    var P = { o: pz.querySelector('.p-oman'), a: pz.querySelector('.p-arab') };
    var info = function (k) { var e = P[k]; return { b: e.querySelector('b').textContent.trim(), p: e.querySelector('p').textContent.trim(), em: e.querySelector('em').textContent.trim() }; };
    var I = { o: info('o'), a: info('a') };
    var x = document.createElement('div'); x.className = 'x-cn'; x.setAttribute('aria-hidden', 'true');
    x.innerHTML = '<div class="cn-top"><div class="cn-c"><div class="cn-coin"><div class="cn-in"><div class="fc fo"><i></i><span>عُمانية</span></div><div class="fc fa"><i></i><span>عربية</span></div></div></div><b class="cn-yr"></b></div>' +
      '<div class="cn-tx"><small class="cn-k"></small><b class="cn-m"></b><em class="cn-e"></em></div></div>' +
      '<div class="cn-rail">' + Y.map(function (y, i) { return '<i class="t-' + y.t + '" style="--i:' + i + '"></i>'; }).join('') + '<u class="cn-mk"></u></div>' +
      '<div class="cn-ends"><span>' + AR(Y[0].y) + '</span><span class="lg"><i class="o"></i>عُمانية <i class="a"></i>عربية <i class="p"></i>توقّف</span><span>' + AR(Y[Y.length - 1].y) + '</span></div>';
    alt.before(x); alt.classList.add('x-cn-src'); pz.classList.add('x-cn-src');
    var coin = x.querySelector('.cn-in'), yr = x.querySelector('.cn-yr'), k = x.querySelector('.cn-k'), m = x.querySelector('.cn-m'), e = x.querySelector('.cn-e'), mk = x.querySelector('.cn-mk'), T = x.querySelectorAll('.cn-rail i');
    var rot = 0, face = 'o', idx = -1, tm = null, vis = false, manual = false;
    function show(t, y) {
      if (t === 'p') { x.classList.add('pause'); k.textContent = 'توقّف مؤقت'; m.textContent = 'لم تُمنح الجائزة'; e.textContent = 'عامي ٢٠٢٠ و٢٠٢١'; }
      else {
        x.classList.remove('pause');
        if (t !== face) { rot += 180; face = t; coin.style.transform = 'rotateY(' + rot + 'deg)'; }
        var d = I[t]; k.textContent = d.b + (t === 'o' ? ' · للعُمانيين وحدهم' : ' · العُمانيون مع العرب'); m.textContent = d.p; e.textContent = d.em;
      }
      if (y) yr.textContent = AR(y);
      x.classList.remove('sw'); void x.offsetWidth; x.classList.add('sw');
    }
    function step() {
      idx++;
      if (idx >= Y.length) { idx = Y.length - 1; tm = setTimeout(calm, 2200); return; }
      var y = Y[idx]; show(y.t, y.y);
      T.forEach(function (t, j) { t.classList.toggle('on', j === idx); t.classList.toggle('past', j < idx); });
      mk.style.right = (idx / (Y.length - 1) * 100) + '%';
      tm = setTimeout(step, y.t === 'p' ? 1500 : 650);
    }
    function calm() { if (manual || !vis) return; show(face === 'o' ? 'a' : 'o'); tm = setTimeout(calm, 4200); }
    x.querySelector('.cn-c').addEventListener('click', function () { manual = true; clearTimeout(tm); T.forEach(function (t) { t.classList.add('past'); }); show(face === 'o' ? 'a' : 'o'); });
    show('o', Y[0].y);
    new IntersectionObserver(function (es) {
      vis = es[0].isIntersecting;
      if (vis && idx < 0 && !manual) { tm = setTimeout(step, 500); } else if (vis && !manual && idx >= Y.length - 1) { tm = setTimeout(calm, 1500); } else if (!vis) clearTimeout(tm);
    }, { threshold: .5 }).observe(x);
  })();
})();

/* الدورات (٢٨ نوفمبر): خرزة ذهبية تحمل السنة تنزل على خط الدورات مع النزول وتصعد مع الصعود، والخط خلفها يمتلئ ذهبًا؛
   وعند وصولها إلى سنة تبرز السنة (قرص ذهبي يكبر ويتوهج) ويُضاء عنوان دورتها، وإذا رجع المستخدم أُضيئت السنة السابقة.
   عنوان الدورة: «الدورة» صغيرة فوق الترتيب بخط كبير ذهبي («الثالثة عشرة»)، وخط ذهبي يمتد تحت العنوان النشط. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var AR = function (s) { return String(s).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var tries = 0;
  (function wait() {
    var tl = document.querySelector('#aw-winners .aw-tl'), eds = tl && tl.querySelectorAll(':scope > .aw-ed');
    if (!eds || !eds.length) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (tl.querySelector('.x-bead')) return;
    [].forEach.call(eds, function (ed) {
      var s = ed.querySelector('.aw-ed-h strong'); if (!s || s.querySelector('em')) return;
      var t = s.textContent.trim(), m = t.match(/^الدورة\s+(.*)$/);
      if (m) s.innerHTML = '<small>الدورة</small><em>' + m[1] + '</em><i class="x-ul"></i>';
    });
    var trk = document.createElement('i'); trk.className = 'x-trk'; trk.setAttribute('aria-hidden', 'true');
    var bead = document.createElement('span'); bead.className = 'x-bead'; bead.setAttribute('aria-hidden', 'true'); bead.innerHTML = '<b></b>';
    tl.appendChild(trk); tl.appendChild(bead);
    var bt = bead.querySelector('b'), act = null, ticking = false;
    function upd() {
      ticking = false;
      var R = tl.getBoundingClientRect(), vis = [].filter.call(eds, function (e) { return e.offsetHeight > 0; });
      if (!vis.length) return;
      var k0 = vis[0].querySelector('.aw-knot').getBoundingClientRect(), x = k0.left + k0.width / 2 - R.left;
      var y = Math.max(0, Math.min(R.height, innerHeight * .42 - R.top));
      trk.style.left = bead.style.left = x + 'px'; trk.style.height = y + 'px'; bead.style.top = y + 'px';
      var cur = null;
      vis.forEach(function (e) { var k = e.querySelector('.aw-knot').getBoundingClientRect(); if (k.top + k.height / 2 - R.top <= y + 6) cur = e; });
      if (!cur) cur = vis[0];
      if (cur !== act) {
        if (act) act.classList.remove('x-act');
        act = cur; act.classList.add('x-act');
        bt.textContent = AR(act.querySelector('.aw-knot b').textContent.trim());
        bead.classList.remove('pop'); void bead.offsetWidth; bead.classList.add('pop');
      }
      bead.classList.toggle('show', R.top < innerHeight * .42 && R.bottom > innerHeight * .42);
    }
    var on = function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } };
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    document.querySelectorAll('#aw-winners [data-aw-f]').forEach(function (b) { b.addEventListener('click', function () { setTimeout(on, 60); setTimeout(on, 500); }); });
    upd();
  })();
})();

/* أسماء الفائزين تحت الأوسمة: سطران على الأكثر (يصغر خط الاسم الطويل قليلًا حتى يتسع) */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  function fit() {
    document.querySelectorAll('#aw-winners .aw-m button > b').forEach(function (b) {
      if (!b.offsetHeight) return;
      b.style.removeProperty('font-size');
      var fs = parseFloat(getComputedStyle(b).fontSize), lh = parseFloat(getComputedStyle(b).lineHeight) / fs || 1.35;
      while (b.offsetHeight > fs * lh * 2 + 2 && fs > 10.5) { fs -= .5; b.style.setProperty('font-size', fs + 'px', 'important'); }
    });
  }
  var tries = 0;
  (function wait() { if (!document.querySelector('#aw-winners .aw-m button > b')) { if (tries++ < 80) setTimeout(wait, 150); return; } fit(); setTimeout(fit, 600); if (document.fonts) document.fonts.ready.then(fit); })();
  addEventListener('resize', fit);
  document.addEventListener('click', function (e) { if (e.target.closest('#aw-winners [data-aw-f]')) setTimeout(fit, 80); });
})();

/* «كيف تُمنح الجائزة؟» (٢٨ نوفمبر، مبسّط): سطر واحد «تتناوب الجائزة كل عام بين دورتين»، ثم بطاقتان متقابلتان بينهما ⇄:
   عام للعُمانيين فقط (وسام الاستحقاق — لعمل واحد) / وعام للعُمانيين والعرب (وسام السلطان قابوس — على مجمل الأعمال)، وملاحظة التوقف. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var tries = 0;
  (function wait() {
    var st = document.querySelector('#aw-how .aw-how-stage'), pz = st && st.querySelector('.aw-prizes');
    if (!pz) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (st.querySelector('.x-sm')) return;
    var g = function (c, s) { var e = pz.querySelector(c + ' ' + s); return e ? e.textContent.trim() : ''; };
    var x = document.createElement('div'); x.className = 'x-sm x-sm2';
    var card = function (c, k, w, who) { return '<div class="sm-c ' + c + '"><span class="sm-hang" aria-hidden="true"><i class="sm-rib"></i><i class="sm-md"><em>' + k + '</em></i></span>' +
      '<small>' + w + '</small><b>' + who + '</b><i class="sm-hr"></i><p>' + g(c === 'o' ? '.p-oman' : '.p-arab', 'p') + '</p><em class="sm-for">' + (c === 'o' ? 'تُمنح لعمل واحد في أحد فروعها' : g('.p-arab', 'em')) + '</em></div>'; };
    x.innerHTML = '<div class="sm-arc" aria-hidden="true"><svg viewBox="0 0 300 46" preserveAspectRatio="none"><path pathLength="1" d="M70 42 C110 4 190 4 230 42"/><path class="hd" d="M225 33 L230 42 L220 41"/><path class="hd" d="M75 33 L70 42 L80 41"/></svg><span>تتناوب كل عام</span></div>' +
      '<div class="sm-pair">' + card('o', 'عُمانية', 'عام', 'للعُمانيين فقط') + card('a', 'عربية', 'وعام', 'للعُمانيين والعرب') + '</div>' +
      '<p class="sm-note"><i></i>توقّفت الجائزة عامي ٢٠٢٠ و٢٠٢١</p>';
    var k = 0; setInterval(function () { k = 1 - k; x.querySelectorAll('.sm-c').forEach(function (c, j) { c.classList.toggle('lit', j === k); }); }, 2600);
    x.querySelector('.sm-c.o').classList.add('lit');
    st.insertBefore(x, st.firstChild);
    st.querySelectorAll(':scope > .aw-lead, :scope > .aw-alt, :scope > .aw-prizes, :scope > .x-cn').forEach(function (e) { e.classList.add('x-sm-src'); });
  })();
})();

/* الدورات (٢٨ نوفمبر، بديل الخط المتحرك): «عنوان الدورة الملاصق» — عنوان كل دورة يلتصق أعلى الشاشة شريطًا رفيعًا
   («الدورة الثالثة عشرة · ٢٠٢٦ · دورة عُمانية») ما دام القارئ بين فائزيها، ثم يدفعه عنوان الدورة التالية ويحل محله. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var AR = function (s) { return String(s).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var tries = 0;
  (function wait() {
    var eds = document.querySelectorAll('#aw-winners .aw-tl > .aw-ed');
    if (!eds.length || !document.querySelector('#aw-winners .aw-ed-h strong em')) { if (tries++ < 80) setTimeout(wait, 150); return; }
    return; // «عنوان الدورة الملاصق» أُلغي (٢٨ نوفمبر) — رجعنا إلى الخط الرفيع والمعيّن
    var hd = document.querySelector('.site-header'), top = hd ? hd.offsetHeight : 64;
    document.documentElement.style.setProperty('--x-hdr', top + 'px');
    [].forEach.call(eds, function (ed) {
      var h = ed.querySelector('.aw-ed-h'), s = h.querySelector('strong'), y = ed.querySelector('.aw-knot b');
      var sp = document.createElement('span'); sp.className = 'x-yr'; sp.textContent = AR(y ? y.textContent.trim() : ''); s.appendChild(sp);
    });
    var tick = false;
    function upd() {
      tick = false;
      [].forEach.call(eds, function (ed) {
        var h = ed.querySelector('.aw-ed-h'), r = h.getBoundingClientRect(), E = ed.getBoundingClientRect();
        var st = r.top <= top + 1 && E.bottom > top + r.height + 4;
        if (st && !h.classList.contains('x-stuck')) { var L = r.left, Rr = innerWidth - r.right; var S = function (k, v) { h.style.setProperty(k, v, 'important'); }; S('margin-left', -L + 'px'); S('margin-right', -Rr + 'px'); S('padding-left', (L + 16) + 'px'); S('padding-right', (Rr + 16) + 'px'); }
        if (!st && h.classList.contains('x-stuck')) { ['margin-left', 'margin-right', 'padding-left', 'padding-right'].forEach(function (k) { h.style.removeProperty(k); }); }
        h.classList.toggle('x-stuck', st);
      });
    }
    addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  })();
})();

}
