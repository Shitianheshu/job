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
        Schema::create('internal_memos', function (Blueprint $table) {
            $table->string('id', 25)->primary();
            $table->string('constructionId', 25);
            $table->string('title', 255);
            $table->text('content');
            $table->boolean('isPinned')->default(false);
            $table->string('createdBy', 25);
            $table->timestamps();

            $table->index('constructionId');
            $table->index('isPinned');
            $table->index('createdBy');

            $table->foreign('constructionId')->references('id')->on('constructions')->onDelete('cascade');
            $table->foreign('createdBy')->references('id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('internal_memos');
    }
};
