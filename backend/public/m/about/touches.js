/* phone only */ if (window.matchMedia && matchMedia('(max-width: 1099.98px)').matches) {
/* تعديلات الموبايل فقط — من نحن (٢٩ نوفمبر · مراجعة ١ #9): صور «إنجازاتنا» (وبقية بطاقات الصفحة التي يرسمها سكربت الموقع)
   تُحمَّل فورًا على الهاتف بدل «التحميل الكسول» الذي لا يبدأ أحيانًا في Safari، فلا تظهر البطاقات كلامًا بلا صور. */
(function () {
  if (!matchMedia('(max-width: 760px)').matches) return;
  function eager(root) {
    root.querySelectorAll('img[loading="lazy"]').forEach(function (img) {
      img.loading = 'eager';
      if (!img.complete || !img.naturalWidth) { var s = img.getAttribute('src'); if (s) { img.removeAttribute('src'); img.setAttribute('src', s); } }
    });
  }
  var tries = 0;
  (function wait() {
    var row = document.querySelector('[data-ach-row]');
    if (!row || !row.querySelector('img')) { if (tries++ < 80) setTimeout(wait, 150); return; }
    var main = document.querySelector('main') || document.body;
    eager(main);
    new MutationObserver(function () { eager(main); }).observe(main, { childList: true, subtree: true });
  })();
})();

}
