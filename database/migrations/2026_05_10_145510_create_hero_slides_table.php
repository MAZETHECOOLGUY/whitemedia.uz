<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('hero_slides', function (Blueprint $table) {
            $table->id();
            $table->string('product_slug')->nullable();
            $table->string('pill');
            $table->string('title_before')->nullable();
            $table->string('highlight1')->nullable();
            $table->string('middle')->nullable();
            $table->string('highlight2')->nullable();
            $table->string('title_after')->nullable();
            $table->text('description');
            $table->string('image')->nullable();
            $table->json('badges')->nullable();
            $table->string('cta_label')->default('Buyurtma berish');
            $table->unsignedInteger('sort')->default(0);
            $table->boolean('active')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hero_slides');
    }
};
