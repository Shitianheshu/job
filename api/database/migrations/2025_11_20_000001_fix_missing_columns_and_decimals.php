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
        // 顧客テーブル - customerCodeカラムを追加
        Schema::table('customers', function (Blueprint $table) {
            // customerCodeが存在しない場合のみ追加
            if (!Schema::hasColumn('customers', 'customerCode')) {
                $table->string('customerCode', 50)->unique()->after('id');
            }
        });

        // 物件テーブル - totalFloorAreaをDECIMAL(10,2)からDECIMAL(15,0)に変更
        Schema::table('properties', function (Blueprint $table) {
            $table->decimal('totalFloorArea', 15, 0)->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // ロールバック: customerCodeを削除
        Schema::table('customers', function (Blueprint $table) {
            if (Schema::hasColumn('customers', 'customerCode')) {
                $table->dropUnique(['customerCode']);
                $table->dropColumn('customerCode');
            }
        });

        // ロールバック: totalFloorAreaをDECIMAL(15,0)からDECIMAL(10,2)に戻す
        Schema::table('properties', function (Blueprint $table) {
            $table->decimal('totalFloorArea', 10, 2)->nullable()->change();
        });
    }
};
