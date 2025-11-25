<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Construction extends Model
{
    protected $table = 'constructions';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'customerId',
        'propertyId',
        'constructionTypeId',
        'managerId',
        'name',
        'location',
        'startDate',
        'endDate',
        'actualEndDate',
        'budget',
        'spent',
        'progress',
        'status',
        'notes',
        'detailsRichText',
    ];

    protected $casts = [
        'startDate' => 'date',
        'endDate' => 'date',
        'actualEndDate' => 'date',
        'budget' => 'decimal:0',
        'spent' => 'decimal:0',
        'progress' => 'integer',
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

    // Relationships
    public function customer()
    {
        return $this->belongsTo(Customer::class, 'customerId');
    }

    public function property()
    {
        return $this->belongsTo(Property::class, 'propertyId');
    }

    public function constructionType()
    {
        return $this->belongsTo(ConstructionType::class, 'constructionTypeId');
    }

    public function manager()
    {
        return $this->belongsTo(Employee::class, 'managerId');
    }
}
