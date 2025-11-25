<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Document extends Model
{
    protected $table = 'documents';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'constructionId', 'folderId', 'fileName', 'filePath', 'fileSize',
        'mimeType', 'title', 'description', 'version', 'isPublic', 'uploadedBy',
    ];

    protected $casts = [
        'fileSize' => 'integer',
        'version' => 'integer',
        'isPublic' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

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
        return $this->belongsTo(DocumentFolder::class, 'folderId');
    }
}
