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
        Schema::create('employees', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('employeeCode', 20)->unique();  // 社員番号
            $table->string('name', 255);  // 氏名
            $table->string('kana', 255)->nullable();  // フリガナ
            $table->string('departmentId', 25);  // 所属部署ID
            $table->string('email', 255)->nullable();  // メールアドレス
            $table->string('phone', 20)->nullable();  // 電話番号
            $table->date('hireDate');  // 入社日
            $table->date('retirementDate')->nullable();  // 退職日
            $table->boolean('isActive')->default(true);  // 在職中フラグ
            $table->text('notes')->nullable();  // 備考
            $table->timestamps();

            // Indexes
            $table->index('departmentId');
            $table->index('isActive');
            $table->index('hireDate');
            $table->index('created_at');

            // Foreign keys
            $table->foreign('departmentId')->references('id')->on('departments')->onDelete('cascade');
        });

        // Add foreign key for managerEmployeeId after employees table exists
        Schema::table('departments', function (Blueprint $table) {
            $table->foreign('managerEmployeeId')->references('id')->on('employees')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('employees');
    }
};
