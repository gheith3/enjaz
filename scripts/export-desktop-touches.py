#!/usr/bin/env python3
"""Copies the approved desktop-only touches («تعديلات الكمبيوتر فقط», previewed with معاينة.mjs) into backend/public/d.

Each section folder's generated touches.{css,js} (built by «نقل من الهاتف.py») becomes public/d/<slug>/touches.{css,js}, with the
same slugs and routes as the phone touches (App\\Support\\Site\\MobileTouches::folders). Images are the phone folders' images,
published by export-mobile-touches.py to public/m/img. A section with several saved designs (DESIGNS) is published from its approved
design's folder, with that folder's own images in public/d/<slug>/img. The site loads these files on wide screens only
(resources/views/components/site/desktop-touches.blade.php), so the phone view never changes.
Run from the repo root after export-mobile-touches.py:  python3 scripts/export-desktop-touches.py
"""
import importlib.util
import os
import re
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'تعديلات الكمبيوتر فقط')
OUT = os.path.join(ROOT, 'backend', 'public', 'd')

_spec = importlib.util.spec_from_file_location('mobile_export', os.path.join(ROOT, 'scripts', 'export-mobile-touches.py'))
_mobile = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_mobile)
SLUGS, IMAGES = _mobile.SLUGS, _mobile.IMAGES

# Section => (folder of its approved design, the preview path its script gives its images).
DESIGNS = {'جهاز الاستثمار العُماني': ('تصميم ٣', "'/d3/' + encodeURIComponent('صور') + '/'")}

MEDIA = '(min-width: 1100px)'
GUARD_OPEN = "/* desktop only */ if (window.matchMedia && matchMedia('" + MEDIA + "').matches) {\n"
GUARD_CLOSE = '\n}\n'


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    count = 0
    for name, slug in SLUGS.items():
        design, preview_path = DESIGNS.get(name, ('', None))
        folder_src = os.path.join(SRC, name, design)
        for ext in ('css', 'js'):
            src = os.path.join(folder_src, 'touches.' + ext)
            if not os.path.isfile(src):
                continue
            text = open(src, encoding='utf-8').read()
            for folder, target in IMAGES.items():
                text = text.replace('/__t/' + folder + '/', '/m/' + target + '/')
            if preview_path:
                text = text.replace(preview_path, "'/d/" + slug + "/img/'")
            if re.search(r'/d\d/', text) or '/__t/' in text or '/__d/' in text:
                raise SystemExit('a preview-only path is left in ' + src)
            if ext == 'js':
                # A normal deferred script on every screen that runs only on wide screens: phones never execute it.
                text = GUARD_OPEN + text + GUARD_CLOSE
            os.makedirs(os.path.join(OUT, slug), exist_ok=True)
            open(os.path.join(OUT, slug, 'touches.' + ext), 'w', encoding='utf-8').write(text)
            count += 1
        if design:
            shutil.copytree(os.path.join(folder_src, 'صور'), os.path.join(OUT, slug, 'img'), ignore=shutil.ignore_patterns('.*'))
    print('done:', OUT, count, 'files')


if __name__ == '__main__':
    main()
