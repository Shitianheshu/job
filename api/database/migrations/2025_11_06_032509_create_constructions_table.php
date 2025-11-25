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
        Schema::create('constructions', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('customerId', 25);
            $table->string('propertyId', 25);
            $table->string('constructionTypeId', 25)->nullable();
            $table->string('managerId', 25)->nullable();
            $table->string('name', 255);
            $table->string('location', 500)->nullable();
            $table->date('startDate')->nullable();
            $table->date('endDate')->nullable();
            $table->date('actualEndDate')->nullable();
            $table->decimal('budget', 15, 2)->nullable();
            $table->decimal('spent', 15, 2)->nullable();
            $table->integer('progress')->nullable();
            $table->enum('status', ['PLANNING', 'IN_PROGRESS', 'COMPLETED', 'ON_HOLD', 'CANCELLED'])->default('PLANNING');
            $table->text('notes')->nullable();
            $table->text('detailsRichText')->nullable();
            $table->timestamps();

            // Indexes
            $table->index('customerId');
            $table->index('propertyId');
            $table->index('constructionTypeId');
            $table->index('managerId');
            $table->index('status');
            $table->index('created_at');

            // Foreign keys (will be added after related tables exist)
            // $table->foreign('customerId')->references('id')->on('customers')->onDelete('cascade');
            // $table->foreign('propertyId')->references('id')->on('properties')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('constructions');
    }
};
