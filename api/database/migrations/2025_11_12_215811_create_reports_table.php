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
        Schema::create('reports', function (Blueprint $table) {
            $table->string('id', 25)->primary();
            $table->string('constructionId', 25)->nullable();
            $table->string('customerId', 25)->nullable();
            $table->string('propertyId', 25)->nullable();
            $table->enum('reportType', ['DAILY_REPORT', 'PROGRESS_REPORT', 'SALES_REPORT', 'OTHER'])->default('OTHER');
            $table->string('title', 255);
            $table->text('content');
            $table->date('reportDate');
            $table->enum('status', ['DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED'])->default('DRAFT');
            $table->string('createdBy', 25);
            $table->timestamps();

            $table->index('constructionId');
            $table->index('customerId');
            $table->index('propertyId');
            $table->index('reportType');
            $table->index('reportDate');
            $table->index('status');
            $table->index('createdBy');

            $table->foreign('constructionId')->references('id')->on('constructions')->onDelete('set null');
            $table->foreign('customerId')->references('id')->on('customers')->onDelete('set null');
            $table->foreign('propertyId')->references('id')->on('properties')->onDelete('set null');
            $table->foreign('createdBy')->references('id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reports');
    }
};
