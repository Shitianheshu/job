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
        Schema::create('users', function (Blueprint $table) {
            $table->string('id', 25)->primary();  // cuid
            $table->string('employeeId', 25)->unique();  // 従業員ID
            $table->string('email', 255)->unique();  // メールアドレス
            $table->string('passwordHash', 255);  // パスワードハッシュ
            $table->enum('status', ['ACTIVE', 'INACTIVE', 'SUSPENDED'])->default('ACTIVE');  // ステータス
            $table->timestamp('lastLoginAt')->nullable();  // 最終ログイン日時
            $table->boolean('twoFactorEnabled')->default(false);  // 二要素認証有効
            $table->string('twoFactorSecret', 255)->nullable();  // 二要素認証シークレット
            $table->timestamps();

            // Indexes
            $table->index('employeeId');
            $table->index('status');
            $table->index('lastLoginAt');

            // Foreign key will be added later after employees table is created
        });

        Schema::create('password_reset_tokens', function (Blueprint $table) {
            $table->string('email')->primary();
            $table->string('token');
            $table->timestamp('created_at')->nullable();
        });

        Schema::create('sessions', function (Blueprint $table) {
            $table->string('id')->primary();
            $table->foreignId('user_id')->nullable()->index();
            $table->string('ip_address', 45)->nullable();
            $table->text('user_agent')->nullable();
            $table->longText('payload');
            $table->integer('last_activity')->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('users');
        Schema::dropIfExists('password_reset_tokens');
        Schema::dropIfExists('sessions');
    }
};
