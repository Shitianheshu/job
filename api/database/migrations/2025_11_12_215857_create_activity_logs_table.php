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
        Schema::create('activity_logs', function (Blueprint $table) {
            $table->string('id', 25)->primary();
            $table->string('userId', 25);
            $table->string('action', 100);
            $table->string('entityType', 100);
            $table->string('entityId', 25)->nullable();
            $table->text('details')->nullable();
            $table->string('ipAddress', 50)->nullable();
            $table->string('userAgent', 500)->nullable();
            $table->timestamp('created_at')->nullable();

            $table->index('userId');
            $table->index('action');
            $table->index('entityType');
            $table->index('created_at');

            $table->foreign('userId')->references('id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('activity_logs');
    }
};
