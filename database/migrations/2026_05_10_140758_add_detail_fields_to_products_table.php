<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->longText('long_description')->nullable()->after('description');
            $table->json('composition')->nullable()->after('long_description');
            $table->longText('usage')->nullable()->after('composition');
            $table->longText('warnings')->nullable()->after('usage');
        });
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn(['long_description', 'composition', 'usage', 'warnings']);
        });
    }
};
