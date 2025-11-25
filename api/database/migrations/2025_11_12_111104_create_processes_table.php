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
        Schema::create('processes', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('constructionTypeId', 25)->nullable();  // 工事種別ID
            $table->string('code', 20);  // 工程コード
            $table->string('name', 255);  // 工程名
            $table->integer('order');  // 工程順序
            $table->integer('standardDuration')->nullable();  // 標準日数
            $table->text('notes')->nullable();  // 備考
            $table->timestamps();

            // Indexes
            $table->index('constructionTypeId');
            $table->index('order');
            $table->index('created_at');

            // Foreign keys
            $table->foreign('constructionTypeId')->references('id')->on('construction_types')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('processes');
    }
};
