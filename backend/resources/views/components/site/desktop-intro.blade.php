@php($xdLogo = 'data:image/svg+xml;base64,'.base64_encode((string) @file_get_contents(resource_path('site/assets/svg/logo.svg'))))
{{-- Home page logo intro on wide screens: decided here in the head, before the first paint, so the page never shows before it
     (the old intro was added by a deferred script after the page had painted). First visit of the session or a reload only,
     like the phone intro in sections/polish/home.js; pure CSS, about 1.4s, the page appears as the veil lifts.
     The logo is embedded (the site's own logo.svg) so it shows at once, even on a slow connection. --}}
<script>(function(){try{if(!matchMedia('(min-width: 1100px)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var n=performance.getEntriesByType('navigation')[0],t=n&&n.type||'navigate',s=sessionStorage.getItem('t-intro-home')==='1';if(t==='reload'||(t==='navigate'&&!s)){document.documentElement.classList.add('xd-intro');sessionStorage.setItem('t-intro-home','1');}}catch(e){}})();</script>
<style>
@media (min-width: 1100px) {
  html.xd-intro::before { content: ""; position: fixed; inset: 0; z-index: 2147483000; pointer-events: none;
    background: radial-gradient(60% 55% at 50% 45%, #0F6E74 0%, #084247 55%, #04262A 100%);
    animation: xdVeil .5s cubic-bezier(.7, 0, .3, 1) .95s forwards; }
  html.xd-intro::after { content: ""; position: fixed; left: 50%; top: 50%; z-index: 2147483001; width: 220px; height: 176px; margin: -88px 0 0 -110px; pointer-events: none;
    background: url("{{ $xdLogo }}") center / contain no-repeat; filter: drop-shadow(0 0 18px rgba(244, 223, 174, .35));
    clip-path: inset(0 0 0 100%); animation: xdInk .75s cubic-bezier(.65, 0, .35, 1) .05s forwards, xdLogoOut .45s cubic-bezier(.7, 0, .3, 1) .95s forwards; }
  @keyframes xdInk { from { clip-path: inset(0 0 0 100%); transform: scale(.94); } to { clip-path: inset(0 0 0 0); transform: scale(1); } }
  @keyframes xdLogoOut { to { opacity: 0; transform: scale(1.12); filter: blur(4px) drop-shadow(0 0 18px rgba(244, 223, 174, 0)); } }
  @keyframes xdVeil { to { opacity: 0; visibility: hidden; } }
}
</style>
