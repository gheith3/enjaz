/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — صفحات المؤسسات (مشترك). انظر touches.css. يعمل على ‎.op-page فقط. */
(function () {
  if (!document.querySelector('.op-page, body.op-page') || !matchMedia('(max-width: 760px)').matches) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---- ١) عن المؤسسة + بطاقتها متقابلتان: نص النبذة يخرج من العمود ليجاور البطاقة ---- */
  (function about() {
    var grid = $('.op-about-grid'), text = grid && $('.op-about-main > .op-text', grid), card = grid && $('.op-card', grid);
    if (!text || !card) return;
    text.classList.add('x-about-text');
    grid.insertBefore(text, card);
    requestAnimationFrame(function () {
      var limit = Math.max(280, card.offsetHeight);
      if (text.scrollHeight <= limit + 40) return;
      text.style.setProperty('--x-h', limit + 'px'); text.classList.add('x-fold');
      var more = document.createElement('button'); more.type = 'button'; more.className = 'x-more'; more.textContent = 'اقرأ المزيد';
      more.addEventListener('click', function () { var open = text.classList.toggle('x-open'); more.textContent = open ? 'إخفاء' : 'اقرأ المزيد'; });
      text.appendChild(more);
    });
  })();

  /* ---- ٢) من تعاقبوا على قيادتها: تحت كلمة المسؤول، والصور كلها ظاهرة (سطران إن كانوا أكثر من ٦) ---- */
  (function heads() {
    var box = $('.op-story .op-heads'), anchor = $('#op-word') || $('#op-about');
    if (!box) return;
    var n = box.querySelectorAll('.oh-dot').length, track = $('.oh-track', box);
    if (track) track.style.setProperty('--x-cols', n > 6 ? Math.ceil(n / 2) : n);
    if (!anchor) return;
    var title = (box.querySelector(':scope > h3') || {}).textContent || 'من تعاقبوا على قيادتها';
    var sec = document.createElement('section');
    sec.className = 'wrap op-sec x-heads-sec'; sec.id = 'op-heads';
    var kick = $('#op-word .op-kick') || $('.op-kick');
    sec.innerHTML = '<div class="op-h">' + (kick ? '<span class="op-kick">' + kick.textContent + '</span>' : '') + '<h2>' + title + '</h2></div>';
    sec.appendChild(box);
    anchor.after(sec);
  })();

  /* ---- ٣) المحطات: لمس المحطة يُظهر تفاصيلها ---- */
  document.addEventListener('click', function (e) {
    var li = e.target.closest('.op-path li');
    if (!li || e.target.closest('a')) return;
    li.classList.toggle('x-open');
  });
})();


/* شعار رأس الصفحة بالنسبة الذهبية: الشعار المقسوم (الخنجر فوق والمسمى تحته) يُصغَّر ليتسع داخل البطاقة الموحّدة */
(function () {
  if (!document.querySelector('.op-page') || !matchMedia('(max-width: 760px)').matches) return;
  var tries = 0;
  (function wait() {
    var logo = document.querySelector('.op-head .op-logo.x-logo-v');
    if (!logo) { if (tries++ < 30) setTimeout(wait, 150); return; }
    if (!logo.querySelector('.x-lg-in')) { var w = document.createElement('div'); w.className = 'x-lg-in'; while (logo.firstChild) w.appendChild(logo.firstChild); logo.appendChild(w); }
    var inn = logo.querySelector('.x-lg-in');
    var fit = function () { inn.style.transform = ''; var cs = getComputedStyle(logo), aw = logo.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), ah = logo.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      var s = Math.min(1, aw / inn.offsetWidth, ah / inn.offsetHeight) * .94; inn.style.transform = 'scale(' + s + ')'; };
    fit(); setTimeout(fit, 500);
  })();
})();

/* (٢٧ نوفمبر) في صفحات الوزارات: عنوان القسم «كلمة الوزير» بدل «كلمة المسؤول» */
(function () {
  if (!document.querySelector('.op-page') || !matchMedia('(max-width: 760px)').matches) return;
  var h1 = document.querySelector('.op-head h1'), h2 = document.querySelector('#op-word h2, #o-word-h');
  if (h1 && h2 && /^\s*وزارة/.test(h1.textContent)) h2.textContent = 'كلمة الوزير';
})();

}
