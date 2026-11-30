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

  /* (٣٠ نوفمبر) رحلة عبر الزمن: ظهور الكلام بطريقة جديدة عند كل محطة (العنوان كلمةً كلمة، والاسم من الضباب) */
  function timeReveal() {
    var copy = document.querySelector('.t-time .tt-copy');
    if (!copy || copy.__xr) return;
    copy.__xr = true;
    var busy = false;
    function play() {
      if (busy) return; busy = true;
      requestAnimationFrame(function () {
        var t = copy.querySelector('.tt-title');
        if (t && !t.querySelector('.xd-w')) {
          var words = t.textContent.trim().split(/\s+/);
          t.innerHTML = words.map(function (w, i) { return '<span class="xd-w" style="--i:' + i + '">' + w.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }) + '</span>'; }).join(' ');
        }
        copy.classList.remove('xd-in'); void copy.offsetWidth; copy.classList.add('xd-in');
        busy = false;
      });
    }
    var last = '';
    // يعمل مرة واحدة لكل محطة: حين يتغيّر اسم صاحب المحطة فقط (عدّاد السنة يغيّر النص كل ٣٠ جزءًا من الثانية)
    new MutationObserver(function () {
      var n = copy.querySelector('.tt-name'), k = n ? n.textContent.trim() : '';
      if (k && k !== last) { last = k; play(); }
    }).observe(copy, { childList: true, subtree: true });
    last = (copy.querySelector('.tt-name') || {}).textContent || '';
    play();
  }

  /* (٣٠ نوفمبر) «المزيد من المبدعين» محاذٍ للحافة اليسرى لآخر صورة ظاهرة في الشريط */
  function discoverAlign() {
    var sec = document.querySelector('.home-achievers'), strip = sec && sec.querySelector('.strip');
    if (!strip) return;
    var sr = sec.getBoundingClientRect(), fr = strip.getBoundingClientRect(), min = Infinity;
    strip.querySelectorAll(':scope > button .strip-photo').forEach(function (ph) {
      var r = ph.getBoundingClientRect();
      if (r.width > 20 && r.right > fr.left + 4 && r.left >= fr.left - 2) min = Math.min(min, r.left);
    });
    if (min < Infinity) sec.style.setProperty('--xd-left', Math.round(min - sr.left) + 'px');
  }

  /* (٣٠ نوفمبر) الرياضة: عائشة (البولنج) يمينًا وفاطمة النبهانية (التنس) يسارًا، بحركة خاصة بكل منهما خلف إطار الصورة */
  function sportsAdd() {
    var grid = document.querySelector('.home-sports .sports-grid');
    if (!grid || grid.querySelector('.xd-sp')) return;
    var B = '/m/img/organizations/';
    var card = function (cls, img, name, field, fx) {
      return '<div class="sports-person xd-sp ' + cls + '" data-cat="الرياضة"><div class="sports-photo xd-sp-photo"><i class="xd-fx">' + fx + '</i>' +
        '<figure><img src="' + B + img + '" alt="' + name + '" loading="lazy" decoding="async"></figure></div>' +
        '<div class="sports-caption"><h3>' + name + '</h3><span class="sports-field">' + field + '</span></div></div>';
    };
    var lanes = '<b class="lane"></b><b class="ball"></b><b class="pins"></b>';
    var court = '<b class="court"></b><b class="tball"></b>';
    grid.insertAdjacentHTML('afterbegin', card('xd-aisha', 'sport-aisha-d.jpg', 'عائشة السيبانية', 'البولنج', lanes));
    grid.insertAdjacentHTML('beforeend', card('xd-fatma', 'sport-fatma-d.jpg', 'فاطمة النبهانية', 'التنس', court));
  }

  function all() { strip(); timeCopy(); timeReveal(); military(); sportsAdd(); discoverAlign(); setTimeout(discoverAlign, 900); }
  var tries = 0;
  (function wait() {
    if (document.querySelector('.home-achievers .strip-name') && document.querySelector('.t-time .tt-copy') || tries++ > 60) { all(); return; }
    setTimeout(wait, 120);
  })();
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { strip(); discoverAlign(); }, 150); });
  // الاسم في الصورة الوسطى يتغيّر مع كل انتقال: نعيد الاختصار
  var mo = new MutationObserver(function () { strip(); });
  (function watch() { var s = document.querySelector('.home-achievers .strip'); if (s) mo.observe(s, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] }); else setTimeout(watch, 200); })();
})();

/* ٣٠ نوفمبر ٢٠٢٦ — تحميل صورتي الرياضيتين المفرغتين وتشغيل حركة القسم عند دخول البطاقة مجال الرؤية. */
(function () {
  if (!matchMedia('(min-width: 1100px)').matches) return;
  function preparePortraits() {
    var cards = document.querySelectorAll('.home-sports .xd-sp');
    if (cards.length !== 2) return false;
    var observer = 'IntersectionObserver' in window && new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .25 });
    cards.forEach(function (card) {
      var img = card.querySelector('figure img');
      var portrait = new Image();
      portrait.alt = img.alt;
      portrait.className = 'sports-cutout';
      portrait.onload = function () {
        img.replaceWith(portrait);
        if (observer) {
          card.classList.add('sports-motion-ready');
          observer.observe(card);
        }
      };
      portrait.src = img.src.replace(/\.jpg$/, '-cut.png');
    });
    return true;
  }
  if (preparePortraits()) return;
  var pending = new MutationObserver(function () {
    if (preparePortraits()) pending.disconnect();
  });
  pending.observe(document.documentElement, { childList: true, subtree: true });
})();

/* ٣٠ نوفمبر ٢٠٢٦ — أشرطة اللاعبين خلف صورتي عائشة وفاطمة، وأسهم فتح صفوف المؤسسات. */
(function () {
  function matchRibbons() {
    var grid = document.querySelector('.home-sports .sports-grid');
    if (!grid) return false;
    /* (٣٠ نوفمبر) عائشة تدخل من اليمين بحركة علي، وفاطمة من اليسار بحركة محمد (وإن غاب فحركة حمد) */
    var targets = [['xd-aisha', 'ali'], ['xd-fatma', grid.querySelector('a .sports-motion-mohammed .sports-ribbons') ? 'mohammed' : 'hamed']];
    return targets.every(function (pair) {
      var photo = grid.querySelector('.' + pair[0] + ' .sports-photo');
      var motion = 'sports-motion-' + pair[1];
      var source = grid.querySelector('a .' + motion + ' .sports-ribbons');
      if (!photo || !source) return false;
      if (photo.querySelector('.sports-ribbons')) return true;
      var svg = source.cloneNode(true);
      var prefix = 'sports-' + pair[1] + '-ribbon-';
      svg.querySelectorAll('[id], [fill], [mask]').forEach(function (node) {
        ['id', 'fill', 'mask'].forEach(function (attr) {
          var value = node.getAttribute(attr);
          if (value && value.includes(prefix)) node.setAttribute(attr, value.replace(prefix, pair[0] + '-ribbon-'));
        });
      });
      photo.classList.add(motion);
      photo.querySelector('.xd-fx').replaceWith(svg);
      return true;
    });
  }
  if (!matchRibbons()) {
    var pending = new MutationObserver(function () { if (matchRibbons()) pending.disconnect(); });
    pending.observe(document.body, {childList: true, subtree: true});
  }

})();

/* ٣٠ نوفمبر ٢٠٢٦ — زر بجانب شريط الشعارات يسرّع حركته في اتجاه القطاع. */
document.querySelectorAll('.home-partners .partners-row').forEach(function (row) {
  var panel = row.querySelector('.partners-marquee');
  var track = panel && panel.querySelector('.partners-track');
  if (!track || row.querySelector('.xd-sector-toggle')) return;
  var right = row.matches('.partners-row--private, .partners-row--sports');
  var strip = document.createElement('div');
  strip.className = 'xd-sector-strip';
  panel.before(strip);
  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'xd-sector-toggle';
  button.setAttribute('aria-label', 'تحريك شعارات ' + row.querySelector('h3').textContent + (right ? ' نحو اليمين' : ' نحو اليسار'));
  strip.append(panel, button);

  var timer;
  button.addEventListener('click', function () {
    var motion = track.getAnimations().find(function (item) { return item.effect.target === track && item.animationName; });
    if (motion) {
      motion.updatePlaybackRate(sectorClickRate(track, motion));
      clearTimeout(timer);
      timer = setTimeout(function () { motion.updatePlaybackRate(1); }, 700);
    } else {
      var end = panel.scrollWidth - panel.clientWidth;
      var step = panel.clientWidth * .25;
      if (right && panel.scrollLeft <= 1) panel.scrollLeft = end;
      else if (!right && panel.scrollLeft >= end - 1) panel.scrollLeft = 0;
      else panel.scrollLeft += right ? -step : step;
    }
  });
});

/* ٣٠ نوفمبر ٢٠٢٦ — تخفيف سرعة سحب الشعارات عند ضغط السهم وتقليل مسافة الخطوة عند تفعيل تقليل الحركة. */

/* ٣٠ نوفمبر ٢٠٢٦ — توحيد سرعة الشعارات بالبكسل عند الضغط وفق سرعة شريط القطاع الخاص. */
function sectorClickRate(track, motion) {
  var reference = document.querySelector('.home-partners .partners-row--private .partners-track');
  if (!reference || reference === track) return 4;
  var referenceMotion = reference.getAnimations().find(function (item) {
    return item.animationName === motion.animationName && item.effect.target === reference;
  });
  if (!referenceMotion || !track.offsetWidth || !reference.offsetWidth) return 4;
  var referenceDuration = referenceMotion.effect.getTiming().duration;
  var duration = motion.effect.getTiming().duration;
  return 4 * (reference.offsetWidth / track.offsetWidth) * (duration / referenceDuration);
}

/* ٣٠ نوفمبر ٢٠٢٦ — الرياضة (الكمبيوتر) بنفس بطاقات الهاتف: الاسم داخل الصورة أسفلها في سطر واحد (الاسم الأول بالأبيض والقبيلة بالذهبي)،
   والمجال في إطار زجاجي فوقه، وإطار ذهبي رقيق داخل البطاقة، وسهم يتحرك بجانب «اكتشف المزيد» */
(function () {
  if (!matchMedia('(min-width: 1100px)').matches) return;
  var tries = 0;
  (function wait() {
    var grid = document.querySelector('.home-sports .sports-grid');
    if (!grid || grid.querySelectorAll('.xd-sp').length < 2) { if (tries++ < 80) setTimeout(wait, 150); return; }
    grid.querySelectorAll('.sports-person').forEach(function (card) {
      if (card.classList.contains('xm-card')) return;
      var h = card.querySelector('.sports-caption h3'), f = card.querySelector('.sports-field');
      if (h && !h.querySelector('.fn')) { var w = h.textContent.trim().replace(/^د\.\s*/, '').split(/\s+/); h.innerHTML = '<span class="fn">' + w[0] + '</span>' + (w.length > 1 ? ' <span class="ln">' + w[w.length - 1] + '</span>' : ''); }
      if (f && h && f.nextElementSibling !== h) { f.classList.add('xm-field'); h.parentElement.insertBefore(f, h); }
      card.classList.add('xm-card');
    });
    var b = document.querySelector('.home-sports .sports-more .btn-more');
    if (b && !b.querySelector('.xm-arr')) { var a = document.createElement('i'); a.className = 'xm-arr'; a.setAttribute('aria-hidden', 'true'); a.textContent = '←'; b.insertBefore(a, b.querySelector('.sr-only')); }
  })();
})();

}
