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
        Schema::create('materials', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('code', 20)->unique();  // 資材コード
            $table->string('name', 255);  // 資材名
            $table->string('unit', 20);  // 単位（m3, kg, 式など）
            $table->decimal('standardPrice', 15, 2)->nullable();  // 標準単価
            $table->string('preferredVendorId', 25)->nullable();  // 優先仕入先ID
            $table->text('notes')->nullable();  // 備考
            $table->timestamps();

            // Indexes
            $table->index('preferredVendorId');
            $table->index('created_at');

            // Foreign keys
            $table->foreign('preferredVendorId')->references('id')->on('vendors')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('materials');
    }
};
