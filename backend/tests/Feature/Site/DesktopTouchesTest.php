<?php

namespace Tests\Feature\Site;

use App\Models\Page;
use App\Support\Site\DesktopTouches;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DesktopTouchesTest extends TestCase
{
    use RefreshDatabase;

    public function test_each_path_gets_its_existing_desktop_files_common_first(): void
    {
        $files = DesktopTouches::files('organizations');

        $this->assertMatchesRegularExpression('#^/d/common/touches\.css\?v=\d+$#', $files['css'][0]);
        $this->assertContains(true, array_map(fn ($f) => str_starts_with($f, '/d/organizations/touches.js?v='), $files['js']));
        $this->assertSame([], array_filter([...$files['css'], ...$files['js']], fn ($f) => str_contains($f, '/d/home/')));
    }

    public function test_every_desktop_script_runs_on_wide_screens_only_and_uses_published_images(): void
    {
        $scripts = glob(public_path('d/*/touches.js'));
        $this->assertNotEmpty($scripts);
        foreach ($scripts as $file) {
            $this->assertStringStartsWith("/* desktop only */ if (window.matchMedia && matchMedia('".DesktopTouches::MEDIA."').matches) {", file_get_contents($file), $file);
        }
        foreach ([...$scripts, ...glob(public_path('d/*/touches.css'))] as $file) {
            $this->assertStringNotContainsString('/__t/', file_get_contents($file), $file);
            $this->assertStringNotContainsString('/__d/', file_get_contents($file), $file);
        }
    }

    public function test_the_home_page_decides_its_logo_intro_in_the_head_with_the_logo_embedded(): void
    {
        Page::syncFromConfig();

        $home = $this->get('/')->assertOk()->getContent();
        $head = substr($home, 0, strpos($home, '</head>'));
        $this->assertStringContainsString("classList.add('xd-intro')", $head);
        $this->assertStringContainsString('url("data:image/svg+xml;base64,', $head);

        $this->assertStringNotContainsString("classList.add('xd-intro')", $this->get('/about')->assertOk()->getContent());
    }

    public function test_the_layout_links_the_desktop_styles_for_wide_screens_only(): void
    {
        Page::syncFromConfig();

        $html = $this->get('/organizations')->assertOk()->getContent();

        $this->assertMatchesRegularExpression('#<link rel="stylesheet" href="/d/common/touches\.css\?v=\d+" media="\(min-width: 1100px\)">#', $html);
        $this->assertMatchesRegularExpression('#<script defer src="/d/organizations/touches\.js\?v=\d+"></script>#', $html);
        $this->assertMatchesRegularExpression('#<link rel="stylesheet" href="/m/common/touches\.css\?v=\d+" media="\(max-width: 1099\.98px\)">#', $html);
    }
}
