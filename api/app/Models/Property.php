<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Property extends Model
{
    protected $table = 'properties';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'customerId',
        'name',
        'postalCode',
        'address',
        'propertyType',
        'structure',
        'floors',
        'totalFloorArea',
        'buildYear',
        'owner',
        'notes',
    ];

    protected $casts = [
        'floors' => 'integer',
        'buildYear' => 'integer',
        'totalFloorArea' => 'decimal:0',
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

    public function constructions()
    {
        return $this->hasMany(Construction::class, 'propertyId');
    }
}
