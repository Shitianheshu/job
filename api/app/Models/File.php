<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class File extends Model
{
    protected $table = 'files';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'fileName', 'originalName', 'filePath', 'fileSize', 'mimeType',
        'fileType', 'entityType', 'entityId', 'uploadedBy',
    ];

    protected $casts = [
        'fileSize' => 'integer',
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

    public function uploader()
    {
        return $this->belongsTo(User::class, 'uploadedBy');
    }
}
