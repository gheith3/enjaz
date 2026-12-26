<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/*
 * How much of a news item's date is shown (the full day, the month, or the year only), like the achievements: an
 * organization's achievement may be a figure of a whole year.
 */
return new class extends Migration
{
    public function up(): void
    {
        Schema::table('news', function (Blueprint $table) {
            $table->string('date_precision', 5)->default('day'); // year | month | day
        });
    }

    public function down(): void
    {
        Schema::table('news', function (Blueprint $table) {
            $table->dropColumn('date_precision');
        });
    }
};
