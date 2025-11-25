<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        // まず既存データのstatusを変換
        DB::table('schedules')
            ->where('status', 'NOT_STARTED')
            ->update(['status' => 'PLANNED']);

        DB::table('schedules')
            ->where('status', 'CANCELED')
            ->update(['status' => 'DELAYED']);

        // statusカラムのENUM値を変更
        DB::statement("ALTER TABLE schedules MODIFY COLUMN status ENUM('PLANNED', 'IN_PROGRESS', 'COMPLETED', 'DELAYED') NOT NULL DEFAULT 'PLANNED'");

        // orderカラムをnullableに変更
        Schema::table('schedules', function (Blueprint $table) {
            $table->integer('order')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // データを元に戻す
        DB::table('schedules')
            ->where('status', 'PLANNED')
            ->update(['status' => 'NOT_STARTED']);

        // statusカラムを元に戻す
        DB::statement("ALTER TABLE schedules MODIFY COLUMN status ENUM('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED', 'DELAYED', 'CANCELED') NOT NULL DEFAULT 'NOT_STARTED'");

        // orderカラムをnot nullに戻す（NULL値には0を設定）
        DB::statement("UPDATE schedules SET `order` = 0 WHERE `order` IS NULL");
        Schema::table('schedules', function (Blueprint $table) {
            $table->integer('order')->nullable(false)->change();
        });
    }
};
