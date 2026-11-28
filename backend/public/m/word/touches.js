/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — كلمة الرئيس / المسؤول (مشترك): «الورقة المنبثقة».
   «اقرأ الكلمة كاملة» تفتح ورقة من أسفل الشاشة فيها الكلمة كاملة مرة واحدة: يصغر الخط قليلًا إن لزم حتى تتسع للشاشة بلا سحب
   (وإن طالت كلمة جدًا فلا ينزل الخط عن ١١٫٥ ويُسمح بالسحب داخل الورقة). التوقيع بالخط العربي يُكتب من اليمين إلى اليسار. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; };

  function setup(ww) {
    if (ww.__xw) return; ww.__xw = true;
    var q = function (s) { return ww.querySelector(s); };
    var txt = function (s) { var e = q(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
    var cta = q('.ww-cta');
    if (!cta) return;
    var sheet = null;
    function build() {
      var photo = (q('.ww-photo img') || {}).src || '', hl = txt('.ww-hl');
      var paras = [].map.call(ww.querySelectorAll('.ww-p'), function (p) { return p.textContent.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
      var ph = function (p) { var h = esc(p); return hl && p.indexOf(hl) >= 0 ? h.replace(esc(hl), '<mark>' + esc(hl) + '</mark>') : h; };
      var role = txt('.ww-role');
      sheet = document.createElement('div'); sheet.className = 'xw-sheet';
      sheet.innerHTML = '<div class="xw-sheet-in" role="dialog" aria-modal="true" aria-label="' + esc(txt('.ww-name')) + '"><i class="xw-grab"></i>' +
        '<div class="xw-hd"><span class="xw-fig"></span>' +
        '<div class="xw-hd-t"><small>' + esc(txt('.ww-title')) + '</small><b>' + esc(txt('.ww-name')) + '</b><em>' + esc(role) + '</em></div>' +
        '<button type="button" class="xw-x" aria-label="إغلاق">×</button></div>' +
        '<div class="xw-body"><p class="xw-q">' + esc(txt('.ww-quote')) + '</p>' + paras.map(function (p) { return '<p class="xw-p">' + ph(p) + '</p>'; }).join('') +
        (txt('.ww-src') ? '<p class="xw-srcl">' + esc(txt('.ww-src')) + '</p>' : '') +
        '<div class="xw-sign"><small>' + esc(txt('.ww-sign small') || 'مع خالص التقدير') + '</small><b>' + esc(txt('.ww-sign b') || txt('.ww-name')) + '</b>' +
        '<svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M298 8 C230 0 170 14 110 8 S30 2 2 10"/></svg>' + (role ? '<em>' + esc(role) + '</em>' : '') + '</div></div></div>';
      document.body.appendChild(sheet);
      // صورة الورقة: نسخة من غلاف البطاقة نفسه بلا شعار
      var fig = q('.ww-window'), slot = sheet.querySelector('.xw-fig');
      if (fig && slot) { var cl = fig.cloneNode(true); var k = cl.querySelector('.ww-key'); if (k) k.remove(); var ph = cl.querySelector('.ww-photo'); if (ph) ph.removeAttribute('style'); cl.removeAttribute('role'); cl.setAttribute('aria-hidden', 'true'); slot.appendChild(cl); }
      sheet.addEventListener('click', function (e) { if (e.target === sheet || e.target.closest('.xw-x')) close(); });
      addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet.classList.contains('on')) close(); });
      // سحب الورقة إلى أسفل يغلقها
      var y0 = null, inner = sheet.firstChild;
      inner.addEventListener('touchstart', function (e) { y0 = inner.scrollTop > 0 ? null : e.touches[0].clientY; }, { passive: true });
      inner.addEventListener('touchend', function (e) { if (y0 != null && e.changedTouches[0].clientY - y0 > 80) close(); y0 = null; }, { passive: true });
    }
    function fit() {
      // الكلمة كاملة في الشاشة: يصغر الخط حتى تتسع الورقة بلا سحب
      var inner = sheet.firstChild, fs = 14;
      inner.classList.remove('scroll');
      inner.style.setProperty('--fs', fs + 'px');
      while (inner.scrollHeight > inner.clientHeight + 1 && fs > 11.5) { fs -= .25; inner.style.setProperty('--fs', fs + 'px'); }
      if (inner.scrollHeight > inner.clientHeight + 1) inner.classList.add('scroll');
    }
    function open() {
      if (!sheet) build();
      sheet.classList.remove('sign');
      sheet.classList.add('on'); document.documentElement.style.overflow = 'hidden';
      fit();
      setTimeout(function () { sheet.classList.add('sign'); }, 350);
    }
    function close() { sheet.classList.remove('on', 'sign'); document.documentElement.style.overflow = ''; }
    // يسبق سكربت الموقع: الكلمة لا تنفتح داخل البطاقة، بل في الورقة
    cta.addEventListener('click', function (e) { e.preventDefault(); e.stopImmediatePropagation(); open(); }, true);
    var qt = q('.ww-quote');
    if (qt && !q('.xw-line')) { var ln = document.createElement('span'); ln.className = 'xw-line'; ln.innerHTML = '<i></i>'; qt.after(ln); }
    var label = cta.childNodes[0]; if (label && label.nodeType === 3) label.textContent = 'اقرأ الكلمة كاملة ';
    // الاسم في سطر واحد داخل عموده: يصغر خطه إن طال
    var nm = q('.ww-name');
    var fitName = function () { if (!nm) return; nm.style.removeProperty('font-size'); var s = parseFloat(getComputedStyle(nm).fontSize); while (nm.scrollWidth > nm.clientWidth + 1 && s > 12) { s -= .5; nm.style.fontSize = s + 'px'; } };
    fitName(); setTimeout(fitName, 800); if (document.fonts) document.fonts.ready.then(fitName);
  }
  var tries = 0;
  (function wait() {
    var all = document.querySelectorAll('.ww');
    all.forEach(setup);
    if ((!all.length || !document.querySelector('.ww .ww-p')) && tries++ < 60) setTimeout(wait, 150);
  })();
})();

/* (٢٩ نوفمبر · مراجعة ١ #10 #12 #13) صورة صاحب الكلمة في الغلاف تُحمَّل فورًا على الهاتف: كانت «كسولة» داخل نافذة بارتفاع صفر
   فلا يبدأ تحميلها (رؤساء الجامعات، الوزراء، وزير الديوان). */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  function eager() {
    document.querySelectorAll('.ww-photo img, .ww-key img, .xw-fig img').forEach(function (img) {
      if (img.loading !== 'eager') img.loading = 'eager';
      if (!img.complete || !img.naturalWidth) { var s = img.getAttribute('src'); if (s) { img.removeAttribute('src'); img.setAttribute('src', s); } }
    });
  }
  var tries = 0;
  (function wait() {
    if (!document.querySelector('.ww-photo img')) { if (tries++ < 80) setTimeout(wait, 150); return; }
    eager(); setTimeout(eager, 1200);
  })();
})();

}
