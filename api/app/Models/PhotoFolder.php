<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class PhotoFolder extends Model
{
    protected $table = 'photo_folders';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = ['constructionId', 'name', 'parentId', 'order'];

    protected $casts = [
        'order' => 'integer',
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

    public function parent()
    {
        return $this->belongsTo(PhotoFolder::class, 'parentId');
    }

    public function children()
    {
        return $this->hasMany(PhotoFolder::class, 'parentId');
    }

    public function photos()
    {
        return $this->hasMany(Photo::class, 'folderId');
    }
}
