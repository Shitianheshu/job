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
        Schema::create('budget_items', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('categoryId', 25);  // カテゴリID
            $table->string('name', 255);  // 項目名
            $table->decimal('budget', 15, 2);  // 予算額
            $table->decimal('actual', 15, 2)->default(0);  // 実績額
            $table->text('notes')->nullable();  // 備考
            $table->timestamps();

            // Indexes
            $table->index('categoryId');

            // Foreign keys
            $table->foreign('categoryId')->references('id')->on('budget_categories')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('budget_items');
    }
};
