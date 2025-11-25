<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class ConstructionType extends Model
{
    protected $table = 'construction_types';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'code',
        'name',
        'standardDuration',
        'notes',
    ];

    protected $casts = [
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
    public function constructions()
    {
        return $this->hasMany(Construction::class, 'constructionTypeId');
    }

    public function processes()
    {
        return $this->hasMany(Process::class, 'constructionTypeId');
    }
}
