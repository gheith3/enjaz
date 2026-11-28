/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — جائزة السلطان قابوس للعمل التطوعي (٢٨ نوفمبر).
   ١) «عن الجائزة»: بطاقة هوية مختصرة بدل الفقرة الطويلة (الشعار بتموّجات، الشعار «تطوعي حياة»، سطر تعريف، أربع بلاطات حقائق، لمن تُمنح، والرؤية).
   ٢) «أهداف الجائزة»: «قلب العطاء» — أربعة أهداف في أرباع حول قلب تنتشر منه تموّجات، ويتنقل الإبراز بينها.
   ٣) «من يتنافس؟ وكيف تُقيَّم المشاريع؟»: فئتان ببطاقتين مدمجتين ومنصة «٣ مراكز»، المجالات الخمسة عشر شارات مدمجة، والمعايير ساق نبتة تنمو وأوراقها تشير إلى كل معيار.
   النصوص من الصفحة نفسها؛ العناصر الأصلية مخفية بصريًا (تبقى لقارئات الشاشة). */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var T = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var ic = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var hide = function (e) { if (e) e.classList.add('x-vh'); };
  var seen = function (el, cb) { new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { el.classList.add('in'); o.disconnect(); if (cb) cb(); } }, { threshold: .25 }).observe(el); };
  var tries = 0;
  (function wait() {
    var ab = document.getElementById('v-about'), how = document.getElementById('v-how');
    if (!ab || !how || !ab.querySelector('.v-goals')) { if (tries++ < 80) setTimeout(wait, 150); return; }
    return; // (٢٨ نوفمبر) استُبدلت ببناء «أثر القطرة» أدناه — النسخة في «نسخة سابقة - بطاقة الهوية وقلب العطاء»

    /* ١) بطاقة الهوية */
    var card = ab.querySelector('.v-about-card'), logo = ab.querySelector('.v-about-logo img');
    var vis = T(ab.querySelector('.v-vision p'));
    var id = document.createElement('div'); id.className = 'x-id';
    id.innerHTML = '<div class="id-hd"><span class="id-lg"><i></i><i></i><i></i>' + (logo ? '<img src="' + (logo.currentSrc || logo.src) + '" alt="">' : '') + '</span>' +
      '<div><b class="id-mt">«تطوعي حياة»</b><p>أولى الجوائز التي تُعنى بالعمل التطوعي وتدعمه في سلطنة عُمان</p></div></div>' +
      '<div class="id-g">' +
        '<div style="--i:0"><span>' + ic('<path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4 7.2 17.9l.9-5.4-3.9-3.8 5.4-.8z"/>') + '</span><small>وافق عليها</small><b>السلطان قابوس بن سعيد</b><em>طيّب الله ثراه · 2010</em></div>' +
        '<div style="--i:1"><span>' + ic('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>') + '</span><small>الدورة الأولى</small><b>5 ديسمبر 2011</b><em>تحت شعار «تطوعي حياة»</em></div>' +
        '<div style="--i:2"><span>' + ic('<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>') + '</span><small>تُمنح</small><b>كل عامين · 5 ديسمبر</b><em>اليوم العالمي للتطوع</em></div>' +
        '<div style="--i:3"><span>' + ic('<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M3 21h18"/>') + '</span><small>الإشراف</small><b>وزارة التنمية الاجتماعية</b><em>الجهة المشرفة</em></div>' +
      '</div>' +
      '<p class="id-for"><i>' + ic('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>') + '</i>تُمنح للمشاريع التطوعية الأكثر إسهامًا وأثرًا في المجتمع</p>' +
      (vis ? '<div class="id-vs"><span>الرؤية</span><b>' + esc(vis) + '</b></div>' : '');
    card.before(id); hide(card); seen(id);

    /* ٢) قلب العطاء */
    var gl = ab.querySelector('.v-goals'), G = [].map.call(gl.children, T);
    var GT = ['ترسيخ الثقافة', 'إبراز المبادرين', 'روح التنافس', 'استقطاب الشباب'];
    var GI = [ic('<path d="M4 19.5V6a2 2 0 0 1 2-2h12v15.5H6a2 2 0 0 0-2 2z"/><path d="M8 8h6"/>'), ic('<path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4 7.2 17.9l.9-5.4-3.9-3.8 5.4-.8z"/>'), ic('<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>'), ic('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.4 2.7-6 6-6s6 2.6 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.3A5 5 0 0 1 21 19"/>')];
    var hg = document.createElement('div'); hg.className = 'x-hg';
    hg.innerHTML = G.map(function (g, i) { return '<div class="hg-q q' + i + '"><span>' + GI[i] + '</span><b>' + (GT[i] || '') + '</b><small>' + esc(g) + '</small></div>'; }).join('') +
      '<i class="hg-core"><u></u><u></u><u></u><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></i>';
    gl.after(hg); hide(gl);
    var qi = 0, Q = hg.querySelectorAll('.hg-q');
    seen(hg, function () { setInterval(function () { Q.forEach(function (q, j) { q.classList.toggle('lit', j === qi); }); qi = (qi + 1) % Q.length; }, 2400); });

    /* ٣) من يتنافس وكيف تُقيَّم */
    var h2 = how.querySelector('.v-h'); if (h2) h2.classList.add('x-fit2');
    var cats = how.querySelector('.v-cats');
    if (cats) {
      var cs = [].map.call(cats.querySelectorAll('.vc'), function (c) { return { c: c.classList.contains('vc-org') ? 'org' : 'ind', ic: (c.querySelector('.vc-ic') || {}).innerHTML || '', b: T(c.querySelector('b')), s: T(c.querySelector('small')), e: T(c.querySelector('em')) }; });
      var ct = document.createElement('div'); ct.className = 'x-ct';
      ct.innerHTML = '<div class="ct-g">' + cs.map(function (c, i) { return '<div class="ct-c ' + c.c + '" style="--i:' + i + '"><span class="ct-ic">' + c.ic + '</span><b>' + esc(c.b) + '</b><small>' + esc(c.s) + '</small><span class="ct-pod" aria-hidden="true"><i></i><i></i><i></i></span><em>' + esc(c.e) + '</em></div>'; }).join('') + '</div>' +
        '<p class="ct-hon"><i>' + ic('<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>') + '</i>' + esc(T(cats.querySelector('.v-honor'))) + '</p>';
      cats.before(ct); hide(cats); seen(ct);
    }
    var fl = null; // (٢٨ نوفمبر) المجالات رجعت لتنسيقها السابق (الدائرة)
    if (fl) { fl.classList.add('x-fl'); var fh = fl.previousElementSibling; if (fh && fh.classList.contains('v-sub')) fh.innerHTML = '<b class="x-n">١٥</b> مجالًا للعطاء'; }
    var cr = null; // (٢٨ نوفمبر) المعايير رجعت لتنسيقها السابق (البراعم)
    if (cr) {
      var C = [].map.call(cr.children, function (li) { return { b: T(li.querySelector('b')), s: T(li.querySelector('small')) }; });
      var st = document.createElement('div'); st.className = 'x-stem';
      st.innerHTML = '<i class="sm-line"></i>' + C.map(function (c, i) { return '<div class="sm-r" style="--i:' + i + '"><i class="sm-leaf"></i><span class="sm-n">' + '٠١٢٣٤٥٦٧٨٩'[i + 1] + '</span><div><b>' + esc(c.b) + '</b><small>' + esc(c.s) + '</small></div></div>'; }).join('') + '<i class="sm-bud"></i>';
      cr.before(st); hide(cr); seen(st);
    }
  })();
})();

/* (٢٨ نوفمبر، لاحقًا) «أثر القطرة»:
   ١) عن الجائزة: الشعار قطرة في أسفل اللوحة تنتشر منها تموّجات نصف دائرية، على كل تموّجة حقيقة؛ ثم الأثر «تُمنح للمشاريع الأكثر إسهامًا» والرؤية.
   ٢) الأهداف: «قطع المجتمع» — كل هدف قطعة أحجية (برتقالي/فيروزي) تتطاير من أربع جهات وتتعشق، ثم يظهر قلب في ملتقاها.
   ٣) من يتنافس: مساران بمنصة تتويج حقيقية (ذهبي/فضي/برونزي) ومسار ثالث للشركات الداعمة بدرع. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var T = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var ic = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var hide = function (e) { if (e) e.classList.add('x-vh'); };
  var seen = function (el) { new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { el.classList.add('in'); o.disconnect(); } }, { threshold: .3 }).observe(el); };
  var tries = 0;
  (function wait() {
    var ab = document.getElementById('v-about'), how = document.getElementById('v-how');
    if (!ab || !how || !ab.querySelector('.v-goals') || !how.querySelector('.v-cats')) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (ab.querySelector('.x-rp')) return;
    /* ١) أثر القطرة */
    var card = ab.querySelector('.v-about-card'), logo = ab.querySelector('.v-about-logo img'), vis = T(ab.querySelector('.v-vision p'));
    var F = [['وافق عليها السلطان قابوس', '2010'], ['أول دورة', '5 ديسمبر 2011'], ['تُمنح كل عامين', 'في اليوم العالمي للتطوع'], ['بإشراف', 'وزارة التنمية الاجتماعية']];
    var rp = document.createElement('div'); rp.className = 'x-rp';
    rp.innerHTML = '<div class="rp-hd"><b>«تطوعي حياة»</b><p>أولى الجوائز التي تُعنى بالعمل التطوعي وتدعمه في سلطنة عُمان</p></div>' +
      '<div class="rp-st">' + [1, 2, 3, 4].map(function (r) { return '<i class="rp-r r' + r + '"></i>'; }).join('') + '<i class="rp-pulse"></i>' +
        '<span class="rp-drop">' + (logo ? '<img src="' + (logo.currentSrc || logo.src) + '" alt="">' : '') + '</span>' +
        F.map(function (f, i) { return '<span class="rp-f f' + (i + 1) + '"><small>' + esc(f[0]) + '</small><b>' + esc(f[1]) + '</b></span>'; }).join('') + '</div>' +
      '<p class="rp-out"><i>' + ic('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>') + '</i><span>الأثر: تُمنح للمشاريع التطوعية الأكثر إسهامًا وأثرًا في المجتمع</span></p>' +
      (vis ? '<p class="rp-vs"><span>الرؤية</span>' + esc(vis) + '</p>' : '');
    card.before(rp); hide(card); var oid = ab.querySelector('.x-id'); if (oid) oid.remove(); seen(rp);
    /* ٢) قطع المجتمع */
    var gl = ab.querySelector('.v-goals');
    var G = [['ترسيخ الثقافة', 'ترسيخ ثقافة العمل التطوعي ونشرها في ثقافة المجتمع العُماني', '<path d="M4 19.5V6a2 2 0 0 1 2-2h12v15.5H6a2 2 0 0 0-2 2z"/><path d="M8 8h6"/>'],
             ['إبراز المبادرين', 'إبراز الجمعيات والمؤسسات الأهلية والأفراد أصحاب المشاريع التطوعية', '<path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4 7.2 17.9l.9-5.4-3.9-3.8 5.4-.8z"/>'],
             ['روح التنافس', 'إثارة روح التنافس البنّاء لخدمة المجتمع', '<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>'],
             ['استقطاب الشباب', 'استقطاب الأجيال الشابة إلى العمل التطوعي والعطاء', '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.4 2.7-6 6-6s6 2.6 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.3A5 5 0 0 1 21 19"/>']];
    var pz = document.createElement('div'); pz.className = 'x-pz';
    pz.innerHTML = G.map(function (g, i) { return '<div class="pz-p p' + i + '"><span>' + ic(g[2]) + '</span><b>' + g[0] + '</b><small>' + g[1] + '</small></div>'; }).join('') +
      '<i class="pz-h"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></i>';
    gl.after(pz); hide(gl); var ohg = ab.querySelector('.x-hg'); if (ohg) ohg.remove(); seen(pz);
    /* ٣) مساران ومنصتان */
    var cats = how.querySelector('.v-cats');
    var cs = [].map.call(cats.querySelectorAll('.vc'), function (c) { return { c: c.classList.contains('vc-org') ? 'org' : 'ind', ic: (c.querySelector('.vc-ic') || {}).innerHTML || '', b: T(c.querySelector('b')), s: T(c.querySelector('small')) }; });
    var pod = '<span class="ln-pod" aria-hidden="true"><i class="s2"><u>٢</u></i><i class="s1"><u>١</u></i><i class="s3"><u>٣</u></i></span>';
    var ln = document.createElement('div'); ln.className = 'x-ln';
    ln.innerHTML = '<div class="ln-g">' + cs.map(function (c, i) { return '<div class="ln-c ' + c.c + '" style="--i:' + i + '"><div class="ln-hd"><span>' + c.ic + '</span><b>' + esc(c.b) + '</b></div><small>' + esc(c.s) + '</small>' + pod + '<em>ثلاثة مراكز</em></div>'; }).join('') + '</div>' +
      '<div class="ln-co"><span>' + ic('<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>') + '</span><div><b>الشركات الداعمة للعمل التطوعي</b><small>تكريم معنوي بدرع وشهادة تقدير</small></div></div>';
    cats.before(ln); hide(cats); var oct = how.querySelector('.x-ct'); if (oct) oct.remove(); seen(ln);
  })();
})();

/* الفائزون (٢٨ نوفمبر): لكل دورة عنوان عريض، ثم «الأفراد» ثلاث بطاقات (الصورة، المركز، الاسم، المشروع)، ثم «الجمعيات والمؤسسات الأهلية» ثلاث بطاقات،
   ثم الدورة التي تليها — الدورات الست كلها (الأحدث أولًا). الناقص «قيد الإضافة» يُستكمل لاحقًا، والمحجوب «حُجب».
   لمس البطاقة يفتح صفحة الفائز (الصورة، المركز، الفئة، المشروع، المكان، نظير ماذا، الحقائق، الصور، المصدر) وفيها زر «مشاركة» ورابط مباشر (#w-رقم).
   البيانات من window.INJAZ_VOL_WINNERS في الصفحة نفسها. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s == null ? '' : String(s); return d.innerHTML; };
  var AR = function (s) { return String(s).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var tries = 0;
  (function wait() {
    var sec = document.getElementById('v-win'), D = window.INJAZ_VOL_WINNERS;
    if (!sec || !D || !sec.querySelector('.v-eds')) { if (tries++ < 80) setTimeout(wait, 150); return; }
    if (sec.querySelector('.x-wn')) return;
    var W = D.winners, L = D.labels || {};
    // الدورات من الصفحة (الحالة لكل مركز)، ثم الدورات الناقصة
    var ED = [].map.call(sec.querySelectorAll('.v-eds > .ve'), function (ve) {
      var o = { y: ve.querySelector('.ve-year').textContent.trim(), n: ve.querySelector('.ve-h b').textContent.trim(), c: (ve.querySelector('.ve-h small') || {}).textContent || '', note: (ve.querySelector('.ve-note') || {}).textContent || '', cover: ve.querySelector('.ve-cover img'), slots: {} };
      ['ind', 'org'].forEach(function (cat) {
        var box = ve.querySelector('.vp-' + cat); o.slots[cat] = {};
        [1, 2, 3].forEach(function (r) {
          var li = box && box.querySelector('.vp-s.r' + r), b = li && li.querySelector('button[data-vw]');
          o.slots[cat][r] = b ? { w: +b.getAttribute('data-vw') } : (li && /حُجب/.test(li.textContent) ? { off: 1 } : { tbd: 1 });
        });
      });
      return o;
    });
    var all = [['السادسة', '2019'], ['الخامسة', '2017'], ['الرابعة', '2015'], ['الثالثة', '2013'], ['الثانية', '2012'], ['الأولى', '2011']];
    var EDS = all.map(function (a) {
      var f = ED.filter(function (e) { return e.n.indexOf(a[0]) >= 0; })[0];
      return f || { y: a[1], n: 'الدورة ' + a[0], c: '', note: '', slots: { ind: { 1: { tbd: 1 }, 2: { tbd: 1 }, 3: { tbd: 1 } }, org: { 1: { tbd: 1 }, 2: { tbd: 1 }, 3: { tbd: 1 } } }, empty: 1 };
    });
    var RK = ['', 'الأول', 'الثاني', 'الثالث'];
    var ini = function (n) { var w = String(n || '').replace(/^(د\.|م\.)\s*/, '').trim(); return w.charAt(0); };
    function card(s, r) {
      if (s.w != null) {
        var w = W[s.w], p = w.pic;
        return '<button type="button" class="wn-c r' + r + '" data-w="' + s.w + '"><span class="wn-ph">' + (p && p.src ? '<img src="' + p.src + '" alt="" loading="lazy" style="object-position:' + (p.pos || '50% 30%') + '">' : '<i>' + esc(ini(w.name)) + '</i>') + '<u>' + AR(r) + '</u></span>' +
          '<b>' + esc(w.name) + '</b><small>«' + esc(w.project) + '»</small><em>المركز ' + RK[r] + '</em></button>';
      }
      return '<div class="wn-c r' + r + ' ' + (s.off ? 'off' : 'tbd') + '"><span class="wn-ph"><i>' + (s.off ? '—' : '؟') + '</i><u>' + AR(r) + '</u></span><b>' + (s.off ? 'حُجب' : 'قيد الإضافة') + '</b><small>' + (s.off ? 'لم يُمنح هذا المركز' : 'تُستكمل البيانات قريبًا') + '</small><em>المركز ' + RK[r] + '</em></div>';
    }
    var x = document.createElement('div'); x.className = 'x-wn';
    x.innerHTML = EDS.map(function (e) {
      return '<section class="wn-ed' + (e.empty ? ' empty' : '') + '"><header class="wn-h" data-y="' + e.y + '"><span class="wn-y">' + AR(e.y) + '</span><div><small>الدورة</small><h3>' + esc(e.n.replace(/^الدورة\s+/, '')) + '</h3></div>' + (e.c ? '<em>' + esc(e.c) + '</em>' : '') + '</header>' +
        ['ind', 'org'].map(function (cat) { return '<h4 class="wn-cat ' + cat + '"><i></i><span>' + (cat === 'ind' ? 'الأفراد' : 'الجمعيات والمؤسسات الأهلية') + '</span><em>٣ مراكز</em></h4><div class="wn-row">' + [1, 2, 3].map(function (r) { return card(e.slots[cat][r], r); }).join('') + '</div>'; }).join('') +
        (e.note ? '<p class="wn-note">' + esc(e.note.trim()) + '</p>' : '') + '</section>';
    }).join('');
    var eds = sec.querySelector('.v-eds'), lw = sec.querySelector('.lw');
    eds.before(x); eds.classList.add('x-vh'); if (lw) lw.classList.add('x-vh');
    var hp = sec.querySelector('.v-win-head p'); if (hp) hp.textContent = 'في كل دورة ثلاثة مراكز للأفراد وثلاثة للجمعيات. اضغط على أي فائز لصفحته.';

    // صفحة الفائز
    var pg = document.createElement('div'); pg.className = 'x-wp'; pg.setAttribute('role', 'dialog'); pg.setAttribute('aria-modal', 'true'); document.body.appendChild(pg);
    var open = false, y0 = 0;
    function show(i, push) {
      var w = W[i]; if (!w) return;
      var hero = w.photo || (w.pic && w.pic.src) || '';
      var facts = (w.facts || []).map(function (f) { return Array.isArray(f) ? '<li><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></li>' : '<li><span>' + esc(f) + '</span></li>'; }).join('');
      var gal = (w.gallery || []).map(function (g) { var s = Array.isArray(g) ? g : [g.src || g, g.cap || '']; return '<figure><img src="' + s[0] + '" alt="" loading="lazy"><figcaption>' + esc(s[1]) + '</figcaption></figure>'; }).join('');
      var src = w.src ? (Array.isArray(w.src) ? '<a href="' + w.src[1] + '" target="_blank" rel="noopener">' + esc(w.src[0]) + '</a>' : esc(w.src)) : '';
      pg.innerHTML = '<div class="wp-bar"><button type="button" class="wp-back" aria-label="رجوع">→</button><span>' + esc(w.edition) + '</span><button type="button" class="wp-share" aria-label="مشاركة" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg></button><div class="wp-menu" hidden></div></div>' +
        '<div class="wp-hero ' + (hero ? '' : 'nop') + '">' + (hero ? '<img src="' + hero + '" alt="">' : '<i>' + esc(ini(w.name)) + '</i>') + '<span class="wp-rk r' + w.rank + '">' + AR(w.rank) + '</span></div>' +
        '<div class="wp-in"><small class="wp-k">' + esc((L.ranks || [])[w.rank] || '') + ' · فئة ' + esc(w.catName) + '</small><h3>' + esc(w.name) + '</h3>' +
        '<p class="wp-pj"><span>المشروع</span>«' + esc(w.project) + '»' + (w.place ? '<em>' + esc(w.place) + '</em>' : '') + '</p>' +
        '<h4>' + esc(L.why || 'نظير ماذا؟') + '</h4><p class="wp-why">' + esc(w.why || L.no_why || '') + '</p>' +
        (facts ? '<ul class="wp-f">' + facts + '</ul>' : '') + (gal ? '<div class="wp-g">' + gal + '</div>' : '') +
        (src ? '<p class="wp-src">' + esc(L.source || 'المصدر:') + ' ' + src + '</p>' : '') + (w.credit ? '<p class="wp-src">الصورة: ' + esc(w.credit) + '</p>' : '') +
        '</div>';
      pg.querySelector('.wp-back').onclick = function () { close(false); };
      var sb = pg.querySelector('.wp-share'), mn = pg.querySelector('.wp-menu');
      sb.onclick = function (e) { e.stopPropagation(); if (mn.hidden) { buildMenu(i, mn); mn.hidden = false; sb.setAttribute('aria-expanded', 'true'); } else { mn.hidden = true; sb.setAttribute('aria-expanded', 'false'); } };
      pg.onclick = function (e) { if (!e.target.closest('.wp-menu, .wp-share')) { mn.hidden = true; sb.setAttribute('aria-expanded', 'false'); } };
      if (!open) { y0 = scrollY; document.documentElement.style.overflow = 'hidden'; }
      pg.classList.add('on'); pg.scrollTop = 0; open = true;
      if (push !== false) history.pushState({ xw: i }, '', '#w-' + i);
    }
    function close(fromPop) {
      if (!open) return; open = false; pg.classList.remove('on'); document.documentElement.style.overflow = '';
      if (Math.abs(scrollY - y0) > 2) { var h = document.documentElement, sb = h.style.scrollBehavior; h.style.scrollBehavior = 'auto'; scrollTo(0, y0); h.style.scrollBehavior = sb; }
      if (!fromPop) { pg.__pop = true; history.back(); }
    }
    function buildMenu(i, mn) {
      var w = W[i], url = location.href.split('#')[0] + '#w-' + i, t = w.name + ' — ' + ((L.ranks || [])[w.rank] || '') + '، جائزة السلطان قابوس للعمل التطوعي';
      var u = encodeURIComponent(url), tt = encodeURIComponent(t);
      var S = [['واتساب', 'https://wa.me/?text=' + tt + '%20' + u, '#25D366', '<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 1a5 5 0 0 1-2.9-2.9l1-1-1-2z"/>'],
               ['إكس', 'https://twitter.com/intent/tweet?text=' + tt + '&url=' + u, '#111', '<path d="M4 4l16 16M20 4L4 20"/>'],
               ['فيسبوك', 'https://www.facebook.com/sharer/sharer.php?u=' + u, '#1877F2', '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>'],
               ['تيليجرام', 'https://t.me/share/url?url=' + u + '&text=' + tt, '#229ED9', '<path d="M21 4L3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l8-6"/>'],
               ['البريد', 'mailto:?subject=' + tt + '&body=' + u, '#C25E2A', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>']];
      mn.innerHTML = S.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener" style="--c:' + s[2] + '"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + s[3] + '</svg></span>' + s[0] + '</a>'; }).join('') +
        '<button type="button" class="wp-copy" style="--c:#0C7F89"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg></span>نسخ الرابط</button>';
      mn.querySelector('.wp-copy').onclick = function () { var b = this; (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { b.lastChild.textContent = 'تم النسخ ✓'; }, function () { prompt('انسخ الرابط:', url); }); };
    }
    function share(i) {
      var w = W[i], url = location.href.split('#')[0] + '#w-' + i, t = w.name + ' — ' + ((L.ranks || [])[w.rank] || '') + '، جائزة السلطان قابوس للعمل التطوعي';
      if (navigator.share) navigator.share({ title: t, text: t, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { var b = pg.querySelector('.wp-share'); if (b) { b.textContent = 'تم نسخ الرابط ✓'; } });
    }
    addEventListener('popstate', function (e) { if (!open && !pg.__pop) return; e.stopImmediatePropagation(); pg.__pop = false; close(true); }, true);
    x.addEventListener('click', function (e) { var b = e.target.closest('.wn-c[data-w]'); if (b) show(+b.getAttribute('data-w')); });
    var m = location.hash.match(/^#w-(\d+)$/); if (m) setTimeout(function () { show(+m[1], false); }, 400);
  })();
})();

/* ===== خيارات «عن الجائزة / الأهداف / من يتنافس» للمعاينة (‎?x-vopt=1..3) — ٢٨ نوفمبر =====
   ١ «شجرة العطاء»، ٢ «لوحة المتطوعين»، ٣ «نبض الحياة». بلا الخيار يبقى «أثر القطرة». */
(function () {
  var opt = +(0 || 0);
  if (!opt || !matchMedia('(max-width: 760px)').matches) return;
  var ic = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
  var I = {
    book: '<path d="M4 19.5V6a2 2 0 0 1 2-2h12v15.5H6a2 2 0 0 0-2 2z"/><path d="M8 8h6"/>', star: '<path d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4 7.2 17.9l.9-5.4-3.9-3.8 5.4-.8z"/>',
    cup: '<path d="M8 21h8M12 17v4M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/>', ppl: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.4 2.7-6 6-6s6 2.6 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.3A5 5 0 0 1 21 19"/>',
    one: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>', org: '<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6M3 21h18"/>', shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>'
  };
  var F = [['وافق عليها السلطان قابوس', '2010'], ['أول دورة', '5 ديسمبر 2011'], ['تُمنح كل عامين', 'في اليوم العالمي للتطوع'], ['بإشراف', 'وزارة التنمية الاجتماعية']];
  var G = [['ترسيخ الثقافة', 'ترسيخ ثقافة العمل التطوعي ونشرها في ثقافة المجتمع العُماني', 'book'], ['إبراز المبادرين', 'إبراز الجمعيات والمؤسسات الأهلية والأفراد أصحاب المشاريع التطوعية', 'star'],
           ['روح التنافس', 'إثارة روح التنافس البنّاء لخدمة المجتمع', 'cup'], ['استقطاب الشباب', 'استقطاب الأجيال الشابة إلى العمل التطوعي والعطاء', 'ppl']];
  var C = [['ind', 'الأفراد', 'عُماني عضو نشط في العمل التطوعي، يقدّم مشروعًا نفّذه بنفسه', 'one'], ['org', 'الجمعيات والمؤسسات الأهلية', 'جمعية أو مؤسسة أهلية مُشهرة في سلطنة عُمان', 'org']];
  var OUT = 'تُمنح للمشاريع التطوعية الأكثر إسهامًا وأثرًا في المجتمع', VIS = 'عمل تطوعي فعّال لرفاه اجتماعي وتنمية مستدامة', HON = 'وتُكرَّم الشركات الداعمة للعمل التطوعي تكريمًا معنويًا بدرع وشهادة تقدير';
  var seen = function (el) { new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { el.classList.add('in'); o.disconnect(); } }, { threshold: .25 }).observe(el); };
  var tries = 0;
  (function wait() {
    var ab = document.getElementById('v-about'), how = document.getElementById('v-how'), rp = ab && ab.querySelector('.x-rp'), pz = ab && ab.querySelector('.x-pz'), ln = how && how.querySelector('.x-ln');
    if (!rp || !pz || !ln) { if (tries++ < 80) setTimeout(wait, 150); return; }
    var logo = ab.querySelector('.v-about-logo img'), L = logo ? (logo.currentSrc || logo.src) : '';
    var A = document.createElement('div'), B = document.createElement('div'), K = document.createElement('div');
    if (opt === 1) {
      A.className = 'xo-tree';
      A.innerHTML = '<div class="tr-crown"><i class="tr-lv"></i><span><img src="' + L + '" alt=""></span><b>«تطوعي حياة»</b><small>أولى الجوائز التي تُعنى بالعمل التطوعي في سلطنة عُمان</small></div>' +
        '<div class="tr-body"><i class="tr-trunk"></i>' + F.map(function (f, i) { return '<div class="tr-leaf ' + (i % 2 ? 'l' : 'r') + '" style="--i:' + i + '"><i class="tr-br"></i><div><small>' + f[0] + '</small><b>' + f[1] + '</b></div></div>'; }).join('') + '</div>' +
        '<div class="tr-soil"><b>الأثر</b>' + OUT + '<small>الرؤية: ' + VIS + '</small></div>';
      B.className = 'xo-fruit';
      B.innerHTML = '<i class="fr-br"></i>' + G.map(function (g, i) { return '<div class="fr" style="--i:' + i + '"><i class="fr-st"></i><span>' + ic(I[g[2]]) + '</span><b>' + g[0] + '</b><small>' + g[1] + '</small></div>'; }).join('');
      K.className = 'xo-twig';
      K.innerHTML = '<div class="tw-g">' + C.map(function (c, i) { return '<div class="tw ' + c[0] + '" style="--i:' + i + '"><div class="tw-hd"><span>' + ic(I[c[3]]) + '</span><b>' + c[1] + '</b></div><small>' + c[2] + '</small><i class="tw-br"></i><div class="tw-fr"><u class="m2">٢</u><u class="m1">١</u><u class="m3">٣</u></div><em>ثلاثة مراكز</em></div>'; }).join('') + '</div><p class="tw-root">' + ic(I.shield) + HON + '</p>';
    } else if (opt === 2) {
      A.className = 'xo-card';
      A.innerHTML = '<div class="pc"><i class="pc-pin"></i><div class="pc-l"><span class="pc-st"><img src="' + L + '" alt=""></span><span class="pc-pm"><b>5 ديسمبر</b><small>اليوم العالمي للتطوع</small></span></div>' +
        '<div class="pc-r"><b class="pc-t">«تطوعي حياة»</b><p>أولى الجوائز التي تُعنى بالعمل التطوعي وتدعمه في سلطنة عُمان</p>' + F.map(function (f) { return '<p class="pc-ln"><small>' + f[0] + '</small> ' + f[1] + '</p>'; }).join('') + '</div></div>' +
        '<div class="pc-tape"><b>' + OUT + '</b><small>الرؤية: ' + VIS + '</small></div>';
      B.className = 'xo-notes';
      B.innerHTML = G.map(function (g, i) { return '<div class="nt n' + i + '" style="--i:' + i + '"><i class="nt-tp"></i><span>' + ic(I[g[2]]) + '</span><b>' + g[0] + '</b><small>' + g[1] + '</small></div>'; }).join('');
      K.className = 'xo-badge';
      K.innerHTML = '<div class="bg-g">' + C.map(function (c, i) { return '<div class="bg ' + c[0] + '" style="--i:' + i + '"><i class="bg-strap"></i><i class="bg-clip"></i><div class="bg-card"><div class="bg-top">' + (c[0] === 'ind' ? 'متطوع' : 'جمعية أهلية') + '</div><span class="bg-av">' + ic(I[c[3]]) + '</span><b>' + c[1] + '</b><small>' + c[2] + '</small><div class="bg-ft"><u class="m1">١</u><u class="m2">٢</u><u class="m3">٣</u><em>ثلاثة مراكز</em></div></div></div>'; }).join('') + '</div>' +
        '<div class="bg-cert">' + ic(I.shield) + '<span>' + HON + '</span></div>';
    } else {
      A.className = 'xo-ecg';
      A.innerHTML = '<div class="ec-hd"><span class="ec-heart">' + ic('<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>') + '</span><div><b>«تطوعي حياة»</b><small>أولى الجوائز التي تُعنى بالعمل التطوعي في سلطنة عُمان</small></div><span class="ec-live">● نبض</span></div>' +
        '<div class="ec-mon"><svg viewBox="0 0 400 120" preserveAspectRatio="none"><path class="ec-l" pathLength="1" d="M0 80 H40 L52 80 L60 40 L68 104 L76 80 H140 L152 80 L160 28 L168 104 L176 80 H240 L252 80 L260 36 L268 104 L276 80 H340 L352 80 L360 22 L368 104 L376 80 H400"/></svg>' +
          F.map(function (f, i) { return '<span class="ec-f" style="--i:' + i + '"><small>' + f[0] + '</small><b>' + f[1] + '</b></span>'; }).join('') + '</div>' +
        '<p class="ec-out"><b>الأثر</b> ' + OUT + '</p><p class="ec-vs">الرؤية: ' + VIS + '</p>';
      B.className = 'xo-vit';
      var cl = ['#F2994A', '#2EC4B6', '#E76F8A', '#9BD06B'];
      B.innerHTML = G.map(function (g, i) { return '<div class="vt" style="--i:' + i + ';--c:' + cl[i] + '"><svg viewBox="0 0 120 30" preserveAspectRatio="none"><path pathLength="1" d="M0 20 H30 L36 20 L42 4 L48 28 L54 20 H120"/></svg><span>' + ic(I[g[2]]) + '</span><b>' + g[0] + '</b><small>' + g[1] + '</small></div>'; }).join('');
      K.className = 'xo-mon';
      K.innerHTML = '<div class="mn-g">' + C.map(function (c, i) { return '<div class="mn ' + c[0] + '" style="--i:' + i + '"><div class="mn-hd"><span>' + ic(I[c[3]]) + '</span><b>' + c[1] + '</b></div><small>' + c[2] + '</small><div class="mn-sc"><svg viewBox="0 0 120 50" preserveAspectRatio="none"><path pathLength="1" d="M0 38 H14 L20 38 L26 12 L32 46 L38 38 H48 L54 38 L60 4 L66 46 L72 38 H82 L88 38 L94 20 L100 46 L106 38 H120"/></svg><u class="m2">٢</u><u class="m1">١</u><u class="m3">٣</u></div><em>ثلاثة مراكز</em></div>'; }).join('') + '</div>' +
        '<p class="mn-hon">' + ic(I.shield) + HON + '</p>';
    }
    rp.replaceWith(A); pz.replaceWith(B); ln.replaceWith(K); [A, B, K].forEach(seen);
  })();
})();

}
