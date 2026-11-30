/* desktop only */ if (window.matchMedia && matchMedia('(min-width: 1100px)').matches) {
/* عام — للكمبيوتر فقط. ملف مولَّد: عدّل «من الهاتف.txt» و«كمبيوتر.js» ثم شغّل «نقل من الهاتف.py». */


/* ===== تنسيق الكمبيوتر (فوق المنقول) ===== */
/* (٢٩ نوفمبر) صفحات الوزارات: «من تعاقبوا على قيادتها» قسم مستقل بعنوانه قبل «المؤسسة في سطور» (كما في وزارة الإعلام)،
   بدل أن يكون داخل صندوق «المؤسسة في سطور» متداخلًا معه */
(function () {
  var tries = 0;
  (function wait() {
    var st = document.querySelector('#op-story'), heads = st && st.querySelector('.op-story-box > .op-heads');
    if (!st || !heads) { if (tries++ < 200) setTimeout(wait, 50); return; }
    if (document.querySelector('.xd-heads-sec')) return;
    var kick = st.querySelector('.op-kick'), sec = document.createElement('section');
    sec.className = 'wrap op-sec x-heads-sec xd-heads-sec'; sec.id = 'op-heads';
    var hd = document.createElement('div'); hd.className = 'op-h';
    hd.innerHTML = '<span class="op-kick"></span><h2>من تعاقبوا على قيادتها</h2>';
    hd.querySelector('.op-kick').textContent = kick ? kick.textContent.trim() : '';
    sec.appendChild(hd); sec.appendChild(heads);
    st.parentNode.insertBefore(sec, st);
  })();
})();

/* (٣٠ نوفمبر) الشريط العلوي: «تواصل معنا» يصبح «تواصل» (يليه «شاركنا إنجازك» بالذهبي ثم البحث) */
(function () {
  var tries = 0;
  (function wait() {
    var a = document.querySelector('.site-header .dnav a[href$="/contact"]');
    if (!a) { if (tries++ < 60) setTimeout(wait, 100); return; }
    if (a.textContent.trim() === 'تواصل معنا') a.textContent = 'تواصل';
  })();
})();

/* (٣٠ نوفمبر) الزر الذهبي: «تواصل وشاركنا إنجازك» */
(function () {
  var tries = 0;
  (function wait() {
    var b = document.querySelector('.site-header .t-share');
    if (!b) { if (tries++ < 60) setTimeout(wait, 100); return; }
    b.textContent = 'تواصل وشاركنا إنجازك';
  })();
})();


}
