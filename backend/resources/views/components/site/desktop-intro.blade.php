@php($xdLogo = 'data:image/svg+xml;base64,'.base64_encode((string) @file_get_contents(resource_path('site/assets/svg/logo.svg'))))
{{-- Home page logo intro on wide screens: decided here in the head, before the first paint, so the page never shows before it
     (the old intro was added by a deferred script after the page had painted). First visit of the session or a reload only,
     like the phone intro in sections/polish/home.js; pure CSS, about 1.4s, the page appears as the veil lifts.
     The logo is embedded (the site's own logo.svg) so it shows at once, even on a slow connection. --}}
<script>(function(){try{if(!matchMedia('(min-width: 1100px)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var n=performance.getEntriesByType('navigation')[0],t=n&&n.type||'navigate',s=sessionStorage.getItem('t-intro-home')==='1';if(t==='reload'||(t==='navigate'&&!s)){document.documentElement.classList.add('xd-intro');sessionStorage.setItem('t-intro-home','1');}}catch(e){}})();</script>
<style>
/* (١ ديسمبر) بتنسيق افتتاحية الهاتف (‎.t-intro في polish-home.css): خلفية فيروزية، الشعار يصعد ويظهر وتحته خط ذهبي يُرسم،
   ثم بعد ١٫٣٥ ثانية تنسحب الخلفية إلى الأعلى ويصعد الشعار والخط ويتلاشيان. */
@media (min-width: 1100px) {
  html.xd-intro::before { content: ""; position: fixed; inset: 0; z-index: 2147483000; pointer-events: none;
    background: radial-gradient(70% 70% at 50% 45%, #0b5f66, #063135 75%); clip-path: inset(0 0 0 0);
    animation: xdVeil 1.1s cubic-bezier(.77, 0, .18, 1) 1.35s forwards; }
  html.xd-intro::after { content: ""; position: fixed; left: 50%; top: 50%; z-index: 2147483001; width: 150px; height: 120px; margin: -72px 0 0 -75px; pointer-events: none;
    background: url("{{ $xdLogo }}") center / contain no-repeat; filter: drop-shadow(0 0 24px rgba(230, 201, 138, .25));
    opacity: 0; transform: translateY(14px) scale(.96);
    animation: xdIn .9s cubic-bezier(.22, 1, .36, 1) .1s forwards, xdOut 1.1s cubic-bezier(.77, 0, .18, 1) 1.35s forwards; }
  html.xd-intro body::after { content: ""; position: fixed; left: 50%; top: 50%; z-index: 2147483001; width: 160px; height: 1px; margin: 70px 0 0 -80px; pointer-events: none;
    background: linear-gradient(270deg, #FFF1CC, #E6C98A, #B98E48) right / 0% 100% no-repeat, rgba(255, 255, 255, .12);
    animation: xdLine 1s cubic-bezier(.77, 0, .18, 1) .25s forwards, xdOut 1.1s cubic-bezier(.77, 0, .18, 1) 1.35s forwards; }
  @keyframes xdIn { to { opacity: 1; transform: none; } }
  @keyframes xdLine { to { background-size: 100% 100%, auto; } }
  @keyframes xdOut { from { opacity: 1; transform: none; } 55% { opacity: 0; } to { opacity: 0; transform: translateY(-40px); visibility: hidden; } }
  @keyframes xdVeil { to { clip-path: inset(0 0 100% 0); visibility: hidden; } }
}
</style>
