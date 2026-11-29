/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* المنجزون — للكمبيوتر فقط: الاسم الأكبر يبقى في سطر واحد داخل البطاقة (يصغر قليلًا إن كان أطول من عرضها) */
(function () {
  function fit() {
    document.querySelectorAll('.person-card h3').forEach(function (h) {
      h.style.removeProperty('font-size');
      var box = h.parentElement.clientWidth - 8, size = parseFloat(getComputedStyle(h).fontSize);
      while (h.scrollWidth > box && size > 14) { size -= .5; h.style.setProperty('font-size', size + 'px', 'important'); }
    });
  }
  fit();
  var busy; new MutationObserver(function () { clearTimeout(busy); busy = setTimeout(fit, 60); })
    .observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
  var t; addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 150); });
})();

}
