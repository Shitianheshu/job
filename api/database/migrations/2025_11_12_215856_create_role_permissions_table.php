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
        Schema::create('role_permissions', function (Blueprint $table) {
            $table->string('id', 25)->primary();
            $table->string('roleId', 25);
            $table->string('permissionId', 25);
            $table->timestamp('created_at')->nullable();

            $table->unique(['roleId', 'permissionId']);
            $table->index('roleId');
            $table->index('permissionId');

            $table->foreign('roleId')->references('id')->on('roles')->onDelete('cascade');
            $table->foreign('permissionId')->references('id')->on('permissions')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('role_permissions');
    }
};
