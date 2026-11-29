/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* جائزة السلطان قابوس للثقافة — للكمبيوتر فقط. ملف مولَّد: عدّل «من الهاتف.txt» و«كمبيوتر.js» ثم شغّل «نقل من الهاتف.py». */
/* ← من الهاتف: جائزة السلطان قابوس للثقافة/touches.js 5–57 */
(function () {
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

/* ← من الهاتف: جائزة السلطان قابوس للثقافة/touches.js 62–97 */
(function () {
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

/* ← من الهاتف: جائزة السلطان قابوس للثقافة/touches.js 153–193 */
(function () {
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

/* ← من الهاتف: جائزة السلطان قابوس للثقافة/touches.js 214–233 */
(function () {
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

}
