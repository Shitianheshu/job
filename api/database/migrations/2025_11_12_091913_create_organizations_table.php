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
        Schema::create('organizations', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('code', 20)->unique();  // 組織コード
            $table->string('name', 255);  // 組織名
            $table->enum('type', ['HEAD_OFFICE', 'BRANCH', 'SALES_OFFICE']);  // 組織種別
            $table->string('postalCode', 10)->nullable();  // 郵便番号
            $table->string('address', 500)->nullable();  // 住所
            $table->string('phone', 20)->nullable();  // 電話番号
            $table->string('representativeName', 100)->nullable();  // 代表者名
            $table->date('establishedDate')->nullable();  // 設立日
            $table->text('notes')->nullable();  // 備考
            $table->timestamps();

            // Indexes
            $table->index('type');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('organizations');
    }
};
