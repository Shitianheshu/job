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
        Schema::create('schedule_dependencies', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('fromId', 25);  // 依存元工程ID
            $table->string('toId', 25);  // 依存先工程ID
            $table->enum('type', ['FINISH_TO_START', 'START_TO_START', 'FINISH_TO_FINISH', 'START_TO_FINISH'])->default('FINISH_TO_START');  // 依存タイプ
            $table->integer('lag')->default(0);  // 遅延日数
            $table->timestamp('created_at')->nullable();

            // Unique constraint
            $table->unique(['fromId', 'toId']);

            // Indexes
            $table->index('fromId');
            $table->index('toId');

            // Foreign keys
            $table->foreign('fromId')->references('id')->on('schedules')->onDelete('cascade');
            $table->foreign('toId')->references('id')->on('schedules')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('schedule_dependencies');
    }
};
