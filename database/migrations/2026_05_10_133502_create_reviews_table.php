<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->string('initials', 8);
            $table->string('name');
            $table->string('role')->nullable();
            $table->string('city')->nullable();
            $table->string('avatar_color')->default('#FFD2B8');
            $table->unsignedTinyInteger('stars')->default(5);
            $table->text('content');
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reviews');
    }
};
