/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* جهاز الاستثمار العُماني — تصميم ٣ (للكمبيوتر فقط): إطار صفحات المؤسسات نفسه (الرأس، عن الجهاز، نافذة الكلمة، بطاقات الإنجازات)،
   وما بينها إنفوجرافيك مرسوم من أرقام الصفحة نفسها (لوحة التحكم). بدونه تبقى الصفحة الأصلية كاملة. */
(function () {
  if (!matchMedia('(min-width: 1100px)').matches) return;
  var op = document.querySelector('.op-page [data-org-profile]'); if (!op || op.querySelector('.o3')) return;
  var $ = function (s, r) { return (r || op).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || op).querySelectorAll(s)); };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };
  var txt = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
  var num = function (s) { var m = String(s).replace(/[٠-٩]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(c); }).replace('٫', '.').match(/\d+(\.\d+)?/); return m ? +m[0] : 0; };
  var ar = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var rep = function (n, f) { var h = ''; for (var i = 0; i < n; i++) h += f(i); return h; };
  var ic = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var I = {
    vault: '<rect x="3.500" y="4" width="17" height="15" rx="2"/><circle cx="12" cy="11.500" r="3.500"/><path d="M12 8v1.500M12 13.500V15M8.500 11.500H10M14 11.500h1.500M6.500 19v2M17.500 19v2"/>',
    coins: '<ellipse cx="12" cy="6" rx="7" ry="2.800"/><path d="M5 6v6c0 1.500 3.100 2.800 7 2.800s7-1.300 7-2.800V6M5 12v6c0 1.500 3.100 2.800 7 2.800s7-1.300 7-2.800v-6"/>',
    office: '<path d="M4 20.500V8l8-4 8 4v12.500M3 20.500h18M9 20.500V16h6v4.500M8 11.500h1.500M14.500 11.500H16"/>',
    person: '<circle cx="12" cy="7.500" r="3.500"/><path d="M5.500 20.500a6.500 6.500 0 0 1 13 0"/>',
    scroll: '<path d="M7 3.500h10.500v14a3 3 0 0 1-3 3H6a3 3 0 0 0 3-3v-12a2 2 0 0 0-4 0v2h4M12 8h3M12 11.500h3"/>',
    rocket: '<path d="M12 15.500c5-3 6.500-7 6.500-12-5 0-9 1.500-12 6.500zM6.500 10H3.800l2.400-3.300h3M14 15.500v2.700l3.300-2.400v-3M6 15c-1.500 1-2 5-2 5s4-.5 5-2"/><circle cx="14.200" cy="7.800" r="1.400"/>',
    chart: '<path d="M4 20h16M6 16l4-5 4 3 5.500-8M15.500 6h4v4"/>',
    flag: '<path d="M6 21V4M6 4.500c4-2 7 2 12 0v8c-5 2-8-2-12 0"/>',
    globe: '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c2.600 2.500 3.800 5.300 3.800 8.500s-1.200 6-3.800 8.500c-2.600-2.500-3.800-5.300-3.800-8.500s1.200-6 3.800-8.500z"/>',
    seed: '<path d="M12 21v-9M12 12C12 7 8.500 5 4 5c0 5 3 7.500 8 7M12 14.500c0-4 3-6.500 8-6.500 0 4.500-3 7-8 6.500"/>',
    magnet: '<path d="M5 4h4v8a3 3 0 0 0 6 0V4h4v8a7 7 0 0 1-14 0zM5 8h4M15 8h4"/>',
    bolt: '<path d="M13 3 5.500 13.500H12L11 21l7.500-10.500H12z"/>',
    wheat: '<path d="M12 21V9M12 9c-2-1.500-2-4 0-6 2 2 2 4.500 0 6zM12 14c-3 0-4.800-1.700-5-4.500 3 0 4.800 1.700 5 4.500zM12 14c3 0 4.800-1.700 5-4.500-3 0-4.800 1.700-5 4.500zM12 19c-3 0-4.800-1.700-5-4.500 3 0 4.800 1.700 5 4.500zM12 19c3 0 4.800-1.700 5-4.500-3 0-4.800 1.700-5 4.500z"/>',
    ship: '<path d="M3 14.500h18l-2.500 5h-13zM6 14.500V10h5v4.500M11 14.500V7h5v7.500M6.500 10V7H11M16 10.500h2.500v4"/>',
    tower: '<path d="M12 10.500 8 21M12 10.500 16 21M9.500 17h5M12 10.500v-2M8.500 10.500a4.500 4.500 0 0 1 0-6M15.500 10.500a4.500 4.500 0 0 0 0-6M5.800 12.500a8 8 0 0 1 0-10M18.200 12.500a8 8 0 0 0 0-10"/><circle cx="12" cy="7.500" r="1"/>',
    chip: '<rect x="6.500" y="6.500" width="11" height="11" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9.500 6.500V3.500M14.500 6.500V3.500M9.500 20.500v-3M14.500 20.500v-3M6.500 9.500h-3M6.500 14.500h-3M20.500 9.500h-3M20.500 14.500h-3"/>',
    palm: '<path d="M12.500 21c.8-4 .6-8-.5-11M12 10c-1-3-4-4.500-7.500-3 2 .3 3.300 1 4 2-2 .3-3.500 1.700-3.700 4 2-2 4.500-3 7.200-3zM12 10c1-3 4-4.500 7.500-3-2 .3-3.300 1-4 2 2 .3 3.500 1.700 3.700 4-2-2-4.500-3-7.200-3zM7 21h11"/>',
    pick: '<path d="M4 9.500C8 4.500 14 3 20 5c-4 .3-7 1.500-9.500 3.500M10 8l9 10.500-2 1.700L8.300 9.500zM3 20.500l3-5 3.500 5z"/>',
    plant: '<path d="M3.500 20.500V11l5 3.500V11l5 3.500V4.500h3.500l1 16zM3 20.500h18M7.500 17.500h1.500M12 17.500h1.500"/>',
    up: '<path d="M12 20V5M6 11l6-6 6 6"/>', down: '<path d="M12 4v15M6 13l6 6 6-6"/>',
    pin: '<path d="M12 21c4.500-5 6.500-8 6.500-11a6.500 6.500 0 0 0-13 0c0 3 2 6 6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
    cal: '<rect x="4" y="5.500" width="16" height="15" rx="2"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>',
    shield: '<path d="M12 3.500 19 6v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6zM9 12l2.200 2.200L15.500 10"/>',
    balance: '<path d="M12 4v16M8 20h8M5 7h14M5 7l-2.500 6h5zM19 7l-2.500 6h5z"/>'
  };

  /* البيانات */
  var name = txt($('.op-head h1'));
  var stats = $$('.op-ribbon li').map(function (l) { return { b: txt($('b', l)), s: txt($('span', l)) }; });
  var ranks = stats.filter(function (s) { return /عالمي/.test(s.b); }), st = function (re) { return stats.filter(function (s) { return re.test(s.b + ' ' + s.s) && !/عالمي/.test(s.b); })[0]; };
  var path = $$('.op-path li').map(function (l) { return { y: txt($('.op-y', l)), b: txt($('.op-step b', l)), d: txt($('.op-decree', l)), p: txt($('.op-step > p', l)), at: txt($('.op-step > small', l)) }; });
  var dir = $$('.op-direction article').map(function (a) { return { k: txt($('span', a)), h: txt($('h3', a)), p: txt($('p', a)) }; }), goals = $$('.op-goals li').map(txt);
  var group = function (re) { var g = $$('.op-unit-g').filter(function (x) { return re.test(txt($('h3', x))); })[0]; return g ? $$('li', g).map(function (l) { return { b: txt($('b', l)), y: txt($('small', l)), s: txt($('span', l)) }; }) : []; };
  var pots = group(/محافظ/), dist = group(/توزيع/), bud = group(/موازنة/);
  var about = $('#op-about'), word = $('#op-word'), ach = $('#op-ach'), src = $('.op-sources');

  var sec = function (id, k, h, body) { var s = document.createElement('section'); s.className = 'wrap op-sec o3 o3-' + id; s.id = 'o3-' + id; s.innerHTML = '<div class="op-h"><span class="op-kick">' + k + '</span><h2>' + h + '</h2></div>' + body; return s; };
  var after = function (ref, s) { ref.after(s); return s; };

  /* ١) البنر: ثلاثة أقواس، مبنى الجهاز في الوسط، وتحته شريط الأقسام */
  var pic = function (f) { return '/d/org-oman-investment-authority/img/' + f; };
  var hd = $('.op-head'), hq = { src: pic('hq.webp') }, arc = document.createElement('div'); arc.className = 'o3-arc';
  arc.innerHTML = '<svg class="ry" viewBox="0 0 700 540" aria-hidden="true">' + rep(5, function (i) { var r = 205 + i * 44; return '<path d="M' + (350 - r) + ' 540V' + (300 - i * 6) + 'C' + (350 - r) + ' ' + (170 - i * 30) + ' ' + (350 - r * .45) + ' ' + (90 - i * 40) + ' 350 ' + (24 - i * 46) + 'C' + (350 + r * .45) + ' ' + (90 - i * 40) + ' ' + (350 + r) + ' ' + (170 - i * 30) + ' ' + (350 + r) + ' ' + (300 - i * 6) + 'V540"/>'; }) + '</svg>' +
    [['fort.webp', 'قلعة عُمانية', 'a1'], ['hq.webp', 'مبنى ' + name, 'a2'], ['riyam.webp', 'مبخرة ريام في مسقط', 'a3']].map(function (a) { return '<span class="ar ' + a[2] + '"><span><img src="' + pic(a[0]) + '" alt="' + esc(a[1]) + '"></span></span>'; }).join('');
  hd.appendChild(arc);

  /* عن الجهاز: الجملة الأولى بخط كبير، والقطاعات أيقونات، والبطاقة مصوّرة. إن تغيّرت صياغة النص يبقى القسم الأصلي */
  (function () {
    var ps = $$('.op-text p', about).map(txt), a = (ps[0] || '').match(/^(.+?\.)\s*(.+?)، وتشمل قطاعات (.+)\.$/), b = (ps[1] || '').match(/^(.+?\.)\s*وله (شخصية اعتبارية) و(استقلال مالي وإداري)، و(يتبع مجلس الوزراء)\.$/);
    if (!a || !b) return;
    var SI = [[/طاقة/, I.bolt], [/غذاء/, I.wheat], [/لوجست/, I.ship], [/اتصالات/, I.tower], [/معلومات/, I.chip], [/سياحة/, I.palm], [/تعدين/, I.pick], [/صناعة/, I.plant]], S = a[3].split(/ و(?=ال|تقنية)/);
    var DI = [[/الاسم/, I.office], [/القطاع/, I.flag], [/سنة/, I.cal], [/المقر/, I.pin], [/المسؤول/, I.person], [/مجالات/, I.chart], [/الموقع/, I.globe]], pick = function (L, s) { var f = L.filter(function (x) { return x[0].test(s); })[0]; return ic(f ? f[1] : I.coins); };
    var rows = $$('.op-card dl > div', about).filter(function (d) { return !/الاسم/.test(txt($('dt', d))); }).map(function (d) { return '<li><i>' + pick(DI, txt($('dt', d))) + '</i><div><small>' + esc(txt($('dt', d))) + '</small>' + $('dd', d).innerHTML + '</div></li>'; }).join('');
    var logo = $('.op-head .op-logo img'), PH = [[/طاقة/, 's-energy'], [/لوجست/, 's-logistics'], [/معلومات/, 's-tech'], [/سياحة/, 's-tourism'], [/غذاء/, 's-food'], [/صناعة/, 's-industry'], [/تعدين/, 's-mining'], [/اتصالات/, 's-telecom']], C52 = a[2].match(/^(.+?) في ([٠-٩]+) (دولة)$/);
    var box = document.createElement('div'); box.className = 'o3 ab';
    box.innerHTML = '<div class="tp"><div class="bx mn"><p class="ld">' + esc(a[1]) + '</p><p class="hs">' + esc(b[1]) + '</p><ul>' + b.slice(2).map(function (s) { return '<li>' + ic(I.shield) + esc(s) + '</li>'; }).join('') + '</ul></div>' +
      '<figure><img src="' + pic('flag.webp') + '" alt="علم سلطنة عُمان">' + (C52 ? '<figcaption><b>' + C52[2] + '</b><span>' + C52[3] + '<small>' + esc(C52[1]) + ' فيها</small></span></figcaption>' : '') + '</figure></div>' +
      '<h3 class="sh"><span>قطاعات استثماراته</span></h3><div class="net"><span class="tk" aria-hidden="true"></span>' + [S.slice(0, Math.ceil(S.length / 2)), S.slice(Math.ceil(S.length / 2))].map(function (h, k) { return '<ul class="' + (k ? 'lf' : 'rt') + '">' + h.map(function (s, i) { var p = PH.filter(function (x) { return x[0].test(s); })[0]; return '<li class="' + (p ? 'ph' : '') + '" style="--i:' + (k * Math.ceil(S.length / 2) + i) + '"><div>' + (p ? '<img src="' + pic(p[1] + '.webp') + '" alt="">' : '') + '<i>' + pick(SI, s) + '</i><b>' + esc(s) + '</b></div></li>'; }).join('') + '</ul>' + (k ? '' : '<div class="hub">' + (logo ? '<img src="' + logo.src + '" alt="">' : '') + '</div>'); }).join('') + '</div><ul class="id" aria-label="بطاقة الجهاز">' + rows + '</ul>';
    /* صورة الغذاء برخصة CC BY 2.0 فيلزم ذكر صاحبها؛ الصناعة CC0، والتعدين والاتصالات من Pexels */
    if (src && $('img[src$="s-food.webp"]', box)) { var cr = document.createElement('p'); cr.className = 'o3-cr'; cr.innerHTML = 'صورة قطاع الغذاء (سوق مطرح، بعد قصّها): <a href="https://commons.wikimedia.org/w/index.php?curid=148043439" target="_blank" rel="noopener" dir="ltr">dronepicr</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener" dir="ltr">CC BY 2.0</a>'; src.appendChild(cr); }
    var g = $('.op-about-grid', about); g.before($('.op-h', about)); g.before(box); g.hidden = true;
  })();

  /* ٢) الجهاز بالأرقام: كل رقم مرسوم بعدده */
  var A = st(/أصول/), P = st(/أرباح/), C = st(/دولة/), B = st(/شركة محلية/), W = st(/ألف موظف/), E = st(/موظفًا/), om = dist.filter(function (d) { return /عُمان/.test(d.b); })[0];
  var fig = function (s) { var m = s.b.match(/^(\S+)\s*(.*)$/); return '<p class="f"><b>' + esc(m[1]) + '</b>' + (m[2] ? '<i>' + esc(m[2]) + '</i>' : '') + '</p>'; };
  var people = function (p) { var row = '<svg viewBox="0 0 200 40" aria-hidden="true">' + rep(10, function (i) { return '<g transform="translate(' + (i * 20 + 3) + ' 1)"><circle cx="7" cy="6" r="5"/><path d="M0 19a7 7 0 0 1 14 0v8h-2.500v11h-9V27H0z"/></g>'; }) + '</svg>'; return '<div class="pp" style="--p:' + p + '">' + row + row + '</div>'; };
  var pct = function (s) { var m = s.s.match(/([٠-٩]+(?:٫[٠-٩]+)?)٪/); return m ? { t: m[1], v: num(m[1]) } : null; };
  var staff = function (s, cls) { var p = pct(s); return '<article class="' + cls + '">' + fig(s) + '<p class="l">' + esc(s.s.split('،')[0]) + '</p>' + (p ? people(p.v) + '<p class="n"><b>' + p.t + '٪</b> منهم عُمانيون</p>' : '') + '</article>'; };
  var coin = '<u></u>', nums = '';
  if (A && om) { var o = num(om.s); nums += '<article class="as"><div class="dn"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="82" pathLength="100"/><circle class="in" cx="100" cy="100" r="82" pathLength="100" stroke-dasharray="' + o + ' 100"/></svg><div>' + fig(A) + '<p class="l">' + esc(A.s) + '</p></div></div><ul><li><b>' + esc(om.s) + '</b>داخل عُمان</li><li class="ou"><b>' + ar(100 - o) + '٪</b>خارجها</li></ul></article>'; }
  if (P) { var c = Math.round(num(P.b) * 10); nums += '<article class="pr"><div>' + fig(P) + '<p class="l">' + esc(P.s) + '</p><p class="n">كل قطعة = ١٠٠ مليون ريال</p></div><div class="cs" aria-hidden="true">' + rep(Math.ceil(c / 10), function (i) { return '<span>' + rep(Math.min(10, c - i * 10), function () { return coin; }) + '</span>'; }) + '</div></article>'; }
  if (C) { var n = num(C.b); nums += '<article class="co"><div>' + fig(C) + '<p class="l">' + esc(C.s) + '</p><p class="n">كل نقطة = دولة</p></div><svg viewBox="-60 -60 120 120" aria-hidden="true"><circle class="gl" r="58"/><path class="gl" d="M-58 0H58M0-58C-34-30-34 30 0 58M0-58C34-30 34 30 0 58"/>' + rep(n, function (i) { var r = 52 * Math.sqrt((i + .5) / n), t = i * 2.39996; return '<circle class="d" cx="' + (r * Math.cos(t)).toFixed(1) + '" cy="' + (r * Math.sin(t)).toFixed(1) + '" r="3.300"/>'; }) + '</svg></article>'; }
  if (B) nums += '<article class="cm">' + fig(B) + '<p class="l">' + esc(B.s) + '</p><div class="sq" aria-hidden="true">' + rep(num(B.b), function () { return '<u></u>'; }) + '</div><p class="n">كل مربع = شركة</p></article>';
  if (W) nums += staff(W, 'wk'); if (E) nums += staff(E, 'em');
  var last = after(about, sec('num', 'إنفوجرافيك', 'الجهاز بالأرقام', '<div class="g">' + nums + '</div>'));
  if (word) last = after(last, word);

  /* ٣) كيف تأسس: ثلاثة روافد تصب في الجهاز، ثم درجات صاعدة */
  var at = path.map(function (p) { return p.b; }).indexOf(name);
  if (at > 0) {
    var hub = path[at], next = path.slice(at + 1), PI = [I.vault, I.coins, I.office], NI = [I.person, I.scroll, I.rocket, I.chart], H = at * 130;
    last = after(last, sec('path', 'من التأسيس إلى اليوم', 'كيف تأسس الجهاز؟', '<div class="bx"><div class="fl" style="--h:' + H + 'px"><div class="sr">' + path.slice(0, at).map(function (p, i) { return '<article class="r' + i + '"><i>' + ic(PI[i % 3]) + '</i><div><b>' + esc(p.at || p.y) + '</b><h3>' + esc(p.b) + '</h3>' + (p.d ? '<em>' + esc(p.d) + '</em>' : '') + '</div></article>'; }).join('') + '</div>' +
      '<svg class="rv" viewBox="0 0 100 ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + rep(at, function (i) { var y = i * 130 + 13, m = H / 2 - at * 28 + i * 56, c = function (y1, y2) { return 'M100 ' + y1 + 'C52 ' + y1 + ' 48 ' + y2 + ' 0 ' + y2; }; return '<path class="r' + i + '" d="' + c(y, m) + 'V' + (m + 56) + 'C48 ' + (m + 56) + ' 52 ' + (y + 104) + ' 100 ' + (y + 104) + 'Z"/><path class="dr" d="' + c(y + 52, m + 28) + '"/>'; }) + '</svg>' +
      '<article class="hb"><b>' + esc(hub.y) + '</b><h3>' + esc(hub.b) + '</h3><em>' + esc(hub.d) + '</em><img src="' + hq.src + '" alt=""></article></div><p class="tx">' + esc(hub.p) + '</p>' +
      '<ol style="--n:' + next.length + '">' + next.map(function (p, i) { return '<li style="--i:' + i + '"><i>' + ic(NI[i % 4]) + '</i><b>' + esc(p.y) + '</b><h3>' + esc(p.b) + '</h3><p>' + esc(p.p) + '</p>' + (p.d ? '<em>' + esc(p.d) + '</em>' : '') + '</li>'; }).join('') + '</ol></div>'));
  }

  /* ٤) المحافظ دوائر مساحتها بقدر قيمتها، والأصول مئة مربع */
  if (pots.length && dist.length) {
    var mx = Math.max.apply(null, pots.map(function (p) { return num(p.s); })), QI = [I.flag, I.globe, I.seed], cells = [];
    dist.forEach(function (d, i) { for (var k = 0; k < num(d.s); k++) cells.push(i); });
    last = after(last, sec('pots', 'أين تعمل أموال الجهاز؟', 'محافظ الجهاز وتوزيع أصوله', '<div class="two"><div class="bx bu">' + pots.map(function (p, i) { var k = p.s.indexOf('·'), v = p.s.slice(0, k).trim().match(/^(\S+)\s*(.*)$/), r = Math.round(236 * Math.sqrt(num(v[1]) / mx)); return '<article><div class="ho"><span class="ci q' + i + (r < 130 ? ' sm' : '') + '" style="width:' + r + 'px;height:' + r + 'px"><i>' + ic(QI[i % 3]) + '</i><b>' + esc(v[1]) + '</b><small>' + esc(v[2]) + '</small></span></div><h3>' + esc(p.b) + '</h3><p>' + esc(p.s.slice(k + 1).trim()) + '</p></article>'; }).join('') + '</div>' +
      '<div class="bx wf"><h3>لو كانت أصول الجهاز ١٠٠ مربع</h3><div><div class="ws" aria-hidden="true">' + cells.map(function (x) { return '<u class="c' + x + '"></u>'; }).join('') + '</div><ul>' + dist.map(function (d, i) { return '<li><u class="c' + i + '"></u><b>' + esc(d.s) + '</b><span>' + esc(d.b) + '</span></li>'; }).join('') + '</ul></div></div></div>'));
  }

  /* ٥) أهدافه نصف عجلة بأجزاء متساوية، ثم دوره ونهجه */
  if (goals.length) {
    var GI = [I.coins, I.vault, I.flag, I.magnet, I.balance], n5 = goals.length, HH = n5 * 100, cy = HH / 2, CX = 420, stp = 180 / n5;
    var pt = function (r, t) { t = t * Math.PI / 180; return [+(CX + r * Math.cos(t)).toFixed(1), +(cy + r * Math.sin(t)).toFixed(1)]; };
    var wheel = goals.map(function (g, i) { var m = 270 - stp * (i + .5), a = m + stp / 2 - .8, b = m - stp / 2 + .8, k = pt(191, m), o = pt(240, m), ry = i * 100 + 50, d = Math.abs(ry - o[1]);
      return '<g class="s' + i % 5 + '"><path class="ln" d="M' + o + 'H' + (o[0] - (d ? 58 : 0)) + 'L' + (o[0] - (d ? 58 : 0) - d) + ' ' + ry + 'H6"/><circle class="dt" cx="6" cy="' + ry + '" r="6"/><path class="sg" d="M' + pt(240, a) + 'A240 240 0 0 0 ' + pt(240, b) + 'L' + pt(142, b) + 'A142 142 0 0 1 ' + pt(142, a) + 'Z"/><g class="gi" transform="translate(' + (k[0] - 24) + ' ' + (k[1] - 24) + ') scale(2)">' + GI[i % 5] + '</g></g>'; }).join('');
    var K = /^(إدارة وتنمية واستثمار|تكوين|الإسهام في تنفيذ|تعزيز|الإسهام في توفير)\s+(.+)$/;
    last = after(last, sec('goals', 'لماذا يعمل الجهاز؟', 'أهداف الجهاز', '<div class="bx"><div class="wl"><svg viewBox="0 0 420 ' + HH + '" aria-hidden="true">' + wheel + '<path class="hc" d="M420 ' + (cy - 126) + 'A126 126 0 0 0 420 ' + (cy + 126) + 'Z"/><text class="t1" x="366" y="' + (cy + 14) + '">' + ar(n5) + '</text><text class="t2" x="366" y="' + (cy + 48) + '">أهداف</text></svg><ol>' + goals.map(function (g, i) { var m = g.match(K); return '<li class="s' + i % 5 + '"><b>' + ar(i + 1) + '</b><p>' + (m ? '<strong>' + esc(m[1]) + '</strong> ' + esc(m[2]) : esc(g)) + '</p></li>'; }).join('') + '</ol></div></div>' +
      '<div class="dr" id="o3-role">' + dir.map(function (d) {
        var h = '<small>' + esc(d.k) + '</small><h3>' + esc(d.h) + '</h3>', role = /بإدارة واستثمار وتنمية/.test(d.p), way = d.p.match(/^(.*?)«(.+)»\.?$/);
        if (role) return '<article class="rl"><img class="bg" src="' + pic('harbour.webp') + '" alt="بحر مسقط عند الغروب"><div class="tx">' + h + '<p>' + esc(d.p) + '</p></div><div class="cy" aria-hidden="true">' + [['إدارة', I.vault], ['استثمار', I.chart], ['تنمية', I.seed]].map(function (x, i) { return (i ? '<svg class="nx" viewBox="0 0 40 20"><path d="M38 10H4M11 3l-7 7 7 7"/></svg>' : '') + '<div><i>' + ic(x[1]) + '</i><b>' + x[0] + '</b></div>'; }).join('') + '<p>أصول الدولة محليًا ودوليًا</p></div></article>';
        if (way && /التنويع الجغرافي والقطاعي/.test(d.p)) return '<article class="wy"><div class="tx">' + h + '<blockquote>«' + esc(way[2]) + '»</blockquote><div class="by"><span><img src="' + pic('president.webp') + '" alt=""></span><p>' + esc(way[1].replace(/^يقول /, '').replace(/:\s*$/, '')) + '</p></div></div>' +
          '<div class="dg" aria-hidden="true"><div class="gr"><svg viewBox="0 0 460 230"><defs><linearGradient id="o3u" x1="1" x2="0"><stop stop-color="#C6A15A" stop-opacity=".1"/><stop offset="1" stop-color="#F4DFAE" stop-opacity=".55"/></linearGradient></defs><path class="ar" d="M420 125C300 120 200 95 60 30V125Z"/><path class="u" pathLength="1" d="M420 125C300 120 200 95 60 30"/><path class="uh" d="M80 24 58 29 71 48"/><path class="w" pathLength="1" d="M420 125C300 130 200 150 60 200"/><path class="wh" d="M72 182 58 201 81 208"/><circle cx="420" cy="125" r="9"/></svg><b class="g0">التنويع الجغرافي والقطاعي</b><b class="g1">تعظيم العوائد</b><b class="g2">تقليل المخاطر</b></div>' +
          '<div class="br"><div><i>' + ic(I.globe) + '</i><b>استثمارات خارجية</b></div><p><span>نقل التقنيات الحديثة</span></p><div><i>' + ic(I.plant) + '</i><b>قطاعات محلية</b></div></div></div></article>';
        return '<article class="bx pl"><div class="tx">' + h + '<p>' + esc(d.p) + '</p></div></article>'; }).join('') + '</div>'));
  }

  /* ٦) الإنجازات: منصة المراتب ثم بطاقات الموقع، وبعدها رفد الموازنة أعمدة نقود */
  last = after(last, ach);
  if (ranks.length === 3) { var N = { 'الأول': '١', 'الثاني': '٢', 'الثالث': '٣' }, pd = document.createElement('div'); pd.className = 'o3 pd'; pd.innerHTML = [ranks[1], ranks[0], ranks[2]].map(function (r, i) { return '<article class="' + (i === 1 ? 'top' : '') + '"><h3>' + esc(r.b) + '</h3><p>' + esc(r.s) + '</p><span aria-hidden="true">' + (N[r.b.split(' ')[0]] || '★') + '</span></article>'; }).join(''); $('.op-h', ach).after(pd); }
  /* رفد الموازنة: المجموع والمتوسط محسوبان من قيم الصفحة، والحقيقتان من التقرير السنوي ٢٠٢٥ ص ٦٢ */
  if (bud.length) {
    var V = bud.map(function (b) { return num(b.b); }), sum = V.reduce(function (a, b) { return a + b; }, 0), avg = Math.round(sum / V.length), top = Math.max.apply(null, V), L = bud.length - 1, ff = bud[L].y === '٢٠٢٥' && V[L] === 800 ? 4 : 0;
    last = after(last, sec('bud', 'من ' + esc(bud[0].y) + ' إلى ' + esc(bud[L].y), 'رفد الموازنة العامة للدولة', '<div class="pn"><div class="sm"><p class="tt"><b>+' + ar(Math.floor(sum / 1000)) + '</b><span>مليارات<br>ريال عُماني</span></p><p class="sb">رفد بها الجهاز الموازنة العامة للدولة خلال ' + (bud.length === 10 ? 'عشرة أعوام' : ar(bud.length) + ' عامًا') + '</p>' +
      (ff ? '<ul><li><i>' + ic(I.shield) + '</i><p>من الأرباح وعائدات الاستثمار، <strong>دون تسييل أيٍّ من أصوله</strong></p></li><li><i>' + ic(I.rocket) + '</i><p><strong>٨٠٠ مليون ريال</strong> في عام ٢٠٢٥، ضُخ منها ٤٠٠ مليون لصندوق عُمان المستقبل</p></li></ul>' : '') + '</div>' +
      '<div class="ch"><div class="pl"><div class="av" style="--v:' + avg / 100 + '"><span>المتوسط ' + ar(avg) + '</span></div><ul>' + bud.map(function (b, i) { var c = Math.round(V[i] / 100); return '<li class="' + (V[i] === top ? 'mx' : i === L ? 'nw' : V[i] < avg - 30 && V[i] > avg - 200 ? 'nr' : '') + '">' + (V[i] === top ? '<em>الأعلى</em>' : '') + '<b>' + esc(b.b.split(' ')[0]) + '</b><div aria-hidden="true">' + rep(c, function (k) { return i === L && k >= c - ff ? '<u class="ff"></u>' : coin; }) + '</div></li>'; }).join('') + '</ul></div><ul class="yr" aria-hidden="true">' + bud.map(function (b) { return '<li>' + esc(b.y) + '</li>'; }).join('') + '</ul>' +
      '<p class="lg"><span><u></u>كل قطعة = نحو ١٠٠ مليون ريال</span>' + (ff ? '<span><u class="ff"></u>لصندوق عُمان المستقبل</span>' : '') + '<span>القيم بمليون ريال عُماني</span></p></div></div>'));
  }

  /* العناوين والروابط، وإخفاء ما رُسم */
  var t = function (s, h) { var e = s && $('.op-h h2', s); if (e) e.textContent = h; }; t(about, 'عن الجهاز'); t(word, 'كلمة معاليه'); t(ach, 'إنجازات الجهاز');
  ['#op-story', '#op-units'].forEach(function (s) { if ($(s)) $(s).hidden = true; });
  var ch = $('.op-card h3'); if (ch) ch.lastChild.textContent = 'بطاقة الجهاز';
  var jp = $('.op-jump'), nv = document.createElement('nav'); nv.className = 'o3-nav'; nv.setAttribute('aria-label', 'أقسام الصفحة'); if (jp) jp.hidden = true;
  nv.innerHTML = [['op-about', 'عن الجهاز', I.office], ['o3-num', 'بالأرقام', I.chart], ['op-word', 'كلمة معاليه', I.person], ['o3-path', 'كيف تأسس', I.scroll], ['o3-pots', 'محافظه', I.vault], ['o3-goals', 'أهدافه', I.flag], ['o3-role', 'دوره ونهجه', I.balance], ['op-ach', 'إنجازاته', I.up], ['o3-bud', 'رفد الموازنة', I.coins]].filter(function (l) { return document.getElementById(l[0]); }).map(function (l) { return '<a href="#' + l[0] + '">' + ic(l[2]) + l[1] + '</a>'; }).join(''); hd.after(nv);
  op.classList.add('o3-on');
  if ('IntersectionObserver' in window) { op.classList.add('o3-mo'); var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .15 }); $$('.o3').forEach(function (e) { io.observe(e); }); }
})();

}
