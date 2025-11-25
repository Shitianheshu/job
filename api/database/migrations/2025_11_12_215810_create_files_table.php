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
        Schema::create('files', function (Blueprint $table) {
            $table->string('id', 25)->primary();
            $table->string('fileName', 255);
            $table->string('originalName', 255);
            $table->string('filePath', 500);
            $table->integer('fileSize');
            $table->string('mimeType', 100);
            $table->enum('fileType', ['IMAGE', 'DOCUMENT', 'PDF', 'OTHER']);
            $table->string('entityType', 100)->nullable();
            $table->string('entityId', 25)->nullable();
            $table->string('uploadedBy', 25);
            $table->timestamps();

            $table->index(['entityType', 'entityId']);
            $table->index('uploadedBy');
            $table->index('created_at');

            $table->foreign('uploadedBy')->references('id')->on('users')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('files');
    }
};
