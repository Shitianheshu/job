<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('budget_categories', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('constructionId', 25);  // 工事ID
            $table->enum('category', ['MATERIALS', 'LABOR', 'SUBCONTRACT', 'EXPENSES']);  // カテゴリ
            $table->decimal('budget', 15, 2);  // 予算額
            $table->decimal('actual', 15, 2)->default(0);  // 実績額
            $table->timestamps();

            // Unique constraint
            $table->unique(['constructionId', 'category']);  // 工事ごとに各カテゴリは1つのみ

            // Indexes
            $table->index('constructionId');

            // Foreign keys
            $table->foreign('constructionId')->references('id')->on('constructions')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('budget_categories');
    }
};
