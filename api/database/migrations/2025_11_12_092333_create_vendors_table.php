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
        Schema::create('vendors', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('code', 20)->unique();  // 取引先コード
            $table->string('name', 255);  // 取引先名
            $table->string('kana', 255)->nullable();  // フリガナ
            $table->enum('vendorType', ['SUBCONTRACTOR', 'SUPPLIER', 'BOTH']);  // 取引先種別
            $table->string('postalCode', 10)->nullable();  // 郵便番号
            $table->string('address', 500)->nullable();  // 住所
            $table->string('phone', 20)->nullable();  // 電話番号
            $table->string('email', 255)->nullable();  // メールアドレス
            $table->string('representative', 100)->nullable();  // 代表者名
            $table->string('contactPerson', 100)->nullable();  // 担当者名
            $table->decimal('creditLimit', 15, 2)->nullable();  // 与信限度額
            $table->string('paymentTerms', 255)->nullable();  // 支払条件
            $table->string('bankName', 100)->nullable();  // 銀行名
            $table->string('branchName', 100)->nullable();  // 支店名
            $table->string('accountType', 50)->nullable();  // 口座種別
            $table->string('accountNumber', 20)->nullable();  // 口座番号
            $table->text('notes')->nullable();  // 備考
            $table->timestamps();

            // Indexes
            $table->index('vendorType');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vendors');
    }
};
