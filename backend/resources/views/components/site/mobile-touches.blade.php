{{-- Phone-only touches (App\Support\Site\MobileTouches): the styles apply only under the phone media query, and each
     script is a normal deferred script whose code is wrapped in the same phone check (scripts/export-mobile-touches.py),
     so the timing matches the preview on every browser and the desktop never runs or shows anything of it. --}}
@php($touches = \App\Support\Site\MobileTouches::files(request()->path()))
@foreach ($touches['css'] as $href)
<link rel="stylesheet" href="{{ $href }}" media="{{ \App\Support\Site\MobileTouches::MEDIA }}">
@endforeach
@foreach ($touches['js'] as $src)
<script defer src="{{ $src }}"></script>
@endforeach
