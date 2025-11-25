<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class Photo extends Model
{
    protected $table = 'photos';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'constructionId', 'folderId', 'fileName', 'filePath', 'fileSize',
        'mimeType', 'title', 'description', 'takenAt', 'latitude',
        'longitude', 'uploadedBy',
    ];

    protected $casts = [
        'fileSize' => 'integer',
        'takenAt' => 'datetime',
        'latitude' => 'decimal:8',
        'longitude' => 'decimal:8',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    protected $appends = ['url'];

    protected static function boot()
    {
        parent::boot();
        static::creating(function ($model) {
            if (empty($model->id)) {
                $model->id = Str::random(25);
            }
        });
    }

    public function construction()
    {
        return $this->belongsTo(Construction::class, 'constructionId');
    }

    public function folder()
    {
        return $this->belongsTo(PhotoFolder::class, 'folderId');
    }

    /**
     * Get the full URL for the photo
     */
    public function getUrlAttribute(): string
    {
        if ($this->filePath) {
            return Storage::url($this->filePath);
        }
        return '';
    }
}
