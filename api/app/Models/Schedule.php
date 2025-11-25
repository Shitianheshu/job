<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Schedule extends Model
{
    protected $table = 'schedules';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'constructionId',
        'name',
        'description',
        'startDate',
        'endDate',
        'actualStartDate',
        'actualEndDate',
        'status',
        'progress',
        'assignedTo',
        'parentId',
        'order',
        'isDraft',
    ];

    protected $casts = [
        'startDate' => 'date',
        'endDate' => 'date',
        'actualStartDate' => 'date',
        'actualEndDate' => 'date',
        'progress' => 'integer',
        'order' => 'integer',
        'isDraft' => 'boolean',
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

    public function assignee()
    {
        return $this->belongsTo(Employee::class, 'assignedTo');
    }

    public function parent()
    {
        return $this->belongsTo(Schedule::class, 'parentId');
    }

    public function children()
    {
        return $this->hasMany(Schedule::class, 'parentId');
    }

    public function dependencies()
    {
        return $this->hasMany(ScheduleDependency::class, 'fromId');
    }

    public function dependents()
    {
        return $this->hasMany(ScheduleDependency::class, 'toId');
    }
}
