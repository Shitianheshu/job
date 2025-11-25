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
        Schema::create('promotions', function (Blueprint $table) {
            $table->string('id', 25)->primary();
            $table->string('title', 255);
            $table->text('description')->nullable();
            $table->text('content');
            $table->enum('status', ['DRAFT', 'ACTIVE', 'INACTIVE', 'EXPIRED'])->default('DRAFT');
            $table->date('startDate')->nullable();
            $table->date('endDate')->nullable();
            $table->text('targetCustomerIds')->nullable();
            $table->timestamps();

            $table->index('status');
            $table->index('startDate');
            $table->index('endDate');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('promotions');
    }
};
