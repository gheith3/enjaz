<?php

namespace Tests\Feature\Site;

use App\Models\News;
use App\Models\Organization;
use App\Models\OrganizationType;
use App\Models\Page;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

/**
 * The page of the Oman Investment Authority as its data migration adds it to a site that already has the ministries.
 */
class InvestmentAuthorityPageTest extends TestCase
{
    use RefreshDatabase;

    private const SLUG = 'oman-investment-authority';

    protected function setUp(): void
    {
        parent::setUp();
        Storage::fake('media_test');
        Page::syncFromConfig();
    }

    private function addAuthority(): ?Organization
    {
        (require database_path('migrations/2026_12_27_100100_add_oman_investment_authority.php'))->up();

        return Organization::query()->where('slug', self::SLUG)->first();
    }

    private function heritageMinistry(): Organization
    {
        $gov = OrganizationType::factory()->template('institution')->create(['slug' => 'gov', 'name' => ['ar' => 'حكومي'], 'css_class' => 't-gov']);

        return Organization::factory()->create(['slug' => 'ministry-heritage-tourism', 'organization_type_id' => $gov->id, 'name' => ['ar' => 'وزارة التراث والسياحة'], 'sort_order' => 2]);
    }

    public function test_a_database_without_the_ministries_is_left_alone(): void
    {
        $this->assertNull($this->addAuthority());
        $this->assertSame(0, News::query()->count());
    }

    public function test_the_page_tells_its_founding_word_numbers_and_achievements_with_their_sources(): void
    {
        $heritage = $this->heritageMinistry();
        $authority = $this->addAuthority();

        $this->assertSame([$heritage->organization_type_id, 3], [$authority->organization_type_id, $authority->sort_order]);
        $this->assertNotNull($authority->getFirstMedia('logo'));
        $this->assertNotNull($authority->letter->getFirstMedia('photo'));

        $this->get('/organizations/'.self::SLUG)->assertOk()
            ->assertSee('جهاز الاستثمار العُماني')->assertSee('الذراع الاستثماري لحكومة سلطنة عُمان')
            // How it was founded: the three bodies, then the decree.
            ->assertSeeInOrder(['صندوق الاحتياطي العام للدولة', 'الصندوق العُماني للاستثمار', 'المديرية العامة للاستثمارات', 'مرسوم ٦١/٢٠٢٠'])
            // The president's word, first and last paragraph.
            ->assertSee('عبدالسلام بن محمد المرشدي')->assertSee('data-fit="tall"', false)
            ->assertSeeInOrder(['انطلاقًا من دور جهاز الاستثمار العُماني منذ تأسيسه', 'وقد تحقّق ذلك بفضل ما حظي به الجهاز'])
            ->assertSee('٢٢٫٩ مليار')->assertSee('محفظة الأجيال')->assertSee('١٦٠٠ مليون ريال')
            ->assertSee('أعلى أرباح في تاريخ الجهاز: ٢٫٩ مليار ريال')->assertSee('k-achievement', false)->assertSee(route('organizations.achievements', $authority))
            ->assertSee('href="https://qanoon.om/p/2020/rd2020061/"', false);
        $this->get('/organizations')->assertOk()->assertSee('جهاز الاستثمار العُماني');
    }

    public function test_each_achievement_has_its_own_page_photo_and_source(): void
    {
        $this->heritageMinistry();
        $achievements = $this->addAuthority()->news()->with('media')->get();

        $this->assertCount(10, $achievements);
        foreach ($achievements as $achievement) {
            $this->assertNotNull($achievement->getFirstMedia('cover'), $achievement->slug);
            $this->get($achievement->url())->assertOk()->assertSee($achievement->title)->assertSee('صادر عن')->assertSee('المصدر: <a href="https://', false);
        }
        $all = $this->get(route('organizations.achievements', self::SLUG))->assertOk();
        $achievements->each(fn (News $achievement) => $all->assertSee($achievement->title));
        // A figure of the whole year shows the year only.
        $this->assertSame('٢٠٢٥', $achievements->firstWhere('slug', 'oia-jobs-2025')->dateLabel());
    }

    public function test_running_it_again_keeps_the_dashboard_edits(): void
    {
        $this->heritageMinistry();
        $this->addAuthority()->update(['tagline' => ['ar' => 'سطر عدّله المحرر']]);
        News::query()->where('slug', 'oia-jobs-2025')->first()->delete();

        $this->assertSame('سطر عدّله المحرر', $this->addAuthority()->tagline);
        $this->assertSame(9, News::query()->count());
    }
}
