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
        Schema::create('construction_types', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('code', 20)->unique();  // 工事種別コード
            $table->string('name', 255);  // 工事種別名
            $table->integer('standardDuration')->nullable();  // 標準工期（日数）
            $table->text('notes')->nullable();  // 備考
            $table->timestamps();

            // Indexes
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('construction_types');
    }
};
