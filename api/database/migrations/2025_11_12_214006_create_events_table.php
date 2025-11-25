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
        Schema::create('events', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('customerId', 25);  // 顧客ID
            $table->enum('type', ['MEETING', 'PHONE_CALL', 'EMAIL', 'SITE_VISIT', 'OTHER']);  // イベントタイプ
            $table->string('title', 255);  // タイトル
            $table->text('description')->nullable();  // 説明
            $table->dateTime('eventDate');  // イベント日時
            $table->string('location', 500)->nullable();  // 場所
            $table->text('notes')->nullable();  // 備考
            $table->timestamps();

            // Indexes
            $table->index('customerId');
            $table->index('eventDate');
            $table->index('type');

            // Foreign keys
            $table->foreign('customerId')->references('id')->on('customers')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('events');
    }
};
