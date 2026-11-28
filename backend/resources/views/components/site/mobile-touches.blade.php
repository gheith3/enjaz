{{-- Phone-only touches (App\Support\Site\MobileTouches): the styles apply only under the phone media query, and the
     scripts are written as deferred scripts on phones only, so the desktop view never loads or changes anything. --}}
@php($touches = \App\Support\Site\MobileTouches::files(request()->path()))
@foreach ($touches['css'] as $href)
<link rel="stylesheet" href="{{ $href }}" media="{{ \App\Support\Site\MobileTouches::MEDIA }}">
@endforeach
@if ($touches['js'])
<script>
(function () {
  if (!window.matchMedia || !matchMedia(@json(\App\Support\Site\MobileTouches::MEDIA)).matches) return;
  document.write(@json($touches['js']).map(function (src) { return '<script defer src="' + src + '"><\/script>'; }).join(''));
})();
</script>
@endif
