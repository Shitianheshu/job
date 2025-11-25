<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class ScheduleDependency extends Model
{
    protected $table = 'schedule_dependencies';

    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;  // Only has created_at

    protected $fillable = [
        'fromId',
        'toId',
        'type',
        'lag',
    ];

    protected $casts = [
        'lag' => 'integer',
        'created_at' => 'datetime',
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
    public function from()
    {
        return $this->belongsTo(Schedule::class, 'fromId');
    }

    public function to()
    {
        return $this->belongsTo(Schedule::class, 'toId');
    }
}
