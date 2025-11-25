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
        Schema::create('document_folders', function (Blueprint $table) {
            $table->string('id', 25)->primary();
            $table->string('constructionId', 25);
            $table->string('name', 255);
            $table->string('parentId', 25)->nullable();
            $table->integer('order')->default(0);
            $table->timestamps();

            $table->index('constructionId');
            $table->index('parentId');

            $table->foreign('constructionId')->references('id')->on('constructions')->onDelete('cascade');
            $table->foreign('parentId')->references('id')->on('document_folders')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('document_folders');
    }
};
