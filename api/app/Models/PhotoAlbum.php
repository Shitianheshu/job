<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class PhotoAlbum extends Model
{
    protected $table = 'photo_albums';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'constructionId', 'name', 'description', 'layout', 'photoIds',
        'coverText', 'headerText', 'footerText', 'photosPerPage', 'columnsPerPage',
    ];

    protected $casts = [
        'photosPerPage' => 'integer',
        'columnsPerPage' => 'integer',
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
}
