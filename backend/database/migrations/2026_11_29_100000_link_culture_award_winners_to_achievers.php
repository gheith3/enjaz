<?php

use App\Models\Achiever;
use App\Models\AwardWinner;
use Illuminate\Database\Migrations\Migration;

/*
 * Phone review 1 (2026-11-29): culture award winners who have an achiever profile open it from their medal
 * («ملف المنجز»), like Jokha Al-Harthi and Saif Al-Rahbi. Only winners without a linked achiever are touched.
 */
return new class extends Migration
{
    private const LINKS = [
        'عماد بن محسن الشنفري' => 'emad-alshanfari',
        'د. محسن بن حمود الكندي' => 'mohsin-alkindi',
        'محمود بن محمد الرحبي' => 'mahmoud-alrahbi',
    ];

    public function up(): void
    {
        foreach (self::LINKS as $name => $slug) {
            $achiever = Achiever::query()->where('slug', $slug)->first();
            if (! $achiever) {
                continue;
            }
            AwardWinner::query()->whereNull('achiever_id')->where('name->ar', $name)->update(['achiever_id' => $achiever->id]);
        }
    }

    public function down(): void
    {
        // Data only; the dashboard owns these links afterwards.
    }
};
