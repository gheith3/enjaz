<?php

namespace App\Support\Site;

/**
 * Phone-only design touches, approved on the phone preview («تعديلات الموبايل فقط») and copied to public/m/<folder>/
 * touches.{css,js} by scripts/export-mobile-touches.py. Every page loads «common» and the folders of its path (first match
 * wins). The layout links the styles with the phone media query and adds the scripts on phones only
 * (components/site/mobile-touches.blade.php), so the desktop view never changes.
 */
class MobileTouches
{
    public const MEDIA = '(max-width: 1099.98px)';

    /** @var list<array{0: string, 1: list<string>}> */
    private const ROUTES = [
        ['#^/$#', ['home']],
        ['#^/achievements$#', ['achievements']],
        ['#^/achievers$#', ['achievements', 'achievers']],
        ['#^/achievers/[^/]+$#', ['achiever']],
        ['#^/inspiring$#', ['inspiring']],
        ['#^/about$#', ['about']],
        ['#^/awards/culture$#', ['word', 'award-culture']],
        ['#^/awards/volunteer$#', ['word', 'award-volunteer']],
        ['#^/awards/bilarab$#', ['word', 'award-bilarab']],
        ['#^/universities$#', ['universities']],
        ['#^/organizations$#', ['organizations']],
        ['#^/organizations/squ$#', ['word', 'university-pages', 'org-squ']],
        ['#^/organizations/utas$#', ['word', 'university-pages', 'org-utas']],
        ['#^/organizations/sohar$#', ['word', 'university-pages', 'org-sohar']],
        ['#^/organizations/unizwa$#', ['word', 'university-pages', 'org-unizwa']],
        ['#^/organizations/dhofar$#', ['word', 'university-pages', 'org-dhofar']],
        ['#^/organizations/ministry-of-information$#', ['word', 'organization-pages', 'org-ministry-of-information']],
        ['#^/organizations/ministry-of-health$#', ['word', 'organization-pages', 'org-ministry-of-health']],
        ['#^/organizations/oman-investment-authority$#', ['word', 'organization-pages', 'org-oman-investment-authority']],
        ['#^/organizations/(mcsy|ministry-heritage-tourism)/achievements$#', ['organization-achievements']],
        ['#^/organizations/mcsy$#', ['word', 'organization-pages', 'org-mcsy']],
        ['#^/organizations/ministry-heritage-tourism$#', ['word', 'organization-pages', 'org-ministry-heritage-tourism']],
        // Other institution and university pages: each script acts on its own page type only (.u-page / .op-page).
        ['#^/organizations/[^/]+$#', ['word', 'university-pages', 'organization-pages']],
    ];

    /**
     * The folders of a request path, «common» first.
     *
     * @return list<string>
     */
    public static function folders(string $path): array
    {
        $path = '/'.trim($path, '/');
        foreach (self::ROUTES as [$pattern, $folders]) {
            if (preg_match($pattern, $path)) {
                return ['common', ...$folders];
            }
        }

        return ['common'];
    }

    /**
     * The existing files of a path, versioned by their modification time.
     *
     * @return array{css: list<string>, js: list<string>}
     */
    public static function files(string $path): array
    {
        $files = ['css' => [], 'js' => []];
        foreach (self::folders($path) as $folder) {
            foreach (['css', 'js'] as $type) {
                $file = public_path('m/'.$folder.'/touches.'.$type);
                if (is_file($file)) {
                    $files[$type][] = '/m/'.$folder.'/touches.'.$type.'?v='.filemtime($file);
                }
            }
        }

        return $files;
    }
}
