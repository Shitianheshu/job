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
        Schema::create('departments', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('organizationId', 25);  // 所属組織ID
            $table->string('code', 20);  // 部署コード
            $table->string('name', 255);  // 部署名
            $table->string('parentDepartmentId', 25)->nullable();  // 親部署ID（階層構造）
            $table->string('managerEmployeeId', 25)->nullable();  // 部署長の従業員ID
            $table->text('notes')->nullable();  // 備考
            $table->timestamps();

            // Unique constraint
            $table->unique(['organizationId', 'code']);  // 組織内で部署コードは一意

            // Indexes
            $table->index('organizationId');
            $table->index('parentDepartmentId');
            $table->index('managerEmployeeId');
            $table->index('created_at');

            // Foreign keys
            $table->foreign('organizationId')->references('id')->on('organizations')->onDelete('cascade');
            $table->foreign('parentDepartmentId')->references('id')->on('departments')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('departments');
    }
};
