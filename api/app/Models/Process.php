<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Process extends Model
{
    protected $table = 'processes';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'constructionTypeId',
        'code',
        'name',
        'order',
        'standardDuration',
        'notes',
    ];

    protected $casts = [
        'order' => 'integer',
        'standardDuration' => 'integer',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($model) {
            if (empty($model->id)) {
                $model->id = Str::random(25);  // Simplified cuid generation
            }
        });
    }

    // Relationships
    public function constructionType()
    {
        return $this->belongsTo(ConstructionType::class, 'constructionTypeId');
    }
}
