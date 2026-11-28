/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — جائزة بلعرب للتصميم المعماري.
   «الفكرة ← عن الجائزة» (٢٧ نوفمبر): «المجسّم» — فقرة «عن الجائزة» نفسها تُروى بمجسّم معماري ثلاثي الأبعاد حيّ (CSS 3D، بلا صور ولا مكتبات)
   على منصة عرض تحت الإضاءة، يدور ببطء، وتلحق به خطوط التعليقات كما في عروض المعماريين:
   ١) يُطرح موقع وموضوع: لوح الموقع بخطوط الكنتور، ودبوس «موقع حقيقي في محافظة عُمانية»، وغلاف متقطع «موضوع معماري جديد في كل دورة».
   ٢) يتنافس الشباب العُماني: تصاميم شبحية تتعاقب داخل الغلاف، ثم يثبت تصميم يجمع «الأصالة» (حصن عُماني بشرفات وبرج وباب مقوّس)
      و«المعاصرة» (كتلة زجاجية معلّقة).
   ٣) يُسلَّم للتنفيذ: يتحوّل المجسّم الأبيض إلى مواد حقيقية من الأرض إلى الأعلى (حجر وزجاج وشجر)،
      ويظهر شريط «يُسلَّم المشروع الفائز إلى جهة حكومية لتنفيذه».
   في الأسفل لوحة نحاسية كلوحات المعارض: مسابقة محلية سنوية برؤية عالمية · أطلقها صاحب السمو … · ١٥ يناير ٢٠٢٢.
   لا يُبرز مشروعًا فائزًا بعينه. لمس المجسّم يعيد العرض. الفقرة الأصلية تبقى مخفية بصريًا لقارئات الشاشة.
   النسخ السابقة: «نسخة سابقة - المخطط المعماري»، «نسخة سابقة - من فكرة إلى معلم (المشاريع الفائزة)». */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var tries = 0;
  (function wait() {
    var txt = document.querySelector('#c-about .ax-txt'), p = txt && txt.querySelector(':scope > p');
    if (!p) { if (tries++ < 60) setTimeout(wait, 150); return; }
    return; // «المجسّم» أُوقف (٢٨ نوفمبر) — محفوظ في «نسخة سابقة - المجسّم ثلاثي الأبعاد»؛ حلّت محله «معادلة الجائزة» أدناه
  })();

  function build(p) {
    var D = function (cls, css, html) { var e = document.createElement('div'); e.className = cls; if (css) e.style.cssText = css; if (html) e.innerHTML = html; return e; };
    var px = function (n) { return (+n.toFixed(2)) + 'px'; };
    var T3 = function (x, y, z) { return 'translate3d(' + px(x) + ',' + px(y) + ',' + px(z) + ')'; };
    var face = function (cls, w, h, tf) { return D('f ' + cls, 'width:' + px(w) + ';height:' + px(h) + ';margin:' + px(-h / 2) + ' 0 0 ' + px(-w / 2) + ';transform:' + tf); };

    var root = D('x-mq'); root.setAttribute('aria-hidden', 'true');
    root.innerHTML =
      '<ol class="stp"><li><i>١</i><span>يُطرح موقع وموضوع</span></li><li><i>٢</i><span>يتنافس الشباب العُماني</span></li><li><i>٣</i><span>يُسلَّم للتنفيذ</span></li></ol>' +
      '<div class="sc"><i class="sun"></i><div class="cam"><div class="n w"></div></div><svg class="ln"></svg>' +
        '<div class="lb r t l-her"><b>الأصالة</b></div>' +
        '<div class="lb l t l-gls"><b>المعاصرة</b></div>' +
        '<div class="lb r b l-site"><b>موقع حقيقي</b><small>في محافظة عُمانية</small></div>' +
        '<div class="lb l b l-thm"><b>موضوع معماري جديد</b><small>في كل دورة</small></div>' +
        '<div class="rb">يُسلَّم المشروع الفائز إلى جهة حكومية لتنفيذه</div><span class="rp">↺</span>' +
        '<div class="plq"><small>مسابقة محلية سنوية برؤية عالمية</small><b>أطلقها صاحب السمو السيد بلعرب بن هيثم آل سعيد</b><em>١٥ يناير ٢٠٢٢</em></div>' +
      '</div>';
    var SC = root.querySelector('.sc'), W = root.querySelector('.w'), SV = root.querySelector('.ln');

    // جزء من المجسّم: نقطة على الأرض (x, z) مرفوعة y0، وغلاف «نمو» يكبر من الأرض
    function part(cls, x, z, y0, css) { var r = D('n rs ' + cls, 'transform:' + T3(x, -(y0 || 0), z) + ';' + (css || '')), g = D('n gr'); r.appendChild(g); W.appendChild(r); return g; }
    function box(g, w, h, d, o) {
      o = o || {};
      var b = D('n bx', 'transform:translateY(' + px(-h / 2) + ')');
      b.appendChild(face('ft', w, h, 'translateZ(' + px(d / 2) + ')'));
      b.appendChild(face('bk', w, h, 'rotateY(180deg) translateZ(' + px(d / 2) + ')'));
      b.appendChild(face('rt', d, h, 'rotateY(90deg) translateZ(' + px(w / 2) + ')'));
      b.appendChild(face('lt', d, h, 'rotateY(-90deg) translateZ(' + px(w / 2) + ')'));
      if (!o.nt) b.appendChild(face('tp', w, d, 'rotateX(90deg) translateZ(' + px(h / 2) + ')'));
      g.appendChild(b); return b;
    }
    // شرفات عُمانية مسنّنة على حواف السطح
    function crown(b, w, h, d) {
      var y = px(-h / 2 - 3.5);
      b.appendChild(face('cr', w, 7, 'translate3d(0,' + y + ',' + px(d / 2) + ')'));
      b.appendChild(face('cr', w, 7, 'translate3d(0,' + y + ',' + px(-d / 2) + ') rotateY(180deg)'));
      b.appendChild(face('cr', d, 7, 'translate3d(' + px(w / 2) + ',' + y + ',0) rotateY(90deg)'));
      b.appendChild(face('cr', d, 7, 'translate3d(' + px(-w / 2) + ',' + y + ',0) rotateY(-90deg)'));
    }
    // برج دائري (منشور بأوجه كثيرة) بشرفات
    function tower(g, r, h, n) {
      var b = D('n bx', 'transform:translateY(' + px(-h / 2) + ')'), cw = 2 * r * Math.sin(Math.PI / n) + .7, ap = r * Math.cos(Math.PI / n);
      for (var i = 0; i < n; i++) {
        var a = i * 360 / n, l = (.5 + .5 * Math.cos((a + 40) * Math.PI / 180)).toFixed(2);
        var f = face('cy', cw, h, 'rotateY(' + a + 'deg) translateZ(' + px(ap) + ')'); f.style.setProperty('--l', l);
        if (i % 5 === 1) f.innerHTML = '<i class="sl"></i>';
        b.appendChild(f);
        if (i % 2 === 0) { var c = face('cr cy', cw, 7, 'translateY(' + px(-h / 2 - 3.5) + ') rotateY(' + a + 'deg) translateZ(' + px(ap) + ')'); c.style.setProperty('--l', l); b.appendChild(c); }
      }
      b.appendChild(face('tp dsc', 2 * r, 2 * r, 'rotateX(90deg) translateZ(' + px(h / 2) + ')'));
      g.appendChild(b); return b;
    }

    // اللوح: سطحه عند y=0 وسماكته ١٠
    var B = box(part('brd', 0, 0, -10), 250, 10, 150);
    B.querySelector('.tp').innerHTML = '<i class="cnt"></i><i class="plot"></i><i class="shd"></i><i class="win"></i><i class="psh"></i>';
    // الغلاف: «موضوع معماري جديد»
    box(part('env', 0, 2, 0), 214, 88, 124);
    // تصاميم الشباب المتنافسة (أشباح تتعاقب)
    [[[0, 0, 0, 40, 84, 40]], [[0, 0, 0, 150, 24, 84]], [[-38, 0, 0, 30, 66, 30], [38, 0, 0, 30, 66, 30]],
     [[0, 0, 0, 120, 18, 76], [0, 0, 18, 80, 18, 52], [0, 0, 36, 40, 18, 28]]].forEach(function (set, k) {
      set.forEach(function (q) { box(part('gh', q[0], q[1], q[2], '--gd:' + (k * .62) + 's'), q[3], q[4], q[5]); });
    });
    // التصميم الذي يثبت: الأصالة (حصن وبرج) + المعاصرة (كتلة زجاجية معلّقة)
    var H = box(part('her fin', 40, 6, 0, '--bd:0s;--md:.35s'), 62, 44, 48);
    crown(H, 62, 44, 48);
    H.querySelector('.ft').innerHTML = '<i class="frz"></i><svg class="dr" viewBox="0 0 12 20"><path d="M0 20V8.5C0 4 3 1.5 6 0C9 1.5 12 4 12 8.5V20Z"/></svg><i class="wn" style="right:9px"></i><i class="wn" style="left:9px"></i>';
    H.querySelector('.rt').innerHTML = '<i class="frz"></i><i class="wn" style="right:11px"></i><i class="wn" style="left:11px"></i>';
    H.querySelector('.lt').innerHTML = '<i class="frz"></i>';
    tower(part('her fin', 84, -12, 0, '--bd:.22s;--md:.6s'), 11, 74, 14);
    box(part('cnc fin', -12, 4, 0, '--bd:.34s;--md:.15s'), 18, 14, 28);
    box(part('cnc fin', -82, -14, 0, '--bd:.42s;--md:.15s'), 3, 14, 3);
    box(part('cnc fin', -82, 22, 0, '--bd:.42s;--md:.15s'), 3, 14, 3);
    var G = box(part('gls fin', -44, 4, 14, '--bd:.5s;--md:.55s'), 86, 30, 48, { nt: 1 });
    G.appendChild(face('slab', 84, 46, 'rotateX(90deg)'));
    box(part('cnc fin', -44, 4, 44, '--bd:.78s;--md:.85s'), 94, 3, 54);

    // لوحات تواجه الكاميرا دائمًا (الأشجار والدبوس)
    var BB = [];
    var bb = function (cls, x, z, html) { var e = D('bb ' + cls, '', html); W.appendChild(e); BB.push({ e: e, x: x, z: z }); return e; };
    [[-108, -54, 1], [-114, 30, .85], [106, -50, 1.1], [16, 60, .8], [-62, 58, 1], [60, -62, .9]].forEach(function (t, i) {
      bb('tree', t[0], t[1], '<b style="--s:' + t[2] + ';--td:' + (i * .08).toFixed(2) + 's"><i></i><i></i></b>');
    });
    var pin = bb('pinb', 104, 56, '<svg viewBox="0 0 24 30"><path d="M12 29s-9-8.6-9-16a9 9 0 0 1 18 0c0 7.4-9 16-9 16z"/><circle cx="12" cy="13" r="3.4"/></svg><i class="an"></i>');

    // نقاط ربط التعليقات بالمجسّم
    var AN = { site: pin.querySelector('.an') };
    var an = function (k, x, y, z) { var e = D('an', 'transform:' + T3(x, y, z)); W.appendChild(e); AN[k] = e; };
    an('her', 84, -84, -12); an('gls', -87, -40, 28); an('thm', -107, -44, 64);
    var LB = [['her', 'r', 't'], ['gls', 'l', 't'], ['site', 'r', 'b'], ['thm', 'l', 'b']].map(function (q) {
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'c c-' + q[0]);
      g.innerHTML = '<polyline/><circle class="rg" r="5"/><circle class="dt" r="2.2"/>';
      SV.appendChild(g);
      return { side: q[1], top: q[2] === 't', lb: root.querySelector('.l-' + q[0]), an: AN[q[0]], pl: g.querySelector('polyline'), c: g.querySelectorAll('circle') };
    });

    p.after(root); p.classList.add('x-off');

    // الدوران والتعليقات في كل إطار
    var RX = -24, t0 = 0, raf = 0, vis = false;
    function frame(now) {
      if (!t0) t0 = now;
      var t = (now - t0) / 1000, ry = RM ? -16 : -14 + 17 * Math.sin(t * Math.PI * 2 / 18);
      W.style.transform = 'rotateX(' + RX + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
      var cb = ' rotateY(' + (-ry).toFixed(2) + 'deg) rotateX(' + (-RX) + 'deg)';
      BB.forEach(function (o) { o.e.style.transform = T3(o.x, 0, o.z) + cb; });
      var s = SC.getBoundingClientRect();
      LB.forEach(function (o) {
        var r = o.lb.getBoundingClientRect(), a = o.an.getBoundingClientRect();
        var ax = a.left + a.width / 2 - s.left, ay = a.top + a.height / 2 - s.top, y = (o.top ? r.bottom + 1 : r.top - 2) - s.top;
        var xo = (o.side === 'r' ? r.right : r.left) - s.left, xi = (o.side === 'r' ? r.left - 4 : r.right + 4) - s.left;
        o.pl.setAttribute('points', [xo, y, xi, y, ax, ay].map(function (v) { return v.toFixed(1); }).join(' '));
        o.c.forEach(function (c) { c.setAttribute('cx', ax.toFixed(1)); c.setAttribute('cy', ay.toFixed(1)); });
      });
      if (vis && !RM) raf = requestAnimationFrame(frame);
    }

    // العرض: الفصول الثلاثة
    var Q = [], ST = root.querySelectorAll('.stp li');
    var step = function (n) { [].forEach.call(ST, function (li, i) { li.classList.toggle('on', i === n - 1); li.classList.toggle('done', i < n - 1 || n === 4); }); };
    function play() {
      Q.forEach(clearTimeout); Q = [];
      root.className = 'x-mq'; step(0); void root.offsetWidth;
      var at = function (ms, c, n) { Q.push(setTimeout(function () { root.classList.add(c); if (n) step(n); }, RM ? 0 : ms)); };
      at(0, 'go', 1); at(200, 'k-brd'); at(900, 'k-pin'); at(1700, 'k-env');
      at(2700, 'k-cmp', 2); at(5300, 'k-bld'); at(6500, 'k-lbl');
      at(7600, 'k-real', 3); at(9900, 'k-done', 4);
    }
    var played = false;
    new IntersectionObserver(function (es) {
      vis = es[0].isIntersecting; cancelAnimationFrame(raf);
      if (!vis) return;
      if (!played) { played = true; play(); }
      raf = requestAnimationFrame(frame);
    }, { threshold: .35 }).observe(SC);
    SC.addEventListener('click', play);
    requestAnimationFrame(frame);
  }
})();

/* كلمة سموّه (٢٨ نوفمبر): «قراءة الكلمة كاملة» تفتح «الورقة المنبثقة» نفسها المعتمدة لكلمات الوزراء في صفحات المؤسسات
   (أنماطها من «كلمة الرئيس والمسؤول (مشترك)»): صورة سموّه في الأعلى، والكلمة كاملة يصغر خطها لتتسع للشاشة،
   ثم «مع تحيات» والتوقيع «بلعرب بن هيثم آل سعيد» يُكتب بالخط العربي ويُرسم تحته خط. الورقة خارج القسم فلا تتداخل مع ما تحته.
   الصفحة خلف الورقة مثبّتة في مكانها، وتعود إليه بالضبط عند الإغلاق. */
var xLock = (function () {
  // قفل لا يحرّك الصفحة: نمنع تمريرها خلف الطبقة، ونعيدها إلى مكانها بالضبط إن تحركت
  var y = 0, n = 0, h = document.documentElement;
  var stop = function (e) { if (!e.target.closest || !e.target.closest('.x-pv, .xw-sheet-in')) e.preventDefault(); };
  return {
    on: function () { if (n++) return; y = scrollY; h.style.overflow = 'hidden'; document.addEventListener('touchmove', stop, { passive: false }); },
    off: function () { if (!n || --n) return; h.style.overflow = ''; document.removeEventListener('touchmove', stop, { passive: false });
      if (Math.abs(scrollY - y) > 2) { var sb = h.style.scrollBehavior; h.style.scrollBehavior = 'auto'; scrollTo(0, y); h.style.scrollBehavior = sb; } }
  };
})();
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var T = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var tries = 0;
  (function wait() {
    var sec = document.getElementById('c-word'), d = sec && sec.querySelector('details.w-full');
    if (!d) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (document.querySelector('.xw-sheet.x-bw')) return;
    var img = sec.querySelector('.w-stage image'), photo = img ? (img.getAttribute('href') || img.getAttribute('xlink:href')) : '';
    var name = T(sec.querySelector('.w-name')) || 'بلعرب بن هيثم آل سعيد', kick = T(sec.querySelector('.w-kicker')) || 'كلمة صاحب السمو';
    var paras = [].map.call(d.querySelectorAll(':scope > div > p:not(.w-src)'), T).filter(Boolean);
    var src = d.querySelector('.w-src'), q = T(sec.querySelector('.w-quote'));
    var sh = document.createElement('div'); sh.className = 'xw-sheet x-bw';
    sh.innerHTML = '<div class="xw-sheet-in" role="dialog" aria-modal="true" aria-label="' + esc(kick) + '"><i class="xw-grab"></i>' +
      '<div class="xw-hd"><span class="xw-mini x-bw-ph">' + (photo ? '<img src="' + photo + '" alt="">' : '') + '</span>' +
      '<div class="xw-hd-t"><small>' + esc(kick) + '</small><b>صاحب السمو السيد ' + esc(name) + '</b><em>جائزة بلعرب بن هيثم للتصميم المعماري</em></div>' +
      '<button type="button" class="xw-x" aria-label="إغلاق">×</button></div>' +
      '<div class="xw-body">' + (q ? '<p class="xw-q">' + esc(q) + '</p>' : '') + paras.map(function (p) { return '<p class="xw-p">' + esc(p) + '</p>'; }).join('') +
      (src ? '<p class="xw-srcl">' + src.innerHTML + '</p>' : '') +
      '<div class="xw-sign"><small>مع تحيات</small><b>' + esc(name) + '</b><svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M298 8 C230 0 170 14 110 8 S30 2 2 10"/></svg></div></div></div>';
    document.body.appendChild(sh);
    var inn = sh.firstChild;
    function fit() {
      var fs = 14; inn.classList.remove('scroll'); inn.style.setProperty('--fs', fs + 'px');
      while (inn.scrollHeight > inn.clientHeight + 1 && fs > 11.5) { fs -= .25; inn.style.setProperty('--fs', fs + 'px'); }
      if (inn.scrollHeight > inn.clientHeight + 1) inn.classList.add('scroll');
    }
    var open = function () { sh.classList.remove('sign'); sh.classList.add('on'); xLock.on(); fit(); inn.scrollTop = 0; setTimeout(function () { sh.classList.add('sign'); }, 350); };
    var close = function () { if (!sh.classList.contains('on')) return; sh.classList.remove('on', 'sign'); xLock.off(); };
    d.querySelector('summary').addEventListener('click', function (e) { e.preventDefault(); e.stopImmediatePropagation(); open(); }, true);
    sh.addEventListener('click', function (e) { if (e.target === sh || e.target.closest('.xw-x')) close(); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    var y0 = null;
    inn.addEventListener('touchstart', function (e) { y0 = inn.scrollTop > 0 ? null : e.touches[0].clientY; }, { passive: true });
    inn.addEventListener('touchend', function (e) { if (y0 != null && e.changedTouches[0].clientY - y0 > 80) close(); y0 = null; }, { passive: true });
  })();
})();

/* الدورات (٢٨ نوفمبر): بطاقات الفائزين ثلاثة في السطر بلا أسماء (صورة المعلم ورقم المركز واسم المشروع فقط).
   لمس البطاقة يفتح «عرض المشروع»: الصورة تنفتح من البطاقة نفسها إلى ملء الشاشة، ثم تُستعرض التفاصيل كإنفوجرافيك متحرك:
   وسام المركز بحلقة تُرسم، وبطاقات الدورة والموقع وعدد المصممين، والفريق بدوائر الأحرف الأولى، و«لماذا فاز؟» نقاطًا على خط يُرسم، والمصدر.
   صور المشروع الأخرى مصغّرات تبدّل الصورة. زر رجوع، وزر الرجوع في الجوال يغلق العرض. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var T = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var tries = 0;
  (function wait() {
    var cards = document.querySelectorAll('#c-cycles .cz-w');
    if (!cards.length) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (document.querySelector('.x-pv')) return;
    var pv = document.createElement('div'); pv.className = 'x-pv'; pv.setAttribute('role', 'dialog'); pv.setAttribute('aria-modal', 'true');
    document.body.appendChild(pv);
    var isOpen = false, Q = [];

    function points(t) {
      var s = t.split(/(?<=[.؛])\s+/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (s.length < 2) { var acc = '', out = []; t.split(/(?<=،)\s+/).forEach(function (c) { acc = acc ? acc + ' ' + c : c; if (acc.length > 45) { out.push(acc); acc = ''; } }); if (acc) out.length ? out[out.length - 1] += ' ' + acc : out.push(acc); s = out; }
      return s.slice(0, 5).map(function (x) { return x.replace(/[،؛]$/, '.'); });
    }
    function open(li) {
      var panel = li.closest('.cz-panel'), band = panel.querySelector('.cz-band');
      var img = li.querySelector('.cz-img img'), num = T(li.querySelector('.cz-medal b')) || '١';
      var medalTxt = T(li.querySelector('.cz-medal')).replace(num, '').trim() || 'المركز';
      var shots = [].map.call(li.querySelectorAll('.cz-thumbs button'), function (b) { return { src: b.getAttribute('data-src'), cap: b.getAttribute('data-cap') || '' }; });
      if (!shots.length) shots = [{ src: img.currentSrc || img.src, cap: img.alt }];
      var team = [].map.call(li.querySelectorAll('.cz-team li'), T).filter(Boolean);
      var why = T(li.querySelector('.cz-why p')), cr = li.querySelector('.cz-credit a');
      var kick = T(band && band.querySelector('.cz-band-k')), loc = T(band && band.querySelector('.cz-band-t p')), site = T(band && band.querySelector('.cz-band-t h3'));
      var cyc = kick.split('·')[0].trim(), yr = (kick.split('·')[1] || '').trim();
      var rank = { '١': 'g', '٢': 's', '٣': 'b' }[num] || 'b';
      var nTeam = team.length, P = points(why);
      pv.className = 'x-pv m-' + rank;
      pv.innerHTML =
        '<div class="pv-bar"><button type="button" class="pv-back" aria-label="رجوع">→</button><span>' + esc(kick) + (site ? ' · ' + esc(site) : '') + '</span></div>' +
        '<div class="pv-hero"><img class="pv-im" src="' + shots[0].src + '" alt="' + esc(shots[0].cap) + '"><i class="pv-sh"></i>' +
          '<div class="pv-ht"><span class="pv-medal"><svg viewBox="0 0 64 64"><circle class="tr" cx="32" cy="32" r="28"/><circle class="rg" cx="32" cy="32" r="28" pathLength="1"/></svg><b>' + esc(num) + '</b></span>' +
          '<div><small>' + esc(medalTxt) + '</small><h3>' + esc(T(li.querySelector('.cz-body h4'))) + '</h3></div></div>' +
          '<p class="pv-cap">' + esc(shots[0].cap) + '</p></div>' +
        (shots.length > 1 ? '<div class="pv-th">' + shots.map(function (s, i) { return '<button type="button" class="' + (i ? '' : 'on') + '" data-i="' + i + '" style="--i:' + i + '"><img src="' + s.src + '" alt=""></button>'; }).join('') + '</div>' : '') +
        '<div class="pv-stats">' +
          '<div style="--i:0"><i>' + ico('cal') + '</i><b>' + esc(cyc || 'الدورة') + '</b><span>' + esc(yr) + '</span></div>' +
          '<div style="--i:1"><i>' + ico('pin') + '</i><b>' + esc(site || loc) + '</b><span>' + esc(loc.split('،').pop().trim()) + '</span></div>' +
          '<div style="--i:2"><i>' + ico('ppl') + '</i><b class="pv-cnt" data-n="' + nTeam + '">' + AR(0) + '</b><span>' + (nTeam > 1 ? 'مصممين' : 'مصمم') + '</span></div>' +
        '</div>' +
        (nTeam ? '<section class="pv-sec pv-team"><h4><span>' + (nTeam > 1 ? 'فريق التصميم' : 'المصمم') + '</span></h4><ul>' + team.map(function (n, i) {
          var w = n.replace(/^(م\.|د\.)\s*/, '').split(' '); return '<li style="--i:' + i + '"><i>' + esc(w[0].charAt(0)) + '</i><span>' + esc(n) + '</span></li>'; }).join('') + '</ul></section>' : '') +
        (P.length ? '<section class="pv-sec pv-why"><h4><span>لماذا فاز؟</span></h4><ol>' + P.map(function (s, i) { return '<li style="--i:' + i + '"><i>' + AR(i + 1) + '</i><p>' + esc(s) + '</p></li>'; }).join('') + '</ol></section>' : '') +
        (cr ? '<p class="pv-src">المصدر: <a href="' + cr.href + '" target="_blank" rel="noopener">' + esc(T(cr)) + '</a></p>' : '');
      // الصورة تنفتح من البطاقة نفسها
      var hero = pv.querySelector('.pv-hero');
      clearTimeout(pv.__t); pv.classList.remove('out'); pv.classList.add('on'); if (!isOpen) xLock.on(); pv.scrollTop = 0;
      var a = li.querySelector('.cz-img').getBoundingClientRect(), h = hero.getBoundingClientRect();
      hero.style.clipPath = 'inset(' + Math.max(0, a.top - h.top) + 'px ' + Math.max(0, h.right - a.right) + 'px ' + Math.max(0, h.bottom - a.bottom) + 'px ' + Math.max(0, a.left - h.left) + 'px round 14px)';
      void hero.offsetWidth; pv.classList.add('go'); hero.style.clipPath = '';
      Q.forEach(clearTimeout); Q = [];
      Q.push(setTimeout(function () { pv.classList.add('in'); count(); }, 650));
      pv.querySelector('.pv-back').addEventListener('click', function () { close(false); });
      pv.querySelectorAll('.pv-th button').forEach(function (b) {
        b.addEventListener('click', function () {
          var s = shots[+b.getAttribute('data-i')], im = pv.querySelector('.pv-im');
          pv.querySelectorAll('.pv-th button').forEach(function (x) { x.classList.toggle('on', x === b); });
          im.classList.add('sw'); setTimeout(function () { im.src = s.src; im.alt = s.cap; pv.querySelector('.pv-cap').textContent = s.cap; im.classList.remove('sw'); }, 260);
        });
      });
      // مراقبة الأقسام لتتحرك عند ظهورها
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('vis'); }); }, { root: pv, threshold: .2 });
      pv.querySelectorAll('.pv-sec').forEach(function (s) { io.observe(s); });
      if (!isOpen) { isOpen = true; history.pushState({ xpv: 1 }, ''); }
    }
    function count() {
      var c = pv.querySelector('.pv-cnt'); if (!c) return; var n = +c.getAttribute('data-n'), k = 0;
      (function st() { c.textContent = AR(k); if (k++ < n) setTimeout(st, 180); })();
    }
    function close(fromPop) {
      if (!isOpen) return; isOpen = false; Q.forEach(clearTimeout);
      pv.classList.add('out'); xLock.off();
      pv.__t = setTimeout(function () { pv.classList.remove('in', 'go', 'on', 'out'); }, 320);
      if (!fromPop) { pv.__pop = true; history.back(); }
    }
    function ico(k) {
      var I = { cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>', ppl: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.4 2.7-6 6-6s6 2.6 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.3A5 5 0 0 1 21 19"/>' };
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</svg>';
    }
    // نلتقط «رجوع» قبل سكربت الموقع (الذي يمرّر الصفحة إلى أعلاها عند الرجوع)
    addEventListener('popstate', function (e) { if (!isOpen && !pv.__pop) return; e.stopImmediatePropagation(); pv.__pop = false; close(true); }, true);
    addEventListener('keydown', function (e) { if (e.key === 'Escape') close(false); });
    [].forEach.call(cards, function (li) {
      li.setAttribute('tabindex', '0');
      var im = li.querySelector('.cz-img img'); if (im) im.loading = 'eager';
      li.addEventListener('click', function (e) { if (e.target.closest('a')) return; e.preventDefault(); e.stopPropagation(); open(li); }, true);
    });
  })();
})();

/* أهداف الجائزة (٢٨ نوفمبر): مبسطة وواضحة بحركة — عند ظهورها تنهض البطاقات تباعًا وتُرسم أيقوناتها،
   ثم ينتقل «ضوء» ذهبي هادئ بين الأهداف واحدًا تلو الآخر. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var tries = 0;
  (function wait() {
    var ol = document.querySelector('#c-about .ax-goals');
    if (!ol || !ol.children.length) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (ol.classList.contains('x-gl')) return;
    ol.classList.add('x-gl');
    var li = [].slice.call(ol.children), k = -1, tm = null;
    li.forEach(function (l, i) { l.style.setProperty('--d', (i * .14) + 's'); l.querySelectorAll('.ax-gi svg path, .ax-gi svg circle').forEach(function (p) { p.setAttribute('pathLength', '1'); }); });
    var spot = function () { li.forEach(function (l, i) { l.classList.toggle('x-on', i === k); }); };
    var cycle = function () { k = (k + 1) % li.length; spot(); tm = setTimeout(cycle, 2600); };
    new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { ol.classList.add('x-in'); if (!tm) tm = setTimeout(cycle, 1600); }
      else { clearTimeout(tm); tm = null; k = -1; spot(); }
    }, { threshold: .3 }).observe(ol);
  })();
})();

/* «الأهداف» و«ما يميّز الجائزة» (٢٨ نوفمبر): كل منهما في مستطيل عرضي واحد بدل القوائم الطولية.
   يعرض بندًا واحدًا كل مرة بحركة: وسام بأيقونة البند وحلقة ذهبية تمتلئ بمدة العرض، الرقم والعنوان ينهضان، والنص يظهر،
   وضوء ذهبي يعبر المستطيل عند كل انتقال. في الأسفل شريط مقاطع (كالقصص) بعناوين البنود: لمسه ينقل للبند، والسحب يمينًا/يسارًا كذلك.
   يتوقف إذا خرج من الشاشة. القوائم الأصلية مخفية بصريًا (تبقى لقارئات الشاشة). */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var T = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
  function show(list, items, theme, head) {
    if (!list || list.classList.contains('x-shd')) return;
    list.classList.add('x-shd');
    var n = items.length, DUR = 5200;
    var box = document.createElement('div'); box.className = 'x-sh ' + theme; box.setAttribute('aria-hidden', 'true'); box.style.setProperty('--dur', DUR + 'ms');
    box.innerHTML = (head ? '<div class="sh-hd">' + head + '</div>' : '') +
      '<div class="sh-stage"><i class="sh-light"></i>' + items.map(function (it, i) {
        return '<div class="sh-s" data-i="' + i + '"><span class="sh-big">' + AR(String(i + 1).padStart(2, '0')) + '</span>' +
          '<div class="sh-top"><span class="sh-med"><svg viewBox="0 0 60 60"><circle class="tr" cx="30" cy="30" r="27"/><circle class="rg" cx="30" cy="30" r="27" pathLength="1"/></svg><span class="sh-ic">' + it.ic + '</span></span>' +
          '<div class="sh-t"><small>' + AR(String(i + 1).padStart(2, '0')) + ' / ' + AR(String(n).padStart(2, '0')) + '</small><b>' + esc(it.t) + '</b></div></div>' +
          '<p>' + esc(it.d) + '</p></div>';
      }).join('') + '</div>' +
      '<div class="sh-nav">' + items.map(function (it, i) { return '<button type="button" data-i="' + i + '"><i><b></b></i><span>' + esc(it.t) + '</span></button>'; }).join('') + '</div>';
    list.after(box);
    var st = box.querySelector('.sh-stage'), S = box.querySelectorAll('.sh-s'), B = box.querySelectorAll('.sh-nav button');
    var fitH = function () { var h = 0; S.forEach(function (s) { h = Math.max(h, s.scrollHeight); }); st.style.height = h + 'px'; };
    fitH(); setTimeout(fitH, 600); if (document.fonts) document.fonts.ready.then(fitH);
    var k = -1, tm = null, vis = false;
    function go(i) {
      k = (i + n) % n;
      S.forEach(function (s, j) { s.classList.toggle('on', j === k); s.classList.toggle('was', j !== k && s.classList.contains('on')); });
      B.forEach(function (b, j) { b.classList.toggle('on', j === k); b.classList.toggle('done', j < k); b.querySelector('b').style.animation = 'none'; void b.offsetWidth; b.querySelector('b').style.animation = ''; });
      box.classList.remove('flash'); void box.offsetWidth; box.classList.add('flash');
      clearTimeout(tm); if (vis) tm = setTimeout(function () { go(k + 1); }, DUR);
    }
    B.forEach(function (b) { b.addEventListener('click', function () { go(+b.getAttribute('data-i')); }); });
    var x0 = null;
    st.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    st.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(k + (dx > 0 ? 1 : -1)); }, { passive: true });
    new IntersectionObserver(function (es) {
      vis = es[0].isIntersecting; box.classList.toggle('run', vis);
      if (vis) go(k < 0 ? 0 : k); else clearTimeout(tm);
    }, { threshold: .4 }).observe(box);
  }
  var tries = 0;
  (function wait() {
    var g = document.querySelector('#c-about .ax-goals'), f = document.querySelector('#c-about .ax-feats');
    if (!g || !f) { if (tries++ < 60) setTimeout(wait, 150); return; }
    show(g, [].map.call(g.children, function (li) { return { t: T(li.querySelector('b')), d: T(li.querySelector('p')), ic: ((li.querySelector('.ax-gi') || {}).innerHTML || '').replace(/ pathLength="1"/g, '') }; }), 't-dark');
    // «ما يميّز الجائزة» صار لوحة مستقلة (انظر أدناه)
  })();
})();

/* كلمة سموّه (٢٨ نوفمبر، لاحقًا): صندوق عرضي كصندوق كلمة رئيس جامعة السلطان قابوس، بألوان القسم الحالية (عاجي وذهبي وقوس فيروزي):
   صورة سموّه في نافذة مقوّسة وشعار الجائزة أعلاها، وبجانبها: صاحب السمو السيد، الاسم بالذهبي، الجائزة، الاقتباس، و«اقرأ الكلمة كاملة»
   التي تفتح الورقة المنبثقة نفسها. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var T = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var tries = 0;
  (function wait() {
    var sec = document.getElementById('c-word'), sm = sec && sec.querySelector('details.w-full summary');
    if (!sm) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (sec.querySelector('.x-bwc')) return;
    var img = sec.querySelector('.w-stage image'), photo = img ? (img.getAttribute('href') || img.getAttribute('xlink:href')) : '';
    var mark = (sec.getAttribute('style') || '').match(/url\(['"]?([^'")]+)/); mark = mark ? mark[1] : '';
    var q = T(sec.querySelector('.w-quote')), name = T(sec.querySelector('.w-name')) || 'بلعرب بن هيثم آل سعيد';
    var c = document.createElement('div'); c.className = 'x-bwc';
    c.innerHTML = '<figure class="bw-win" aria-hidden="true"><span class="bw-arch"></span>' + (photo ? '<img class="bw-ph" src="' + photo + '" alt="">' : '') +
      (mark ? '<span class="bw-key"><img src="' + mark + '" alt=""></span>' : '') + '<span class="bw-sill"></span></figure>' +
      '<div class="bw-copy"><i class="bw-hr"></i>' +
      '<p class="bw-q">' + q.split(' ').map(function (w, i) { return '<span style="--i:' + i + '">' + esc(w) + '</span>'; }).join(' ') + '</p>' +
      '<button type="button" class="bw-cta">اقرأ الكلمة كاملة <span aria-hidden="true">↑</span></button></div>' +
      '<div class="bw-sg"><small>صاحب السمو السيد</small><b>' + esc(name) + '</b><svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M298 8 C230 0 170 14 110 8 S30 2 2 10"/></svg></div>';
    sec.classList.add('x-bw-on'); sec.appendChild(c);
    c.querySelector('.bw-cta').addEventListener('click', function () { sm.click(); });
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) c.classList.add('in'); }, { threshold: .3 }).observe(c);
  })();
})();

/* منشور «إكسبو» (٢٨ نوفمبر): أبسط — صورة عرضية واحدة عليها الشارة والعنوان، ثم سطر الوصف الأول، وشريط أرقام واحد، والفريق أسماءً متتالية. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var tries = 0;
  (function wait() {
    var ex = document.querySelector('#c-more .mx-expo');
    if (!ex) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (ex.classList.contains('x-ex')) return;
    ex.classList.add('x-ex');
    var media = ex.querySelector('.mx-ex-media'), body = ex.querySelector('.mx-ex-body');
    var ov = document.createElement('div'); ov.className = 'x-ex-ov';
    ['.mx-chip', 'h3'].forEach(function (s) { var e = body.querySelector(s); if (e) ov.appendChild(e); });
    media.appendChild(ov);
    var p = body.querySelector(':scope > p:not(.mx-note):not(.mx-credit)');
    if (p) { var t = p.textContent.trim(), cut = t.search(/(?<=مربعًا)\.|\.\s/); if (cut > 40) p.textContent = t.slice(0, cut + 1).replace(/\s+\.$/, '.'); }
  })();
})();

/* «ما يميّز الجائزة» (٢٨ نوفمبر): لوحة فيروزية عرضية تعرض المزايا الثلاث معًا (لا تتنقل مثل الأهداف):
   بلاطتان في الأعلى (رؤية عُمان 2040 بشعارها، وموقع جديد كل دورة بخريطة عُمان) وبلاطة عريضة للسابقة العربية بشعار NFT،
   والشعارات والخريطة كبيرة في الخلفية الخضراء. الحركة: البلاطات تنهض تباعًا، والصور تطفو ببطء، ولمعة «هولوغرام» على NFT. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var T = function (el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var tries = 0;
  (function wait() {
    var f = document.querySelector('#c-about .ax-feats');
    if (!f || f.children.length < 3) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (document.querySelector('.x-ft')) return;
    var li = [].slice.call(f.children);
    var art = function (l) { var ic = l.querySelector('.ax-fi'), im = ic && ic.querySelector('img'); return im ? '<img src="' + (im.currentSrc || im.src) + '" alt="">' : (ic ? ic.innerHTML : ''); };
    var nft = li.filter(function (l) { return l.classList.contains('ax-nft'); })[0] || li[2], rest = li.filter(function (l) { return l !== nft; });
    var tile = function (l, cls, txt, i) { return '<div class="ft-t ' + cls + '" style="--i:' + i + '"><span class="ft-art">' + art(l) + '</span><div class="ft-tx"><b>' + esc(T(l.querySelector('b'))) + '</b><small>' + esc(txt || T(l.querySelector('small'))) + '</small></div></div>'; };
    var box = document.createElement('div'); box.className = 'x-ft'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = '<div class="ft-hd"><span>ما يميّز الجائزة</span></div><div class="ft-g">' +
      tile(rest[0], 'a', '', 0) + tile(rest[1], 'b', '', 1) +
      tile(nft, 'c', 'أول جائزة على مستوى الوطن العربي تُصدر دروع الفائزين بتقنية «الرموز غير القابلة للاستبدال» (NFT)', 2).replace('<span class="ft-art">', '<span class="ft-art"><i class="ft-nft">NFT</i>') + '</div>';
    f.after(box); f.classList.add('x-shd');
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) box.classList.add('in'); }, { threshold: .25 }).observe(box);
  })();
})();

/* «هل تنطبق عليك الشروط؟» (٢٨ نوفمبر): الشروط الخمسة قائمة مدمجة أنيقة بدل البطاقات الكبيرة:
   كل شرط سطر واحد (أيقونة، اسم الشرط، التفصيل، وعلامة صح تُرسم تباعًا عند ظهور القائمة). */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var tries = 0;
  (function wait() {
    var l = document.querySelector('#c-who .px-list');
    if (!l || !l.children.length) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (l.classList.contains('x-pl')) return;
    l.classList.add('x-pl');
    [].forEach.call(l.children, function (li, i) { li.style.setProperty('--k', i); });
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) l.classList.add('in'); }, { threshold: .3 }).observe(l);
  })();
})();

/* «بمباركة سامية» و«تاريخ الإطلاق» (٢٨ نوفمبر): انتقلتا إلى ما بعد البنر مباشرة في لوحة موشن جرافيك:
   شعار الدولة الذهبي تدور خلفه أشعة وتُرسم حوله حلقة ذهبية، وتقويم تتقلب أوراقه يومًا يومًا حتى يستقر على ١٥ يناير ٢٠٢٢ بختم ذهبي. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var tries = 0;
  (function wait() {
    var hero = document.querySelector('.c-hero'), bd = document.querySelector('#c-about .ax-badges');
    if (!hero || !bd) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (document.querySelector('.x-bd')) return;
    var em = bd.querySelector('img'), li = bd.querySelectorAll('li');
    var T = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var b1 = T(li[0] && li[0].querySelector('b')) || 'بمباركة سامية', s1 = T(li[0] && li[0].querySelector('small'));
    var b2 = T(li[1] && li[1].querySelector('span:last-child b')) || 'تاريخ الإطلاق', s2 = T(li[1] && li[1].querySelector('span:last-child small')) || '١٥ يناير ٢٠٢٢';
    var x = document.createElement('div'); x.className = 'x-bd'; x.setAttribute('aria-label', b1 + ' ' + s1 + '، ' + b2 + ' ' + s2);
    x.innerHTML =
      '<div class="bd-h bd-a"><span class="bd-em" aria-hidden="true"><i class="bd-rays"></i><svg viewBox="0 0 80 80"><circle pathLength="1" cx="40" cy="40" r="36"/></svg>' + (em ? '<img src="' + (em.currentSrc || em.src) + '" alt="">' : '') + '</span>' +
        '<div class="bd-tx"><b>' + b1 + '</b><small>' + s1 + '</small></div></div>' +
      '<i class="bd-div" aria-hidden="true"></i>' +
      '<div class="bd-h bd-b"><span class="bd-cal" aria-hidden="true"><i class="bd-rg"></i><span class="bd-m">يناير</span><span class="bd-d"><b>١</b></span><span class="bd-y">٢٠٢٢</span><i class="bd-st"></i></span>' +
        '<div class="bd-tx"><b>' + b2 + '</b><small>' + s2 + '</small></div></div>';
    hero.after(x); bd.classList.add('x-shd');
    var day = x.querySelector('.bd-d b'), played = false;
    function flip() {
      var n = 1;
      (function step() {
        day.textContent = AR(n); day.classList.remove('fl'); void day.offsetWidth; day.classList.add('fl');
        if (n++ < 15) setTimeout(step, 40 + n * n * 1.6); else setTimeout(function () { x.classList.add('landed'); }, 250);
      })();
    }
    new IntersectionObserver(function (es) { if (es[0].isIntersecting && !played) { played = true; x.classList.add('in'); setTimeout(flip, 700); } }, { threshold: .4 }).observe(x);
  })();
})();

/* «هل تنطبق عليك الشروط؟» (٢٨ نوفمبر، لاحقًا): العنوان سطر واحد، وحُذف سطر «شروط واضحة…»، وحُذف شرطا العمر والمشاركة
   (يعرضهما الإطار البني تحته). الشروط الثلاثة الباقية تنطلق إليها أسهم ذهبية تُرسم من دائرة ختم «مؤهَّل للمشاركة».
   الإطار البني: بلاطتان (٣٥ عامًا: الحد الأقصى للعمر، بمن فيهم الطلبة والباحثون عن عمل / ١–٣: مشاركة فردية أو فريق لا يزيد على ثلاثة). */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var tries = 0;
  (function wait() {
    var px = document.querySelector('#c-who .px'), list = px && px.querySelector('.px-list'), stamp = px && px.querySelector('.px-stamp');
    if (!list || !stamp || list.children.length < 5) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (px.querySelector('.x-rad')) return;
    var li = [].slice.call(list.children);
    var T = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var age = T(li[1].querySelector('.px-tx > span')), team = T(li[3].querySelector('.px-tx > span'));
    li[1].classList.add('x-gone'); li[3].classList.add('x-gone');
    var rad = document.createElement('div'); rad.className = 'x-rad';
    rad.innerHTML = '<div class="rd-c"></div><svg class="rd-a" aria-hidden="true"></svg>';
    list.before(rad); rad.querySelector('.rd-c').appendChild(stamp); rad.appendChild(list);
    // الإطار البني
    var stub = px.querySelector('.px-stub');
    if (stub && !stub.querySelector('.x-st')) {
      var big = stub.querySelector('.px-big b'), tm = stub.querySelector('.px-team b');
      var g = document.createElement('div'); g.className = 'x-st';
      g.innerHTML = '<div><b>' + (big ? big.textContent : '٣٥') + '</b><span>عامًا · الحد الأقصى للعمر</span><small>' + age.replace(/^لا يتجاوز\s*35\s*عامًا،?\s*/, '') + '</small></div>' +
        '<div><b>' + (tm ? tm.textContent : '١ – ٣') + '</b><span>مشاركة فردية أو فريق</span><small>' + team.replace(/^فردية،?\s*أو\s*/, '') + '</small></div>';
      stub.insertBefore(g, stub.querySelector('.px-open'));
    }
    var svg = rad.querySelector('.rd-a'), NS = 'http://www.w3.org/2000/svg';
    function draw() {
      var R = rad.getBoundingClientRect(), c = stamp.getBoundingClientRect();
      var cx = c.left - R.left + 4, cy = c.top - R.top + c.height / 2;
      svg.setAttribute('viewBox', '0 0 ' + R.width + ' ' + R.height); svg.innerHTML = '<defs><marker id="xRdA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#C6A15A"/></marker></defs>';
      list.querySelectorAll(':scope > li:not(.x-gone)').forEach(function (l, i) {
        var r = l.getBoundingClientRect(), tx = list.getBoundingClientRect().right - R.left + 3, ty = r.top - R.top + r.height / 2;
        var p = document.createElementNS(NS, 'path');
        p.setAttribute('d', 'M' + cx + ' ' + cy + ' C' + (cx - 18) + ' ' + cy + ' ' + (tx + 18) + ' ' + ty + ' ' + tx + ' ' + ty);
        p.setAttribute('pathLength', '1'); p.setAttribute('marker-end', 'url(#xRdA)'); p.style.setProperty('--k', i);
        svg.appendChild(p);
      });
    }
    draw(); setTimeout(draw, 500); if (document.fonts) document.fonts.ready.then(draw); addEventListener('resize', draw);
    new IntersectionObserver(function (es) { if (es[0].isIntersecting) { draw(); rad.classList.add('in'); } }, { threshold: .35 }).observe(rad);
  })();
})();

/* كلمة سموّه: مسار الشعار على حافة القوس حول الصورة (يُحسب من مقاس النافذة) */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var tries = 0;
  (function wait() {
    var w = document.querySelector('.x-bwc .bw-win'), k = w && w.querySelector('.bw-key'), a = w && w.querySelector('.bw-arch');
    if (!k || !a) { if (tries++ < 60) setTimeout(wait, 150); return; }
    function path() {
      var W = w.getBoundingClientRect(), A = a.getBoundingClientRect(), o = -1;
      var l = A.left - W.left - o, r = A.right - W.left + o, t = A.top - W.top - o, b = A.bottom - W.top - 24, rx = (r - l) / 2;
      var d = 'M ' + l + ' ' + b + ' L ' + l + ' ' + (t + rx) + ' A ' + rx + ' ' + rx + ' 0 0 1 ' + r + ' ' + (t + rx) + ' L ' + r + ' ' + b;
      k.style.offsetPath = "path('" + d + "')"; k.style.webkitOffsetPath = "path('" + d + "')";
    }
    path(); setTimeout(path, 600); addEventListener('resize', path);
  })();
})();

/* «ما بعد الدورتين» (٢٨ نوفمبر): ثلاثة مشاهد —
   ١) «مسيرة تصعد»: المحطات الأربع درجاتُ سلّم تصعد من اليمين إلى اليسار (الأحدث ذهبية).
   ٢) «تذكرة إلى أوساكا»: منشور إكسبو كبطاقة صعود: قوس مسار من عُمان إلى أوساكا تطير عليه طائرة، والصورة والعنوان، وكعب التذكرة بالأرقام، والفريق.
   ٣) «مخطط المعرض»: مبادرة إحياء العمارة مخطط قاعة بأربع غرف، يمر فيها مسار زائر متقطع يُرسم ونقطة تمشي عليه. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var T = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var seen = function (el) { new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { el.classList.add('in'); o.disconnect(); } }, { threshold: .25 }).observe(el); };
  var tries = 0;
  (function wait() {
    var mx = document.querySelector('#c-more .mx'), tl = mx && mx.querySelector('.mx-tl'), ex = mx && mx.querySelector('.mx-expo.x-ex'), ih = mx && mx.querySelector('.mx-ihya');
    if (!tl || !ex || !ih) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (mx.querySelector('.x-stairs')) return;
    // ١) السلّم
    var st = document.createElement('ol'); st.className = 'x-stairs'; st.setAttribute('aria-label', tl.getAttribute('aria-label') || 'مسيرة الجائزة');
    st.innerHTML = [].map.call(tl.children, function (li, i) {
      return '<li class="' + (li.classList.contains('hl') ? 'hl' : '') + '" style="--i:' + i + '"><div class="sx"><b>' + esc(T(li.querySelector('b'))) + '</b><span>' + esc(T(li.querySelector('span'))) + '</span>' + (li.querySelector('small') ? '<small>' + esc(T(li.querySelector('small'))) + '</small>' : '') + '</div><i class="step"></i></li>';
    }).join('');
    tl.after(st); tl.classList.add('x-shd'); seen(st);
    // ٢) التذكرة
    var hd = document.createElement('div'); hd.className = 'x-tk-hd'; hd.setAttribute('aria-hidden', 'true');
    hd.innerHTML = '<div class="tk-p"><small>من</small><b>MCT</b><span>عُمان</span></div>' +
      '<svg viewBox="0 0 200 60" preserveAspectRatio="none"><path class="tk-arc" pathLength="1" d="M8 52 Q100 -18 192 52"/><g class="tk-pl"><path d="M-7 -1.5h9l5-6h3l-3 6h5l2-3h2l-1 4 1 4h-2l-2-3h-5l3 6h-3l-5-6h-9z" fill="#E6C177"/>' +
      '<animateMotion dur="3.2s" repeatCount="indefinite" rotate="auto" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path="M8 52 Q100 -18 192 52"/></g></svg>' +
      '<div class="tk-p"><small>إلى</small><b>KIX</b><span>أوساكا</span></div>';
    ex.insertBefore(hd, ex.firstChild); ex.classList.add('x-tk'); seen(ex);
    // ٣) مخطط المعرض
    var ul = ih.querySelector('.mx-ih-grid'), p = ih.querySelector('.mx-ih-side > p');
    if (p) { var t = p.textContent.trim(), c = t.indexOf('الوطنية،'); if (c > 0) p.textContent = t.slice(0, c + 7) + '.'; }
    if (ul) {
      ul.classList.add('x-plan');
      [].forEach.call(ul.children, function (li, i) { var n = document.createElement('i'); n.className = 'rm-n'; n.textContent = '٠١٢٣٤٥٦٧٨٩'[i + 1]; li.appendChild(n); });
      var sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); sv.setAttribute('class', 'pl-walk'); sv.setAttribute('viewBox', '0 0 100 100'); sv.setAttribute('preserveAspectRatio', 'none'); sv.setAttribute('aria-hidden', 'true');
      var d = 'M75 105 L104 105 L104 -4 L-4 -4 L-4 105 L75 105';
      sv.innerHTML = '<path class="pl-path" pathLength="1" d="' + d + '"/><circle class="pl-dot" r="2.2"><animateMotion dur="7s" repeatCount="indefinite" path="' + d + '"/></circle>';
      var rooms = [].slice.call(ul.querySelectorAll(':scope > li')), order = [0, 1, 3, 2], ri = 0;
      setInterval(function () { if (!ul.classList.contains('in')) return; rooms.forEach(function (r, j) { r.classList.toggle('lit', j === order[ri]); }); ri = (ri + 1) % 4; }, 1750);
      ul.appendChild(sv); seen(ul);
      var door = document.createElement('span'); door.className = 'pl-door'; door.textContent = 'المدخل'; ul.appendChild(door);
    }
    ih.classList.add('x-ih'); seen(ih);
  })();
})();

/* خط Aref Ruqaa للتوقيعات (يُحمَّل إن لم يكن في الصفحة) */
(function () {
  if (!matchMedia('(max-width: 760px)').matches || document.querySelector('link[href*="Aref+Ruqaa"]')) return;
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&display=swap'; document.head.appendChild(l);
})();

/* منشور إكسبو (٢٨ نوفمبر، لاحقًا): الفقرة بلا التاريخ والمساحة (مذكوران في الكعب)، وحُذف «تتويج مزدوج».
   الكعب صار بطاقة صعود حقيقية: حقول الأرقام الأربعة، باركود، وختم جواز سفر دائري «مُنفَّذ · أوساكا ٢٠٢٥» يهبط على التذكرة،
   والفريق قائمة ركاب بدوائر الأحرف الأولى. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var tries = 0;
  (function wait() {
    var ex = document.querySelector('#c-more .mx-expo.x-tk'), body = ex && ex.querySelector('.mx-ex-body'), rt = body && body.querySelector('.mx-route');
    if (!rt) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (ex.classList.contains('x-tk2')) return;
    ex.classList.add('x-tk2');
    var p = body.querySelector(':scope > p:not(.mx-note):not(.mx-credit)');
    if (p) p.textContent = 'مسابقة أطلقها سموّه وأشرفت الجائزة على تحكيمها بالتعاون مع وزارة الثقافة والرياضة والشباب، لتصميم جناح عُمان.';
    var note = body.querySelector('.mx-note'); if (note) note.remove();
    // الكعب
    var stub = document.createElement('div'); stub.className = 'x-stub';
    rt.before(stub); stub.appendChild(rt);
    var bc = document.createElement('i'); bc.className = 'x-bc'; bc.setAttribute('aria-hidden', 'true'); stub.appendChild(bc);
    var stamp = document.createElement('span'); stamp.className = 'x-stamp'; stamp.setAttribute('aria-hidden', 'true');
    stamp.innerHTML = '<svg viewBox="0 0 100 100" xmlns:xlink="http://www.w3.org/1999/xlink"><defs><path id="xStC" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0"/></defs><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="30"/><text text-anchor="middle"><textPath href="#xStC" xlink:href="#xStC" startOffset="50%">أوساكا ٢٠٢٥ ✦ جناح سلطنة عُمان</textPath></text></svg><b>مُنفَّذ</b>';
    stub.appendChild(stamp);
    // قائمة الركاب
    var tm = body.querySelector('.mx-team ul');
    if (tm) [].forEach.call(tm.children, function (li) { var n = li.textContent.trim(); li.innerHTML = '<i>' + esc(n.charAt(0)) + '</i><span>' + esc(n) + '</span>'; });
    var th = body.querySelector('.mx-team-h'); if (th) th.textContent = 'فريق التصميم الفائز · ' + (tm ? '٠١٢٣٤٥٦٧٨٩'[tm.children.length] : '') + ' مصممين';
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { ex.classList.add('st-in'); o.disconnect(); } }, { threshold: .45 }).observe(stub);
  })();
})();

/* كلمة سموّه: ذرات ذهبية تتطاير من أسفل الخلفية الفيروزية خلف الصورة */
(function () {
  if (!matchMedia('(max-width: 760px)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tries = 0;
  (function wait() {
    var a = document.querySelector('.x-bwc .bw-arch');
    if (!a) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (a.querySelector('.bw-dust')) return;
    var h = '', K = ['ar', 'br', 'tr', 'bk'];
    for (var i = 0; i < 14; i++) {
      var s = (8 + Math.random() * 9).toFixed(0), l = (4 + Math.random() * 88).toFixed(0), d = (7 + Math.random() * 5).toFixed(1), dl = (-Math.random() * 12).toFixed(1), dx = (Math.random() * 36 - 18).toFixed(0), r = (Math.random() * 120 - 60).toFixed(0);
      h += '<i class="' + K[i % 4] + '" style="--s:' + s + 'px;left:' + l + '%;--d:' + d + 's;--dl:' + dl + 's;--dx:' + dx + 'px;--r:' + r + 'deg"></i>';
    }
    var w = document.createElement('span'); w.className = 'bw-dust'; w.innerHTML = h; a.appendChild(w);
  })();
})();

/* الدورات (٢٨ نوفمبر): بطاقتا «معلم يجسّد خمسين عامًا من النهضة» و«متحف عُمان البحري»: العنوان بخط ذهبي تحته، والوصف،
   ثم التفاصيل الثلاث مسارًا واحدًا: رئيس التحكيم ← موقع التتويج ← المنفِّذ، بدوائر أيقونات يُرسم بينها خط. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var T = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var I = {
    'رئيس التحكيم': '<path d="M14 4l6 6M11 7l6 6M12.5 5.5l-6 6 3 3 6-6M4 20h9M8.5 14.5L4 19"/>',
    'موقع التتويج': '<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>',
    'المنفِّذ': '<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M3 21h18"/>'
  };
  var tries = 0;
  (function wait() {
    var heads = document.querySelectorAll('#c-cycles .cz-head');
    if (!heads.length) { if (tries++ < 80) setTimeout(wait, 150); return; }
    [].forEach.call(heads, function (hd) {
      if (hd.querySelector('.x-ci')) return;
      var info = hd.querySelector('.cz-info'), m = {};
      [].forEach.call(hd.querySelectorAll('.cz-meta > div'), function (d) { m[T(d.querySelector('dt'))] = T(d.querySelector('dd')); });
      var order = ['رئيس التحكيم', 'موقع التتويج', 'المنفِّذ'].filter(function (k) { return m[k]; });
      var x = document.createElement('div'); x.className = 'x-ci';
      x.innerHTML = '<p class="ci-t">' + esc(T(hd.querySelector('.cz-title'))) + '</p><i class="ci-sw"></i><p class="ci-b">' + esc(T(hd.querySelector('.cz-brief'))) + '</p>' +
        '<ol class="ci-f">' + order.map(function (k, i) {
          return '<li style="--i:' + i + '"><span class="ci-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + I[k] + '</svg></span><small>' + esc(k) + '</small><b>' + esc(m[k]) + '</b></li>';
        }).join('') + '</ol>';
      info.classList.add('x-shd'); hd.appendChild(x);
      new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { x.classList.add('in'); o.disconnect(); } }, { threshold: .3 }).observe(x);
    });
  })();
})();

/* «عن الجائزة» (٢٨ نوفمبر): «معادلة الجائزة» — الفقرة كلها ظاهرة دفعة واحدة كمعادلة بصرية بسيطة:
   موقع حقيقي + موضوع معماري جديد + شباب عُماني (الأصالة والمعاصرة) = معلم حقيقي (يُسلَّم المشروع الفائز إلى جهة حكومية لتنفيذه).
   فوقها «مسابقة محلية سنوية · برؤية عالمية»، وتحتها سطر الإطلاق. والعنوان فوقها في سطرين. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var ic = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var tries = 0;
  (function wait() {
    var txt = document.querySelector('#c-about .ax-txt'), p = txt && txt.querySelector(':scope > p'), h3 = txt && txt.querySelector('h3');
    if (!p || !h3) { if (tries++ < 60) setTimeout(wait, 150); return; }
    if (txt.querySelector('.x-eq')) return;
    // العنوان في سطرين
    var fit = function () {
      h3.style.removeProperty('font-size'); var fs = parseFloat(getComputedStyle(h3).fontSize), lh = function () { return parseFloat(getComputedStyle(h3).lineHeight) || fs * 1.4; };
      while (h3.offsetHeight > lh() * 2 + 4 && fs > 15) { fs -= .5; h3.style.setProperty('font-size', fs + 'px', 'important'); }
    };
    fit(); setTimeout(fit, 500); if (document.fonts) document.fonts.ready.then(fit);
    var eq = document.createElement('div'); eq.className = 'x-eq'; eq.setAttribute('aria-hidden', 'true');
    eq.innerHTML =
      '<div class="eq-top"><span>مسابقة محلية سنوية</span><i>·</i><span>برؤية عالمية</span></div>' +
      '<div class="eq-in">' +
        '<div class="eq-t" style="--i:0"><span class="eq-ic">' + ic('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>') + '</span><b>موقع حقيقي</b><small>في محافظة عُمانية</small></div>' +
        '<i class="eq-op" style="--i:0">+</i>' +
        '<div class="eq-t" style="--i:1"><span class="eq-ic">' + ic('<path d="M4 4h16v16H4z"/><path d="M4 9h16M9 9v11M13 13h4M13 16h3"/>') + '</span><b>موضوع معماري</b><small>جديد في كل دورة</small></div>' +
        '<i class="eq-op" style="--i:1">+</i>' +
        '<div class="eq-t" style="--i:2"><span class="eq-ic">' + ic('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.4 2.7-6 6-6s6 2.6 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.3A5 5 0 0 1 21 19"/>') + '</span><b>شباب عُماني</b><small>بتصاميم تجمع الأصالة والمعاصرة</small></div>' +
      '</div>' +
      '<div class="eq-eq"><i></i><b>=</b><i></i></div>' +
      '<div class="eq-out"><span class="eq-ic">' + ic('<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M3 21h18"/>') + '</span><div><b>معلم حقيقي على أرض عُمان</b><small>يُسلَّم المشروع الفائز إلى جهة حكومية لتنفيذه</small></div></div>' +
      '<p class="eq-ft">أطلقها صاحب السمو السيد بلعرب بن هيثم آل سعيد في ١٥ يناير ٢٠٢٢</p>';
    p.after(eq); p.classList.add('x-off');
    new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { eq.classList.add('in'); o.disconnect(); } }, { threshold: .3 }).observe(eq);
  })();
})();

/* صور المشاريع فوق «أهداف الجائزة» (٢٨ نوفمبر): «بطاقات متراصّة» بدل عرض الشرائح —
   الصور الست مكدّسة كصور فوتوغرافية مائلة قليلًا، العلوية بصورتها ووصفها واسم المشروع والدورة؛ كل بضع ثوانٍ تطير العلوية يسارًا
   وتنزلق إلى آخر الرزمة. لمس أو سحب للتنقل يدويًا. تحتها شارتا المشروعين (تُضاء شارة المشروع الحالي) وعدّاد. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var tries = 0;
  (function wait() {
    var fig = document.querySelector('#c-about .ax-fig'), li = fig && fig.querySelectorAll('.ax-data li');
    if (!li || !li.length) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (fig.querySelector('.x-dk')) return;
    var D = [].map.call(li, function (l) { return { t: l.getAttribute('data-t'), s: (l.getAttribute('data-s') || '').split('·')[0].trim(), c: l.getAttribute('data-c'), src: l.getAttribute('data-src') }; });
    var names = []; D.forEach(function (d) { if (names.indexOf(d.t) < 0) names.push(d.t); });
    var dk = document.createElement('div'); dk.className = 'x-dk';
    dk.innerHTML = '<div class="dk-st">' + D.map(function (d, i) {
      return '<figure class="dk-c" data-i="' + i + '"><img src="' + d.src + '" alt="' + esc(d.c) + '"' + (i > 2 ? ' loading="lazy"' : '') + '><figcaption><small>' + esc(d.s) + '</small><b>' + esc(d.t) + '</b><span>' + esc(d.c) + '</span></figcaption></figure>';
    }).join('') + '</div><div class="dk-nav">' + names.map(function (n) { return '<span data-t="' + esc(n) + '">' + esc(n) + '</span>'; }).join('') + '<em class="dk-n"></em></div>';
    var arch = fig.querySelector('.ax-arch'); (arch || fig.firstChild).before(dk); if (arch) arch.classList.add('x-gone');
    var C = [].slice.call(dk.querySelectorAll('.dk-c')), order = C.map(function (_, i) { return i; }), busy = false, tm = null, vis = false;
    function lay() {
      order.forEach(function (ci, p) {
        var c = C[ci]; c.style.zIndex = 20 - p;
        c.style.transform = p > 2 ? 'translateY(16px) scale(.86)' : 'translateY(' + (p * 9) + 'px) scale(' + (1 - p * .055) + ') rotate(' + (p === 0 ? 0 : (p % 2 ? -2.6 : 2.2)) + 'deg)';
        c.style.opacity = p > 2 ? 0 : 1; c.classList.toggle('top', p === 0);
      });
      var cur = D[order[0]];
      dk.querySelectorAll('.dk-nav span').forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-t') === cur.t); });
      dk.querySelector('.dk-n').textContent = AR(String(order[0] + 1).padStart(2, '0')) + ' / ' + AR(String(C.length).padStart(2, '0'));
    }
    function next(dir) {
      if (busy) return; busy = true;
      if (dir < 0) { order.unshift(order.pop()); lay(); busy = false; return arm(); }
      var top = C[order[0]]; top.classList.add('fly');
      setTimeout(function () { top.classList.remove('fly'); order.push(order.shift()); lay(); busy = false; }, 420);
      arm();
    }
    function arm() { clearTimeout(tm); if (vis) tm = setTimeout(function () { next(1); }, 3800); }
    var st = dk.querySelector('.dk-st'), x0 = null;
    st.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    st.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 35) next(dx < 0 ? 1 : -1); }, { passive: true });
    st.addEventListener('click', function () { next(1); });
    lay();
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) arm(); else clearTimeout(tm); }, { threshold: .4 }).observe(dk);
  })();
})();

/* العناوين (٢٨ نوفمبر): «ما يميّز الجائزة» عنوان خارج الصندوق الفيروزي كبقية العناوين، وتنسيق موحّد لكل العناوين الفرعية في الصفحة:
   شارة صغيرة من أشكال شعار الجائزة + العنوان + خط ذهبي يمتد وينتهي بمعيّن، يُرسم عند ظهوره. العنوان الطويل ذو النقطتين
   يُقسم إلى عنوان رئيسي وسطر صغير تحته («رحلة التصميم» / «من الفكرة إلى أرض الواقع»). */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var tries = 0;
  (function wait() {
    var ft = document.querySelector('.x-ft'), hs = document.querySelectorAll('#main .ax-h, #main .cz-h');
    if (!ft || !hs.length) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (!document.querySelector('.x-h-ft')) {
      var h = document.createElement('h4'); h.className = 'ax-h x-h-ft'; h.innerHTML = '<span>ما يميّز الجائزة</span>';
      ft.before(h); ft.classList.add('x-noh');
    }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('x-hv'); io.unobserve(e.target); } }); }, { threshold: .6 });
    document.querySelectorAll('#main .ax-h, #main .cz-h').forEach(function (hd) {
      if (hd.classList.contains('x-hd')) return; hd.classList.add('x-hd');
      var sp = hd.querySelector('span'); if (!sp) return;
      var t = sp.textContent, i = t.indexOf(':');
      if (i > 0) sp.innerHTML = t.slice(0, i).trim() + '<em>' + t.slice(i + 1).trim() + '</em>';
      var mk = document.createElement('i'); mk.className = 'x-hm'; mk.setAttribute('aria-hidden', 'true'); hd.insertBefore(mk, hd.firstChild);
      var ln = document.createElement('i'); ln.className = 'x-hl'; ln.setAttribute('aria-hidden', 'true'); hd.appendChild(ln);
      io.observe(hd);
    });
  })();
})();

}
