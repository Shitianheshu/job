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
        Schema::create('milestones', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('constructionId', 25);  // 工事ID
            $table->string('name', 255);  // マイルストーン名
            $table->text('description')->nullable();  // 説明
            $table->date('targetDate');  // 目標日
            $table->date('actualDate')->nullable();  // 実績日
            $table->enum('status', ['PENDING', 'IN_PROGRESS', 'COMPLETED', 'DELAYED'])->default('PENDING');  // ステータス
            $table->integer('order');  // 順序
            $table->timestamps();

            // Indexes
            $table->index('constructionId');
            $table->index('targetDate');
            $table->index('status');

            // Foreign keys
            $table->foreign('constructionId')->references('id')->on('constructions')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('milestones');
    }
};
