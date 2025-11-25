<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class ConstructionMember extends Model
{
    protected $table = 'construction_members';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'constructionId',
        'employeeId',
        'role',
        'startDate',
        'endDate',
    ];

    protected $casts = [
        'startDate' => 'date',
        'endDate' => 'date',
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

    public function employee()
    {
        return $this->belongsTo(Employee::class, 'employeeId');
    }
}
