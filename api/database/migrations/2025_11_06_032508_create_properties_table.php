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
        Schema::create('properties', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('customerId', 25);
            $table->string('name', 255);
            $table->string('postalCode', 10)->nullable();
            $table->string('address', 500)->nullable();
            $table->enum('propertyType', ['OFFICE_BUILDING', 'HOUSE', 'APARTMENT']);
            $table->string('structure', 100)->nullable();
            $table->integer('floors')->nullable();
            $table->decimal('totalFloorArea', 10, 2)->nullable();
            $table->integer('buildYear')->nullable();
            $table->string('owner', 255)->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            // Indexes
            $table->index('customerId');
            $table->index('propertyType');
            $table->index('created_at');

            // Foreign key (will be added after customers table exists)
            // $table->foreign('customerId')->references('id')->on('customers')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('properties');
    }
};
