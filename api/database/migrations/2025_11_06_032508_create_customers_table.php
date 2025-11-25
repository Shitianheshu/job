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
        Schema::create('customers', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('customerCode', 50)->unique();
            $table->string('salesRepId', 25)->nullable();
            $table->string('name', 255);
            $table->string('kana', 255)->nullable();
            $table->string('postalCode', 10)->nullable();
            $table->string('address', 500)->nullable();
            $table->string('phone', 20)->nullable();
            $table->string('email', 255)->nullable();
            $table->string('representative', 100)->nullable();
            $table->string('contactPerson', 100)->nullable();
            $table->enum('customerType', ['CORPORATE', 'INDIVIDUAL']);
            $table->date('businessStartDate')->nullable();
            $table->decimal('creditLimit', 15, 0)->nullable();
            $table->string('paymentTerms', 255)->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();

            // Indexes
            $table->index('salesRepId');
            $table->index('customerType');
            $table->index('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};
