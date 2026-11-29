{{-- Desktop-only touches (App\Support\Site\DesktopTouches): the styles apply only under the wide-screen media query, and each
     script is a normal deferred script whose code is wrapped in the same check (scripts/export-desktop-touches.py), so phones
     never run or show anything of it. --}}
@php($touches = \App\Support\Site\DesktopTouches::files(request()->path()))
@foreach ($touches['css'] as $href)
<link rel="stylesheet" href="{{ $href }}" media="{{ \App\Support\Site\DesktopTouches::MEDIA }}">
@endforeach
@foreach ($touches['js'] as $src)
<script defer src="{{ $src }}"></script>
@endforeach
