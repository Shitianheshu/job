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
        Schema::create('construction_members', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('constructionId', 25);  // 工事ID
            $table->string('employeeId', 25);  // 従業員ID
            $table->string('role', 100);  // 役割
            $table->date('startDate');  // 開始日
            $table->date('endDate')->nullable();  // 終了日
            $table->timestamps();

            // Unique constraint
            $table->unique(['constructionId', 'employeeId']);

            // Indexes
            $table->index('constructionId');
            $table->index('employeeId');

            // Foreign keys
            $table->foreign('constructionId')->references('id')->on('constructions')->onDelete('cascade');
            $table->foreign('employeeId')->references('id')->on('employees')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('construction_members');
    }
};
