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
        Schema::create('photos', function (Blueprint $table) {
            $table->string('id', 25)->primary();
            $table->string('constructionId', 25);
            $table->string('folderId', 25)->nullable();
            $table->string('fileName', 255);
            $table->string('filePath', 500);
            $table->integer('fileSize');
            $table->string('mimeType', 100);
            $table->string('title', 255)->nullable();
            $table->text('description')->nullable();
            $table->dateTime('takenAt')->nullable();
            $table->decimal('latitude', 10, 8)->nullable();
            $table->decimal('longitude', 11, 8)->nullable();
            $table->string('uploadedBy', 25);
            $table->timestamps();

            $table->index('constructionId');
            $table->index('folderId');
            $table->index('uploadedBy');
            $table->index('takenAt');

            $table->foreign('constructionId')->references('id')->on('constructions')->onDelete('cascade');
            $table->foreign('folderId')->references('id')->on('photo_folders')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('photos');
    }
};
