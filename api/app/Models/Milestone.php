<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Milestone extends Model
{
    protected $table = 'milestones';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'constructionId',
        'name',
        'description',
        'targetDate',
        'actualDate',
        'status',
        'order',
    ];

    protected $casts = [
        'targetDate' => 'date',
        'actualDate' => 'date',
        'order' => 'integer',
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
    public function construction()
    {
        return $this->belongsTo(Construction::class, 'constructionId');
    }
}
