<?php

namespace Tests\Feature\Site;

use App\Livewire\Site\OrganizationAchievements;
use App\Livewire\Site\OrganizationPeople;
use App\Livewire\Site\OrganizationsIndex;
use App\Livewire\Site\UniversitiesIndex;
use App\Models\Achievement;
use App\Models\Achiever;
use App\Models\News;
use App\Models\Organization;
use App\Models\OrganizationType;
use App\Models\Page;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Livewire\Livewire;
use Tests\TestCase;

class OrganizationPagesTest extends TestCase
{
    use RefreshDatabase;

    private OrganizationType $gov;

    private OrganizationType $academic;

    protected function setUp(): void
    {
        parent::setUp();
        Page::syncFromConfig();
        $this->gov = OrganizationType::factory()->template('institution')->create(['slug' => 'gov', 'name' => ['ar' => 'حكومي'], 'chip_label' => ['ar' => 'حكومية'], 'css_class' => 't-gov']);
        $this->academic = OrganizationType::factory()->template('university')->create(['slug' => 'academic', 'css_class' => 't-edu']);
    }

    public function test_organizations_list_groups_by_type_with_counters(): void
    {
        Organization::factory()->create(['organization_type_id' => $this->gov->id, 'name' => ['ar' => 'وزارة التراث']]);
        Organization::factory()->create(['organization_type_id' => $this->gov->id, 'name' => ['ar' => 'وزارة مسودة'], 'is_published' => false]);
        Organization::factory()->create(['organization_type_id' => $this->gov->id, 'name' => ['ar' => 'وزارة الثقافة'], 'is_featured' => true, 'tagline' => ['ar' => 'ترعى القطاعات']]);

        $this->get('/organizations')->assertOk()
            ->assertSee('وزارة التراث')->assertDontSee('وزارة مسودة')
            ->assertSee('data-count="2"', false)->assertSee('ترعى القطاعات')->assertSee('id="od-gov"', false)
            ->assertSee('class="oc s-gov"', false)->assertSee('ديوان المؤسسات');
    }

    public function test_organizations_search_and_type_filter(): void
    {
        Organization::factory()->create(['organization_type_id' => $this->gov->id, 'name' => ['ar' => 'وزارة التراث']]);
        Organization::factory()->create(['organization_type_id' => $this->academic->id, 'name' => ['ar' => 'جامعة نزوى']]);

        Livewire::test(OrganizationsIndex::class, ['sitePage' => Page::forKey('organizations')])
            ->set('q', 'التراث')->assertSee('وزارة التراث')->assertDontSee('جامعة نزوى')
            ->set('q', '')->call('setType', 'academic')->assertSee('جامعة نزوى')->assertDontSee('وزارة التراث');
    }

    public function test_universities_list_with_spotlight_and_linked_counts(): void
    {
        $squ = Organization::factory()->create(['organization_type_id' => $this->academic->id, 'academic_group' => 'uni', 'name' => ['ar' => 'جامعة السلطان قابوس'], 'about' => ['ar' => 'نبذة'], 'sort_order' => 1]);
        Organization::factory()->create(['organization_type_id' => $this->academic->id, 'academic_group' => 'college', 'name' => ['ar' => 'كلية مسقط'], 'city' => ['ar' => 'مسقط']]);
        $staff = Achiever::factory()->create();
        $squ->achievers()->attach($staff, ['kind' => 'staff']);
        Achievement::factory()->count(2)->create()->each(fn ($a) => $a->achievers()->attach($staff));

        $this->get('/universities')->assertOk()->assertSee('class="u-spot"', false)->assertSee('منتسب منجز')->assertSee('إنجازان لمنتسبيها');

        Livewire::test(UniversitiesIndex::class, ['sitePage' => Page::forKey('universities')])
            ->call('setGroup', 'college')->assertSee('كلية مسقط')->assertDontSee('u-spot')
            ->call('setGroup', '')->set('q', 'مسقط')->assertSee('كلية مسقط')->assertDontSee('جامعة السلطان قابوس');
    }

    public function test_university_word_uses_the_window_with_quote_highlight_and_signature(): void
    {
        $uni = Organization::factory()->create(['organization_type_id' => $this->academic->id, 'academic_group' => 'uni', 'name' => ['ar' => 'جامعة الاختبار']]);
        $letter = $uni->letter()->create([
            'title' => ['ar' => 'الدكتور'], 'name' => ['ar' => 'سالم بن علي'], 'role' => ['ar' => 'رئيس الجامعة'], 'is_published' => true,
            'body' => ['ar' => "فقرة أولى.\n\nنؤمن بأن المعرفة طريق المستقبل لكل طالب."],
            'quote' => ['ar' => '…نؤمن بأن *المعرفة طريق المستقبل* لكل طالب.'],
        ]);
        $letter->addMediaFromBase64('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=')
            ->usingFileName('leader.png')->toMediaCollection('photo');

        $this->get($uni->url())->assertOk()
            ->assertSee('data-word-window', false)->assertDontSee('official-feature d5', false)
            ->assertSee('<mark>المعرفة طريق المستقبل</mark>', false)
            ->assertSee('<span class="ww-hl">نؤمن بأن المعرفة طريق المستقبل لكل طالب.</span>', false)
            ->assertSee('مع خالص التقدير')->assertSee('مدة القراءة');
    }

    public function test_university_of_technology_card_comes_right_under_the_spotlight(): void
    {
        Organization::factory()->create(['organization_type_id' => $this->academic->id, 'academic_group' => 'uni', 'name' => ['ar' => 'جامعة السلطان قابوس'], 'about' => ['ar' => 'نبذة'], 'sort_order' => 1]);
        Organization::factory()->create(['organization_type_id' => $this->academic->id, 'academic_group' => 'uni', 'name' => ['ar' => 'جامعة نزوى'], 'sort_order' => 2]);
        Organization::factory()->create(['organization_type_id' => $this->academic->id, 'academic_group' => 'tech', 'name' => ['ar' => 'جامعة التقنية والعلوم التطبيقية'], 'sort_order' => 3]);

        $this->get('/universities')->assertOk()
            ->assertSeeInOrder(['class="u-spot"', 'class="u-tech"', 'جامعة نزوى'], false)
            ->assertDontSee('<section class="u-group" data-g="tech">', false);

        Livewire::test(UniversitiesIndex::class, ['sitePage' => Page::forKey('universities')])
            ->call('setGroup', 'tech')->assertSee('جامعة التقنية والعلوم التطبيقية')->assertDontSee('u-spot');
    }

    public function test_institution_page_shows_its_achievements_news_details_letter_and_others(): void
    {
        $ministry = Organization::factory()->create(['organization_type_id' => $this->gov->id, 'name' => ['ar' => 'وزارة الثقافة'], 'focus_areas' => [['ar' => 'الشباب']],
            'about' => ['ar' => 'نبذة الوزارة'], 'founded' => 2020, 'hq' => ['ar' => 'مسقط']]);
        Organization::factory()->create(['organization_type_id' => $this->gov->id, 'name' => ['ar' => 'وزارة أخرى']]);
        News::factory()->create(['organization_id' => $ministry->id, 'title' => ['ar' => 'خبر منشور'], 'happened_at' => '2024-05-23']);
        News::factory()->create(['organization_id' => $ministry->id, 'title' => ['ar' => 'خبر مسودة'], 'is_published' => false]);
        $ministry->letter()->create(['name' => ['ar' => 'الوزير'], 'role' => ['ar' => 'وزير'], 'body' => ['ar' => "فقرة أولى\n\nفقرة ثانية"], 'is_published' => true]);
        // An achievement linked to the ministry itself, and one of a person linked to it: both show on its page.
        $own = Achievement::factory()->create(['title' => ['ar' => 'تكريم الوزارة للشباب'], 'achieved_at' => '2023-01-10']);
        $own->organizations()->attach($ministry);
        $member = Achiever::factory()->create(['name' => ['ar' => 'منجز من الوزارة']]);
        $member->organizations()->attach($ministry, ['kind' => 'staff']);
        Achievement::factory()->create(['title' => ['ar' => 'ذهبية المنتسب'], 'achieved_at' => '2025-03-01'])->achievers()->attach($member);
        Achievement::factory()->create(['title' => ['ar' => 'إنجاز غير مرتبط']]);

        $this->get($ministry->url())->assertOk()
            ->assertSee('الشباب')->assertSee('نبذة الوزارة')->assertSee('خبر منشور')->assertDontSee('خبر مسودة')
            ->assertSee('٢٣ مايو')->assertSee('فقرة ثانية')->assertSee('وزارة أخرى')
            ->assertSee('تكريم الوزارة للشباب')->assertSee('ذهبية المنتسب')->assertDontSee('إنجاز غير مرتبط')
            ->assertSee('منجز من الوزارة')->assertSee('بطاقة المؤسسة')->assertSee('٢٠٢٠')->assertSee('مسقط')
            ->assertSeeInOrder(['ذهبية المنتسب', 'خبر منشور', 'تكريم الوزارة للشباب']);
        $this->get(route('organizations.achievements', $ministry))->assertOk()
            ->assertSee('خبر منشور')->assertSee('تكريم الوزارة للشباب')->assertSee('ذهبية المنتسب');
    }

    public function test_news_of_kind_achievement_count_as_achievements_with_their_own_date_precision_and_order(): void
    {
        $authority = Organization::factory()->create(['organization_type_id' => $this->gov->id, 'name' => ['ar' => 'جهاز الاختبار']]);
        $year = ['organization_id' => $authority->id, 'kind' => 'achievement', 'tag' => ['ar' => 'إنجاز'], 'happened_at' => '2025-12-31', 'date_precision' => 'year'];
        News::factory()->create([...$year, 'title' => ['ar' => 'الثاني في السنة'], 'sort_order' => 2]);
        News::factory()->create([...$year, 'title' => ['ar' => 'الأول في السنة'], 'sort_order' => 1]);
        $news = News::factory()->create(['organization_id' => $authority->id, 'title' => ['ar' => 'خبر بيومه'], 'happened_at' => '2026-02-03']);

        foreach ([$authority->url(), route('organizations.achievements', $authority)] as $url) {
            $this->get($url)->assertOk()
                ->assertSeeInOrder(['خبر بيومه', 'الأول في السنة', 'الثاني في السنة'])
                ->assertSee('<span class="op-pill k-achievement">إنجاز</span>', false)->assertSee('<span class="op-pill k-news">خبر</span>', false)
                ->assertSee('٣ فبراير ٢٠٢٦')->assertSee('٢٠٢٥')->assertDontSee('ديسمبر');
        }
        // «المزيد» at the end of a news page keeps the same order.
        $this->get($news->url())->assertOk()->assertSeeInOrder(['خبر بيومه', 'الأول في السنة', 'الثاني في السنة']);
    }

    public function test_institution_story_shows_vision_priorities_decrees_and_the_word_photo_fit(): void
    {
        $ministry = Organization::factory()->create(['organization_type_id' => $this->gov->id, 'name' => ['ar' => 'وزارة التراث والسياحة'], 'founded' => 2020,
            'details' => ['founded_label' => 'المسمى الحالي', 'direction' => [['label' => 'رؤية الوزارة', 'title' => 'تراثٌ مصان', 'text' => 'نص الرؤية']],
                'priorities' => ['صون التراث'], 'heads_note' => 'تتزامن بعض الفترات']]);
        $ministry->milestones()->create(['year' => '2002', 'title' => ['ar' => 'وزارة التراث والثقافة'], 'decree' => 'مرسوما ١٠ و١١/٢٠٠٢', 'sort_order' => 0]);
        $ministry->leaders()->create(['kind' => 'president', 'name' => ['ar' => 'محسن الشيخ'], 'from_year' => 2011, 'to_year' => 2011,
            'period' => ['ar' => '٢٦ فبراير – ٧ مارس ٢٠١١'], 'note' => ['ar' => 'مرسوم ١٣/٢٠١١'], 'note_url' => 'https://qanoon.om/p/2011/rd2011013/']);
        $ministry->letter()->create(['name' => ['ar' => 'الوزير'], 'body' => ['ar' => 'كلمة الوزير'], 'photo_fit' => 'tall', 'is_published' => true]);

        $this->get($ministry->url())->assertOk()
            ->assertSee('المسمى الحالي')->assertDontSee('تأسست عام')
            ->assertSee('class="op-direction"', false)->assertSee('تراثٌ مصان')->assertSee('أولويات العمل')->assertSee('صون التراث')
            ->assertSee('مرسوما ١٠ و١١/٢٠٠٢')->assertSee('تتزامن بعض الفترات')->assertSee('٢٦ فبراير – ٧ مارس ٢٠١١')
            ->assertSee('href="https://qanoon.om/p/2011/rd2011013/"', false)->assertSee('data-fit="tall"', false)->assertSee('كلمة الوزير');
    }

    public function test_institution_without_achievements_invites_to_share_one_and_uses_a_crest_without_logo(): void
    {
        $army = Organization::factory()->create(['organization_type_id' => $this->gov->id, 'name' => ['ar' => 'الجيش']]);

        $this->get($army->url())->assertOk()->assertSee('لم يُوثَّق بعدُ إنجازٌ لهذه المؤسسة')->assertSee('class="emb-crest"', false);
        $this->get(route('organizations.achievements', $army))->assertOk()->assertSee('شاركنا إنجازًا');
    }

    public function test_news_page_and_draft_visibility(): void
    {
        $org = Organization::factory()->create(['organization_type_id' => $this->gov->id, 'name' => ['ar' => 'وزارة الثقافة']]);
        $news = News::factory()->create(['organization_id' => $org->id, 'title' => ['ar' => 'مذكرة تفاهم'], 'facts' => [['label' => ['ar' => 'التصنيف'], 'value' => ['ar' => 'إنجاز']]]]);
        $draft = News::factory()->create(['organization_id' => $org->id, 'is_published' => false]);

        $this->get($news->url())->assertOk()->assertSee('مذكرة تفاهم')->assertSee('صادر عن')->assertSee('التصنيف');
        $this->get($draft->url())->assertNotFound();
        $this->get('/organizations/'.Organization::factory()->create(['organization_type_id' => $this->gov->id, 'is_published' => false])->slug)->assertNotFound();
    }

    public function test_university_page_and_its_achievements_and_people_pages(): void
    {
        $squ = Organization::factory()->create(['organization_type_id' => $this->academic->id, 'academic_group' => 'uni', 'name' => ['ar' => 'جامعة السلطان قابوس'],
            'about' => ['ar' => 'أول جامعة'], 'rankings' => [['year' => 2025, 'rank' => 362], ['year' => 2026, 'rank' => 334]]]);
        $squ->leaders()->create(['kind' => 'president', 'name' => ['ar' => 'الرئيس المؤسس'], 'from_year' => 1986, 'to_year' => 1997, 'sort_order' => 1]);
        $squ->leaders()->create(['kind' => 'president', 'name' => ['ar' => 'الرئيس الحالي'], 'from_year' => 2020, 'is_current' => true, 'sort_order' => 2]);
        $squ->units()->create(['kind' => 'college', 'year' => 1986, 'name' => ['ar' => 'كلية الهندسة']]);
        $staff = Achiever::factory()->create(['name' => ['ar' => 'د. جوخة'], 'gender' => 'f']);
        $student = Achiever::factory()->create(['name' => ['ar' => 'طالب منجز'], 'gender' => 'm']);
        $squ->achievers()->attach($staff, ['kind' => 'staff']);
        $squ->achievers()->attach($student, ['kind' => 'student']);
        Achievement::factory()->create(['title' => ['ar' => 'جائزة الأدب']])->achievers()->attach($staff);
        Achievement::factory()->create(['title' => ['ar' => 'ميدالية الطالب']])->achievers()->attach($student);
        Achievement::factory()->create(['title' => ['ar' => 'اعتماد الجامعة']])->organizations()->attach($squ);

        $this->get($squ->url())->assertOk()->assertSee('أول جامعة')->assertSee('الرئيس المؤسس')->assertSee('كلية الهندسة')
            ->assertSee('▲ 28')->assertSee('جائزة الأدب')->assertSee('د. جوخة')->assertSee(route('organizations.people', $squ));
        $this->get(route('organizations.achievements', $squ))->assertOk()->assertSee('اعتماد الجامعة');
        $this->get(route('organizations.people', $squ))->assertOk()->assertSee('طالب منجز');

        Livewire::test(OrganizationAchievements::class, ['organization' => $squ])
            ->call('setType', 'staff')->assertSee('جائزة الأدب')->assertDontSee('ميدالية الطالب')
            ->call('setType', '')->call('toggleGender', 'm')->assertSee('ميدالية الطالب')->assertDontSee('جائزة الأدب');
        Livewire::test(OrganizationPeople::class, ['organization' => $squ])
            ->call('setKind', 'student')->assertSee('طالب منجز')->assertDontSee('د. جوخة');
    }

    public function test_federation_page(): void
    {
        $sports = OrganizationType::factory()->template('federation')->create(['slug' => 'sports']);
        $fed = Organization::factory()->create(['organization_type_id' => $sports->id, 'name' => ['ar' => 'الاتحاد العماني لكرة القدم'], 'about' => ['ar' => 'نبذة الاتحاد'],
            'founded' => 1978, 'memberships' => [['name' => ['ar' => 'الاتحاد الدولي'], 'year' => 1980]]]);
        $fed->leaders()->create(['kind' => 'president', 'name' => ['ar' => 'رئيس الاتحاد'], 'from_year' => 2019, 'is_current' => true]);
        $fed->milestones()->create(['year' => '2009', 'title' => ['ar' => 'بطل كأس الخليج']]);
        $player = Achiever::factory()->create(['name' => ['ar' => 'علي الحبسي']]);
        $fed->achievers()->attach($player, ['kind' => 'member']);
        Achievement::factory()->create(['title' => ['ar' => 'أفضل حارس']])->achievers()->attach($player);

        $this->get($fed->url())->assertOk()->assertSee('نبذة الاتحاد')->assertSee('الاتحاد الدولي')->assertSee('رئيس الاتحاد')
            ->assertSee('بطل كأس الخليج')->assertSee('أفضل حارس')->assertSee('علي الحبسي');
        $this->get(route('organizations.achievements', $fed))->assertOk()->assertSee('أفضل حارس');
        $this->get(route('organizations.people', $fed))->assertOk()->assertSee('علي الحبسي');
    }
}
