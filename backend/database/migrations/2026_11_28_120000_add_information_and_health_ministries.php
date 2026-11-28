<?php

use App\Models\Organization;
use Illuminate\Database\Migrations\Migration;

/*
 * Two new ministry pages, approved on the phone preview («تعديلات الموبايل فقط», 2026-11-28): the Ministry of Information
 * and the Ministry of Health. Each gets its logo, about, card, the minister's word, and «المؤسسة في سطور» (numbers, vision
 * and mission, goals, path, the successive ministers with their photos and decrees) and its sources. Same type as the
 * Ministry of Heritage and Tourism, listed after it. Photos and logos come from database/data (leaders, letters, logos).
 * A ministry that already exists is left as it is, so dashboard edits are kept. Editable in /admin (المؤسسات).
 */
return new class extends Migration
{
    private const MINISTRIES = [
        'ministry-of-information' => [
            'name' => 'وزارة الإعلام',
            'logo' => 'ministry-of-information',
            'tagline' => 'تطوّر الأداء الإعلامي العُماني بما يعزّز مكانة سلطنة عُمان داخليًا وخارجيًا.',
            'website' => 'https://www.omaninfo.om/',
            'founded' => 1970,
            'areas' => ['الإعلام', 'الصحافة والنشر', 'الخدمات الإعلامية'],
            'about' => [
                'وزارة الإعلام مؤسسة رسمية تهدف إلى تطوير الأداء الإعلامي العُماني بما يعزّز مكانة سلطنة عُمان داخليًا وخارجيًا، من خلال تنظيم العمل الإعلامي والارتقاء بأداء الإعلاميين والالتزام بتقديم خدمات إعلامية ذات فعالية وكفاءة عالية.',
                'وتعود بداياتها إلى ديسمبر ١٩٧٠ حين أُنشئت أول وزارة للإعلام بمسمى وزارة الإعلام والشؤون الاجتماعية والعمل، ثم تعاقبت عليها المسميات حتى استقر مسمى «وزارة الإعلام» في مايو ١٩٨٢.',
            ],
            'stats' => [
                ['١٩٧٠', 'أول وزارة للإعلام'],
                ['١٩٨٢', 'استقرار مسمى «وزارة الإعلام»'],
                ['٣٩/٨٦', 'مرسوم إنشاء وكالة الأنباء العمانية'],
                ['٥', 'إذاعات: العامة، الشباب، القرآن الكريم، الكلاسيكية، الإنجليزية'],
            ],
            'direction' => [
                ['رؤية الوزارة', 'أداء تنافسي وخدمات ذكية', 'أداء تنافسي للإعلام العُماني وخدمات إعلامية ذكية.'],
                ['رسالة الوزارة', 'تطوير الأداء الإعلامي العُماني', 'تطوير الأداء الإعلامي العُماني بما يعزز من مكانة سلطنة عُمان داخليًا وخارجيًا من خلال تنظيم العمل الإعلامي والارتقاء بأداء الإعلاميين والالتزام بتقديم خدمات إعلامية ذات فعالية وكفاءة عالية.'],
            ],
            'goals' => [],
            'path' => [
                ['1970', 'وزارة الإعلام والشؤون الاجتماعية والعمل', null, 'أُنشئت أول وزارة للإعلام في ٧ ديسمبر ١٩٧٠، وتولاها الأديب والشاعر عبدالله بن محمد الطائي.'],
                ['1972', 'مديرية الإعلام', null, 'فُصلت الشؤون الاجتماعية والعمل عن الإعلام في ٥ مايو ١٩٧٢، وأُوكلت شؤون الإعلام إلى مديرية الإعلام ثم مديرية الإعلام والسياحة.'],
                ['1973', 'وزارة الإعلام والسياحة', null, 'أُنشئت في ١٧ نوفمبر ١٩٧٣، وتولاها صاحب السمو السيد فهد بن محمود آل سعيد.'],
                ['1974', 'وزارة الإعلام والثقافة', null, 'عُدّل المسمى في ٨ ديسمبر ١٩٧٤ من وزارة الإعلام والسياحة إلى وزارة الإعلام والثقافة.'],
                ['1979', 'وزارة الإعلام وشؤون الشباب', null, 'عُيّن معالي عبدالعزيز بن محمد الرواس وزيرًا للإعلام وشؤون الشباب في ٢٢ مايو ١٩٧٩.'],
                ['1982', 'وزارة الإعلام', null, 'عُدّل المسمى في ٢٣ مايو ١٩٨٢ إلى وزارة الإعلام، وأُلحق قطاع الشباب بوزارة التربية والتعليم وشؤون الشباب.'],
            ],
            'leaders' => [
                ['moi-abdullah-altaei', 'الأديب والشاعر', 'عبدالله بن محمد الطائي', 'وزير الإعلام والشؤون الاجتماعية والعمل', 1970, 1970, '١٩٧٠', null, null],
                ['moi-fahd-bin-mahmoud', 'صاحب السمو السيد', 'فهد بن محمود آل سعيد', 'وزير الإعلام والسياحة، ثم الإعلام والثقافة', 1973, 1979, null, null, null],
                ['abdulaziz-alrowas', 'معالي', 'عبدالعزيز بن محمد الرواس', 'وزير الإعلام وشؤون الشباب، ثم وزير الإعلام', 1979, 2001, null, null, null],
                ['moi-hamad-alrashdi', 'معالي', 'حمد بن محمد الراشدي', 'وزير الإعلام', 2001, 2012, null, null, null],
                ['moi-abdulmunim-alhasani', 'معالي الدكتور', 'عبدالمنعم بن منصور الحسني', 'وزير الإعلام', 2012, 2020, null, null, null],
                ['moi-abdullah-alharrasi', 'معالي الدكتور', 'عبدالله بن ناصر الحراصي', 'وزير الإعلام', 2020, null, null, null, null],
            ],
            'letter' => [
                'photo' => 'moi-abdullah-alharrasi-cutout',
                'title' => 'معالي الدكتور',
                'name' => 'عبدالله بن ناصر الحراصي',
                'role' => 'وزير الإعلام',
                'quote' => 'الإعلام العُماني ملتزم بمسؤولية الكلمة، ويضطلع بدوره في خدمة عُمان وتنميتها والحفاظ على هويتها',
                'body' => [
                    'أكّد معالي الدكتور عبدالله بن ناصر الحراصي، وزير الإعلام، أنّ سلطنة عُمان تستند في مسيرتها التنموية إلى تاريخ حضاري عريق وقيم راسخة أسهمت في بناء الدولة وصون وحدتها واستقرارها، مشيرًا إلى أنّ استحضار التاريخ يمدّ الحاضر بالدروس والعبر ويُعين على بناء المستقبل.',
                    'وشدّد على أنّ الإعلام العُماني ملتزم بمسؤولية الكلمة، ويضطلع بدوره في خدمة عُمان وتنميتها والحفاظ على هويتها، من خلال نشر الوعي بتاريخها، وصَون ذاكرة المجتمع، ونقل صورتها الحضارية إلى الخارج.',
                    'ولفت إلى أنّ مسؤولية الكلمة أصبحت مُضاعفة في ظل الانتشار الواسع لوسائل التواصل الاجتماعي، مشيرًا إلى أهمية تنظيم استخدامها ومواجهة خطاب الكراهية والإساءة إلى الرموز الوطنية والثقافات والمجتمعات.',
                    'ودعا الشباب العُماني إلى تطوير قدراتهم والاستفادة من الموارد العلمية والمعرفية والتقنية المتاحة، بما فيها أدوات الذكاء الاصطناعي ووسائل التواصل الحديثة، لبناء ذواتهم وصقل مهاراتهم والإسهام في خدمة وطنهم.',
                ],
                'source_text' => 'من حديث معالي الوزير لإذاعة سلطنة عُمان بمناسبة اليوم الوطني — العُمانية، ١٩ نوفمبر ٢٠٢٦',
                'source_url' => 'https://omaninfo.om/ar/topics/141/show/418636',
            ],
            'sources' => [
                ['وزارة الإعلام (سلطنة عمان) — ويكيبيديا، عن كتاب عُمان السنوي ٢٠٢٣', 'https://ar.wikipedia.org/wiki/%D9%88%D8%B2%D8%A7%D8%B1%D8%A9_%D8%A7%D9%84%D8%A5%D8%B9%D9%84%D8%A7%D9%85_(%D8%B9%D9%85%D8%A7%D9%86)'],
                ['الإعلام العماني.. ومضة مشرقة منذ بزوغ النهضة المباركة — جريدة عُمان', 'https://www.omandaily.om/print-article?articleId=26240'],
                ['صور الوزراء — ويكيبيديا، ووزارة الخارجية (fm.gov.om)، وعُمان أوبزيرفر', 'https://www.fm.gov.om/en/about-oman/government/ministers-profiles/'],
            ],
        ],
        'ministry-of-health' => [
            'name' => 'وزارة الصحة',
            'logo' => 'ministry-of-health',
            'tagline' => 'الجهة الرئيسية المسؤولة عن توفير الرعاية الصحية للسكان في سلطنة عُمان.',
            'website' => 'https://www.moh.gov.om/',
            'founded' => 1970,
            'areas' => ['الرعاية الصحية', 'الصحة العامة', 'التنظيم الصحي'],
            'about' => [
                'تُعدّ وزارة الصحة الجهةَ الرئيسية المسؤولة عن توفير الرعاية الصحية للسكان في سلطنة عُمان، وتعمل على الوصول بالحالة الصحية للمجتمع إلى أفضل مستوياتها، من خلال توفير رعاية صحية عالية الجودة في جميع مستوياتها.',
                'وتسترشد الوزارة بالسياسة الصحية الوطنية وشعارها «الصحة للجميع وبالجميع»، وتلتزم في جميع مرافقها وعملياتها بقيم المهنية والرحمة والجودة والنزاهة والشفافية والعدالة والتركيز على المريض.',
            ],
            'stats' => [
                ['١٩٧٠', 'أول وزير للصحة في أول حكومة'],
                ['١٩٩٢', 'أول سياسة صحية وطنية'],
                ['١٠/٢٠٢٤', 'مرسوم اختصاصات الوزارة وهيكلها التنظيمي'],
                ['٧', 'قيم تلتزم بها الوزارة في مرافقها'],
            ],
            'direction' => [
                ['رؤية الوزارة', 'عناية راقية وصحة مستدامة', 'مُجتمع يتمتع بعناية راقية وصحة مستدامة.'],
                ['رسالة الوزارة', 'رعاية صحية عالية الجودة', 'الوصول بالحالة الصحية للمجتمع إلى أفضل مستوياتها، من خلال توفير رعاية صحية عالية الجودة في جميع مستوياتها.'],
            ],
            'goals' => [
                'خفض معدلات الإصابة بالأمراض والحدّ من معدلات الوفيات',
                'ضمان جودة الرعاية الصحية المقدَّمة في جميع المستويات',
                'توجيه العناية الصحية إلى الفئات الأكثر هشاشة كالمسنين والأطفال والحوامل',
                'إعداد السياسات الصحية الوطنية في إطار السياسة العامة للدولة',
            ],
            'path' => [
                ['1970', 'وزارة الصحة', null, 'عُيّن الدكتور عاصم بن علي الجمالي وزيرًا للصحة في أول حكومة أُعلنت في ١٦ أغسطس ١٩٧٠.'],
                ['1991', 'الهيكل التنظيمي للوزارة', 'مرسوم ٢٣/٩١', 'اعتُمد الهيكل التنظيمي لوزارة الصحة، وواءمت الوزارة هيكلها مع الاستراتيجيات والأهداف التي تبلورت عام ١٩٩٠.'],
                ['1992', 'أول سياسة صحية وطنية', null, 'صدرت أول سياسة صحية وطنية، ثم توالت السياسات وشعارها «الصحة للجميع وبالجميع».'],
                ['2024', 'اختصاصات الوزارة وهيكلها', 'مرسوم ١٠/٢٠٢٤', 'حُدّدت اختصاصات وزارة الصحة واعتُمد هيكلها التنظيمي: الوزير يعاونه ثلاثة وكلاء للتخطيط والتنظيم الصحي، وللشؤون الصحية، وللشؤون الإدارية والمالية.'],
            ],
            'leaders' => [
                ['moh-asim-aljamali', 'الدكتور', 'عاصم بن علي بن محمد الجمالي', 'وزير الصحة', 1970, 1974, null, null, null],
                ['moh-mubarak-alkhadhuri', 'الدكتور', 'مبارك بن صالح الخضروي', 'وزير الصحة', 1974, 1989, null, null, null],
                ['moh-ali-bin-moosa', 'معالي الدكتور', 'علي بن محمد بن موسى', 'وزير الصحة', 1989, 2010, null, null, null],
                ['moh-ahmed-alsaidi', 'معالي الدكتور', 'أحمد بن محمد بن عبيد السعيدي', 'وزير الصحة', 2010, 2022, null, 'مرسوم ٢٢/٢٠١٠', 'https://qanoon.om/p/2010/rd2010022/'],
                ['moh-hilal-alsabti', 'معالي الدكتور', 'هلال بن علي بن هلال السبتي', 'وزير الصحة', 2022, null, null, 'مرسوم ٣٤/٢٠٢٢', 'https://qanoon.om/p/2022/rd2022034/'],
            ],
            'letter' => [
                'photo' => 'moh-hilal-alsabti-cutout',
                'title' => 'معالي الدكتور',
                'name' => 'هلال بن علي بن هلال السبتي',
                'role' => 'وزير الصحة',
                'quote' => 'في مسيرتنا تقودنا قيم الإنسانية، لقد اخترنا أن نحدث التغيير الحقيقي',
                'body' => [
                    'في مسيرتنا تقودنا قيم الإنسانية، لقد اخترنا أن نحدث التغيير الحقيقي؛ لأننا لسنا مجرد أصداء لصخبٍ عابر، نحن قوة إيجابية تصنع المستقبل ونعمل كفريق واحد لإحداث فارق ملموس في حياة الناس، ولا نقف متفرجين، بل نحنُ صنّاع التغيير في كل رقعة من بلادنا الغالية.',
                ],
                'source_text' => 'السيرة الذاتية لمعالي الوزير — الموقع الرسمي لوزارة الصحة',
                'source_url' => 'https://www.moh.gov.om/ar/%D8%B9%D9%86-%D8%A7%D9%84%D9%88%D8%B2%D8%A7%D8%B1%D8%A9/%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9-%D8%A7%D9%84%D8%B0%D8%A7%D8%AA%D9%8A%D8%A9-%D9%84%D9%85%D8%B9%D8%A7%D9%84%D9%8A-%D8%A7%D9%84%D9%88%D8%B2%D9%8A%D8%B1/',
            ],
            'sources' => [
                ['عن الوزارة — الموقع الرسمي لوزارة الصحة', 'https://www.moh.gov.om/ar/%D8%B9%D9%86-%D8%A7%D9%84%D9%88%D8%B2%D8%A7%D8%B1%D8%A9/%D8%B9%D9%86-%D8%A7%D9%84%D9%88%D8%B2%D8%A7%D8%B1%D8%A9/'],
                ['مرسوم سلطاني ١٠/٢٠٢٤ — قانون', 'https://qanoon.om/p/2024/rd2024010/'],
                ['مرسوم سلطاني ٢٢/٢٠١٠ بتعيين وزير للصحة — قانون', 'https://qanoon.om/p/2010/rd2010022/'],
                ['مرسوم سلطاني ٢٣/٩١ — قانون', 'https://qanoon.om/p/1991/rd1991023/'],
                ['بعد تغيير وزرائها: تعرف على الوزراء الذين مروا على الصحة — أثير (١٦ يونيو ٢٠٢٢)', 'https://www.atheer.om/archive/594260/'],
                ['مرسوم سلطاني ٣٤/٢٠٢٢ بإعادة تشكيل مجلس الوزراء — قانون', 'https://qanoon.om/p/2022/rd2022034/'],
                ['أول مجلس وزاري تأسس قبل ٥٥ عامًا — أثير', 'https://www.atheer.om/2025/08/16/101231/'],
            ],
        ],
    ];

    public function up(): void
    {
        // The ministries sit next to the Ministry of Heritage and Tourism (same type); an empty database has nothing to add to.
        $heritage = Organization::query()->where('slug', 'ministry-heritage-tourism')->first();
        if (! $heritage) {
            return;
        }

        $order = (int) $heritage->sort_order;
        foreach (self::MINISTRIES as $slug => $m) {
            $order++;
            if (Organization::withTrashed()->where('slug', $slug)->exists()) {
                continue;
            }
            $this->ministry($slug, $m, $heritage, $order);
        }
    }

    public function down(): void
    {
        // Data only; the dashboard owns these records afterwards.
    }

    /**
     * @param  array<string, mixed>  $m
     */
    private function ministry(string $slug, array $m, Organization $heritage, int $order): void
    {
        $o = Organization::query()->create([
            'slug' => $slug,
            'organization_type_id' => $heritage->organization_type_id,
            'sector' => $heritage->sector ?: 'gov',
            'name' => ['ar' => $m['name']],
            'tagline' => ['ar' => $m['tagline']],
            'about' => ['ar' => implode("\n\n", $m['about'])],
            'website' => $m['website'],
            'founded' => $m['founded'],
            'focus_areas' => array_map(fn (string $area) => ['ar' => $area], $m['areas']),
            'details' => [
                'direction' => array_map(fn (array $d) => ['label' => $d[0], 'title' => $d[1], 'text' => $d[2]], $m['direction']),
                'priorities' => $m['goals'],
            ],
            'is_published' => true,
            'published_at' => now(),
            'sort_order' => $order,
        ]);

        if (is_file($logo = database_path('data/logos/'.$m['logo'].'.webp'))) {
            $o->addMedia($logo)->preservingOriginal()->withCustomProperties(['alt' => 'شعار '.$m['name']])->toMediaCollection('logo');
        }

        foreach ($m['stats'] as $i => [$value, $label]) {
            $o->stats()->create(['value' => ['ar' => $value], 'label' => ['ar' => $label], 'sort_order' => $i]);
        }

        foreach ($m['path'] as $i => [$year, $title, $decree, $text]) {
            $o->milestones()->create(['year' => $year, 'title' => ['ar' => $title], 'text' => ['ar' => $text], 'decree' => $decree, 'sort_order' => $i]);
        }

        foreach ($m['leaders'] as $i => [$photo, $title, $name, $role, $from, $to, $period, $note, $noteUrl]) {
            $leader = $o->leaders()->create([
                'kind' => 'president', 'name' => ['ar' => $name], 'title' => ['ar' => $title], 'role' => ['ar' => $role],
                'from_year' => $from, 'to_year' => $to, 'is_current' => $to === null,
                'period' => $period ? ['ar' => $period] : null, 'note' => $note ? ['ar' => $note] : null, 'note_url' => $noteUrl,
                'sort_order' => $i,
            ]);
            if (is_file($file = database_path('data/leaders/'.$photo.'.webp'))) {
                $leader->addMedia($file)->preservingOriginal()
                    ->withCustomProperties(['alt' => $title.' '.$name, 'focal' => '50% 30%'])->toMediaCollection('photo');
            }
        }

        $l = $m['letter'];
        $letter = $o->letter()->create([
            'title' => ['ar' => $l['title']], 'name' => ['ar' => $l['name']], 'role' => ['ar' => $l['role']],
            'quote' => ['ar' => $l['quote']], 'body' => ['ar' => implode("\n\n", $l['body'])],
            'source_text' => $l['source_text'], 'source_url' => $l['source_url'],
            'photo_fit' => 'tall', 'is_published' => true,
        ]);
        if (is_file($file = database_path('data/letters/'.$l['photo'].'.webp'))) {
            $letter->addMedia($file)->preservingOriginal()
                ->withCustomProperties(['alt' => $l['title'].' '.$l['name']])->toMediaCollection('photo');
        }

        foreach ($m['sources'] as $i => [$title, $url]) {
            $o->sources()->create(['title' => ['ar' => $title], 'url' => $url, 'sort_order' => $i]);
        }
    }
};
