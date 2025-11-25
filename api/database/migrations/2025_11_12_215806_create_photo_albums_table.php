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
        Schema::create('photo_albums', function (Blueprint $table) {
            $table->string('id', 25)->primary();
            $table->string('constructionId', 25);
            $table->string('name', 255);
            $table->text('description')->nullable();
            $table->text('layout')->nullable();
            $table->text('photoIds')->nullable();
            $table->text('coverText')->nullable();
            $table->string('headerText', 500)->nullable();
            $table->string('footerText', 500)->nullable();
            $table->integer('photosPerPage')->default(6);
            $table->integer('columnsPerPage')->default(2);
            $table->timestamps();

            $table->index('constructionId');

            $table->foreign('constructionId')->references('id')->on('constructions')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('photo_albums');
    }
};
