#!/usr/bin/env python3
"""Copies the approved phone-only touches («تعديلات الموبايل فقط», previewed with معاينة.mjs) into backend/public/m.

Each section folder becomes public/m/<slug>/touches.{css,js}; its images go to public/m/img/<group>/. Preview-only option
switches (?x-oopt, ?x-vopt) are turned off. The site loads these files on phones only (resources/views/components/site/
mobile-touches.blade.php). Run from the repo root after changing the folder:  python3 scripts/export-mobile-touches.py
"""
import os
import re
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'تعديلات الموبايل فقط')
OUT = os.path.join(ROOT, 'backend', 'public', 'm')

SLUGS = {
    'عام': 'common', 'الرئيسية': 'home', 'الإنجازات': 'achievements', 'المنجزون': 'achievers', 'صفحة المنجز': 'achiever',
    'ملهمون من عمان': 'inspiring', 'من نحن': 'about', 'كلمة الرئيس والمسؤول (مشترك)': 'word', 'جائزة السلطان قابوس للثقافة': 'award-culture',
    'جائزة السلطان قابوس للعمل التطوعي': 'award-volunteer', 'جائزة بلعرب': 'award-bilarab', 'الجامعات': 'universities',
    'المؤسسات': 'organizations', 'صفحات الجامعات (مشترك)': 'university-pages', 'صفحات المؤسسات (مشترك)': 'organization-pages',
    'جامعة السلطان قابوس': 'org-squ', 'جامعة التقنية والعلوم التطبيقية': 'org-utas', 'جامعة صحار': 'org-sohar',
    'جامعة نزوى': 'org-unizwa', 'جامعة ظفار': 'org-dhofar', 'وزارة الإعلام': 'org-ministry-of-information',
    'وزارة الصحة': 'org-ministry-of-health', 'صفحة إنجازات المؤسسة': 'organization-achievements',
    'جهاز الاستثمار العُماني': 'org-oman-investment-authority',
    'وزارة الثقافة والرياضة والشباب': 'org-mcsy', 'وزارة التراث والسياحة': 'org-ministry-heritage-tourism',
}
# Published for the desktop only: their phone folder is a draft that stays out of public/m.
DESKTOP_ONLY = {'org-oman-investment-authority'}
IMAGES = {'المؤسسات/صور': 'img/organizations', 'الجامعات/صور': 'img/universities'}

MEDIA = '(max-width: 1099.98px)'
GUARD_OPEN = "/* phone only */ if (window.matchMedia && matchMedia('" + MEDIA + "').matches) {\n"
GUARD_CLOSE = '\n}\n'

# Preview-only switches: the approved design only.
OFF = [
    (r"location\.search\.match\(/\[\?&\]x-oopt=\(\[123\]\)/\)", "''.match(/x/)"),
    (r"new URLSearchParams\(location\.search\)\.get\('x-vopt'\)", "0"),
]


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    for name, slug in SLUGS.items():
        if slug in DESKTOP_ONLY:
            continue
        for ext in ('css', 'js'):
            src = os.path.join(SRC, name, 'touches.' + ext)
            if not os.path.isfile(src):
                continue
            text = open(src, encoding='utf-8').read()
            for folder, target in IMAGES.items():
                text = text.replace('/__t/' + folder + '/', '/m/' + target + '/')
            for pattern, repl in OFF:
                text = re.sub(pattern, repl, text)
            if '/__t/' in text:
                raise SystemExit('an image path is left in ' + src)
            if ext == 'js':
                # Loaded as a normal deferred script on every screen (same timing as the preview on every browser),
                # and runs only on phones: the desktop never executes a line of it.
                text = GUARD_OPEN + text + GUARD_CLOSE
            os.makedirs(os.path.join(OUT, slug), exist_ok=True)
            open(os.path.join(OUT, slug, 'touches.' + ext), 'w', encoding='utf-8').write(text)
    for folder, target in IMAGES.items():
        src = os.path.join(SRC, folder)
        dst = os.path.join(OUT, target)
        os.makedirs(dst, exist_ok=True)
        for f in sorted(os.listdir(src)):
            if f.lower().endswith(('.png', '.jpg', '.jpeg', '.svg', '.webp')) and not f.endswith('.svg.png'):
                shutil.copy2(os.path.join(src, f), os.path.join(dst, f))
    print('done:', OUT)


if __name__ == '__main__':
    main()
