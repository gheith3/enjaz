<?php

namespace Tests\Feature\Site;

use App\Models\Page;
use App\Support\Site\MobileTouches;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class MobileTouchesTest extends TestCase
{
    use RefreshDatabase;

    public function test_each_path_gets_common_first_then_its_own_folders(): void
    {
        $this->assertSame(['common', 'home'], MobileTouches::folders('/'));
        $this->assertSame(['common', 'achievements', 'achievers'], MobileTouches::folders('achievers'));
        $this->assertSame(['common', 'achiever'], MobileTouches::folders('achievers/some-one'));
        $this->assertSame(['common', 'word', 'university-pages', 'org-squ'], MobileTouches::folders('organizations/squ'));
        $this->assertSame(['common', 'organization-achievements'], MobileTouches::folders('organizations/mcsy/achievements'));
        $this->assertSame(['common', 'word', 'university-pages', 'organization-pages'], MobileTouches::folders('organizations/other'));
        $this->assertSame(['common', 'about'], MobileTouches::folders('about'));
        $this->assertSame(['common'], MobileTouches::folders('contact'));
    }

    public function test_every_mapped_folder_has_its_files(): void
    {
        foreach (['/', 'achievements', 'achievers', 'achievers/x', 'inspiring', 'awards/culture', 'awards/volunteer', 'awards/bilarab',
            'universities', 'organizations', 'organizations/squ', 'organizations/ministry-of-health', 'organizations/mcsy/achievements'] as $path) {
            foreach (MobileTouches::folders($path) as $folder) {
                $this->assertTrue(is_file(public_path('m/'.$folder.'/touches.css')) || is_file(public_path('m/'.$folder.'/touches.js')), $folder);
            }
        }
    }

    public function test_every_phone_script_runs_on_phones_only(): void
    {
        foreach (glob(public_path('m/*/touches.js')) as $file) {
            $this->assertStringStartsWith("/* phone only */ if (window.matchMedia && matchMedia('".MobileTouches::MEDIA."').matches) {", file_get_contents($file), $file);
        }
    }

    public function test_the_layout_links_the_styles_for_phones_only_and_writes_the_scripts_only_on_phones(): void
    {
        Page::syncFromConfig();

        $html = $this->get('/about')->assertOk()->getContent();

        $this->assertMatchesRegularExpression('#<link rel="stylesheet" href="/m/common/touches\.css\?v=\d+" media="\(max-width: 1099\.98px\)">#', $html);
        $this->assertMatchesRegularExpression('#<script defer src="/m/about/touches\.js\?v=\d+"></script>#', $html);
        $this->assertStringNotContainsString('/m/home/', $html);
    }
}
