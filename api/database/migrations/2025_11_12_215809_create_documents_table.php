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
        Schema::create('documents', function (Blueprint $table) {
            $table->string('id', 25)->primary();
            $table->string('constructionId', 25);
            $table->string('folderId', 25)->nullable();
            $table->string('fileName', 255);
            $table->string('filePath', 500);
            $table->integer('fileSize');
            $table->string('mimeType', 100);
            $table->string('title', 255);
            $table->text('description')->nullable();
            $table->integer('version')->default(1);
            $table->boolean('isPublic')->default(false);
            $table->string('uploadedBy', 25);
            $table->timestamps();

            $table->index('constructionId');
            $table->index('folderId');
            $table->index('uploadedBy');
            $table->index('isPublic');

            $table->foreign('constructionId')->references('id')->on('constructions')->onDelete('cascade');
            $table->foreign('folderId')->references('id')->on('document_folders')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('documents');
    }
};
