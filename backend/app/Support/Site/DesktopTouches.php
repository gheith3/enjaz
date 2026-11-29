<?php

namespace App\Support\Site;

/**
 * Desktop-only design touches, approved on the desktop preview («تعديلات الكمبيوتر فقط») and copied to public/d/<folder>/
 * touches.{css,js} by scripts/export-desktop-touches.py. Same folders per path as the phone touches (MobileTouches::folders).
 * The layout links the styles with the wide-screen media query and each script runs on wide screens only
 * (components/site/desktop-touches.blade.php), so the phone view never changes.
 */
class DesktopTouches
{
    public const MEDIA = '(min-width: 1100px)';

    /**
     * The existing files of a path, versioned by their modification time.
     *
     * @return array{css: list<string>, js: list<string>}
     */
    public static function files(string $path): array
    {
        $files = ['css' => [], 'js' => []];
        foreach (MobileTouches::folders($path) as $folder) {
            foreach (['css', 'js'] as $type) {
                $file = public_path('d/'.$folder.'/touches.'.$type);
                if (is_file($file)) {
                    $files[$type][] = '/d/'.$folder.'/touches.'.$type.'?v='.filemtime($file);
                }
            }
        }

        return $files;
    }
}
