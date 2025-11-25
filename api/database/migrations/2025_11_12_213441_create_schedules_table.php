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
        Schema::create('schedules', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('constructionId', 25);  // 工事ID
            $table->string('name', 255);  // 工程名
            $table->text('description')->nullable();  // 説明
            $table->date('startDate');  // 開始日
            $table->date('endDate');  // 終了日
            $table->date('actualStartDate')->nullable();  // 実開始日
            $table->date('actualEndDate')->nullable();  // 実終了日
            $table->enum('status', ['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'DELAYED', 'CANCELED'])->default('NOT_STARTED');  // ステータス
            $table->integer('progress')->default(0);  // 進捗率（0-100）
            $table->string('assignedTo', 25)->nullable();  // 担当者ID
            $table->string('parentId', 25)->nullable();  // 親工程ID
            $table->integer('order');  // 順序
            $table->boolean('isDraft')->default(false);  // 下書きフラグ
            $table->timestamps();

            // Indexes
            $table->index('constructionId');
            $table->index('assignedTo');
            $table->index('parentId');
            $table->index('startDate');
            $table->index('status');

            // Foreign keys
            $table->foreign('constructionId')->references('id')->on('constructions')->onDelete('cascade');
            $table->foreign('assignedTo')->references('id')->on('employees')->onDelete('set null');
            $table->foreign('parentId')->references('id')->on('schedules')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('schedules');
    }
};
