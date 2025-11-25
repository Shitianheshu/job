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
        // 工事テーブル - 予算と実績
        Schema::table('constructions', function (Blueprint $table) {
            $table->decimal('budget', 15, 0)->nullable()->change();
            $table->decimal('spent', 15, 0)->nullable()->change();
        });

        // 予算カテゴリテーブル - 予算と実績
        Schema::table('budget_categories', function (Blueprint $table) {
            $table->decimal('budget', 15, 0)->change();
            $table->decimal('actual', 15, 0)->default(0)->change();
        });

        // 予算項目テーブル - 予算と実績
        Schema::table('budget_items', function (Blueprint $table) {
            $table->decimal('budget', 15, 0)->change();
            $table->decimal('actual', 15, 0)->default(0)->change();
        });

        // 顧客テーブル - 与信限度額
        Schema::table('customers', function (Blueprint $table) {
            $table->decimal('creditLimit', 15, 0)->nullable()->change();
        });

        // 取引先テーブル - 与信限度額
        Schema::table('vendors', function (Blueprint $table) {
            $table->decimal('creditLimit', 15, 0)->nullable()->change();
        });

        // 資材テーブル - 標準単価
        Schema::table('materials', function (Blueprint $table) {
            $table->decimal('standardPrice', 15, 0)->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // ロールバック: DECIMAL(15, 2)に戻す
        Schema::table('constructions', function (Blueprint $table) {
            $table->decimal('budget', 15, 2)->nullable()->change();
            $table->decimal('spent', 15, 2)->nullable()->change();
        });

        Schema::table('budget_categories', function (Blueprint $table) {
            $table->decimal('budget', 15, 2)->change();
            $table->decimal('actual', 15, 2)->default(0)->change();
        });

        Schema::table('budget_items', function (Blueprint $table) {
            $table->decimal('budget', 15, 2)->change();
            $table->decimal('actual', 15, 2)->default(0)->change();
        });

        Schema::table('customers', function (Blueprint $table) {
            $table->decimal('creditLimit', 15, 2)->nullable()->change();
        });

        Schema::table('vendors', function (Blueprint $table) {
            $table->decimal('creditLimit', 15, 2)->nullable()->change();
        });

        Schema::table('materials', function (Blueprint $table) {
            $table->decimal('standardPrice', 15, 2)->nullable()->change();
        });
    }
};
