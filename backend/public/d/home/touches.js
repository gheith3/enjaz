/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* الرئيسية — للكمبيوتر فقط (الملف كله داخل شرط العرض ١١٠٠ فأكثر) */
(function () {
  /* «المزيد من المبدعين»: أسماء الصور (الاسم والقبيلة فقط: أول اسم وآخر اسم بلا «د.»)، و«المزيد» يسار سطر الاسم */
  function strip() {
    document.querySelectorAll('.home-achievers .strip-name').forEach(function (n) {
      if (n.__x === n.textContent) return;
      var w = n.textContent.trim().replace(/^د\.\s*/, '').split(/\s+/);
      n.textContent = w.length > 2 ? w[0] + ' ' + w[w.length - 1] : w.join(' ');
      n.__x = n.textContent;
    });
    var sec = document.querySelector('.home-achievers'), disc = sec && sec.querySelector('.strip-discover');
    if (!sec || !disc) return;
    if (!sec.querySelector('.x-discover')) {
      var box = document.createElement('div'); box.className = 'x-discover';
      box.innerHTML = '<a href="' + disc.getAttribute('href') + '">' + disc.textContent.trim().replace(/[←\s]+$/, '') + ' <span aria-hidden="true">←</span></a>';
      sec.appendChild(box);
    }
    var cn = sec.querySelector('.strip > button.center .strip-name');
    if (cn) { var sr = sec.getBoundingClientRect(), nr = cn.getBoundingClientRect(); sec.style.setProperty('--x-dy', (nr.top - sr.top + nr.height / 2) + 'px'); }
  }

  /* رحلة عبر الزمن بنسق واحد: «اقرأ القصة» في كل المحطات (ما ليس له قصة بعد يفتح البحث باسمه، وتحل القصة محله حين تُضاف) */
  function timeCopy() {
    var copy = document.querySelector('.t-time .tt-copy');
    if (!copy || copy.__x) return;
    copy.__x = true;
    function fix() {
      var go = copy.querySelector('.tt-go'), name = copy.querySelector('.tt-name');
      if (!go) return;
      if (!go.getAttribute('href') && name) go.setAttribute('href', '/search?q=' + encodeURIComponent(name.textContent.trim()));
      if (!go.textContent.trim()) go.innerHTML = 'اقرأ القصة <i aria-hidden="true">←</i>';
      if (go.hidden) go.hidden = false;
    }
    new MutationObserver(function () { requestAnimationFrame(fix); })
      .observe(copy, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'href'] });
    fix();
  }

  /* إنجازات المؤسسات: شريط «القطاع العسكري والأمني» بالشعارات الرسمية (الجيش، سلاح الجو، البحرية، الشرطة)،
     بنفس عدد العناصر فلا تتغير سرعة الشريط المتحرك */
  function military() {
    var L = [['royal-army-of-oman', 'army', 'الجيش السلطاني'], ['royal-air-force-of-oman', 'airforce', 'سلاح الجو السلطاني'],
             ['royal-navy-of-oman', 'navy', 'البحرية السلطانية'], ['royal-oman-police', 'police', 'شرطة عُمان السلطانية']];
    var row = [].filter.call(document.querySelectorAll('.partners-row'), function (r) { return /العسكري/.test(r.textContent); })[0];
    if (!row || row.classList.contains('x-mil')) return;
    row.classList.add('x-mil');
    row.querySelectorAll('.partners-group').forEach(function (g, gi) {
      var n = g.children.length, html = '';
      for (var i = 0; i < n; i++) {
        var l = L[i % L.length];
        html += '<a class="partner x-mil-logo" href="/organizations/' + l[0] + '" title="' + l[2] + '"' + (gi ? ' tabindex="-1"' : '') +
          '><img src="/m/img/organizations/' + l[1] + '.png" alt="" decoding="async"><small>' + l[2] + '</small></a>';
      }
      g.innerHTML = html;
    });
  }

  function all() { strip(); timeCopy(); military(); }
  var tries = 0;
  (function wait() {
    if (document.querySelector('.home-achievers .strip-name') && document.querySelector('.t-time .tt-copy') || tries++ > 60) { all(); return; }
    setTimeout(wait, 120);
  })();
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(strip, 150); });
  // الاسم في الصورة الوسطى يتغيّر مع كل انتقال: نعيد الاختصار
  var mo = new MutationObserver(function () { strip(); });
  (function watch() { var s = document.querySelector('.home-achievers .strip'); if (s) mo.observe(s, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] }); else setTimeout(watch, 200); })();
})();

}
