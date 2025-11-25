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
        Schema::create('notifications', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('userId', 25);  // 通知先ユーザーID
            $table->enum('type', ['INFO', 'WARNING', 'ERROR', 'SUCCESS']);  // 通知タイプ
            $table->string('title', 255);  // タイトル
            $table->text('message');  // メッセージ
            $table->boolean('isRead')->default(false);  // 既読フラグ
            $table->string('link', 500)->nullable();  // リンクURL
            $table->timestamp('created_at')->nullable();
            $table->timestamp('readAt')->nullable();  // 既読日時

            // Indexes
            $table->index('userId');
            $table->index('isRead');
            $table->index('created_at');

            // Foreign keys
            $table->foreign('userId')->references('id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notifications');
    }
};
