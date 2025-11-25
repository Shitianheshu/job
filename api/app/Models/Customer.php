<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Support\Str;

class Customer extends Model
{
    protected $table = 'customers';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'customerCode',
        'salesRepId',
        'name',
        'kana',
        'postalCode',
        'address',
        'phone',
        'email',
        'representative',
        'contactPerson',
        'customerType',
        'businessStartDate',
        'creditLimit',
        'paymentTerms',
        'notes',
    ];

    protected $casts = [
        'businessStartDate' => 'date',
        'creditLimit' => 'decimal:0',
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
    public function salesRep()
    {
        return $this->belongsTo(Employee::class, 'salesRepId');
    }

    public function properties()
    {
        return $this->hasMany(Property::class, 'customerId');
    }

    public function constructions()
    {
        return $this->hasMany(Construction::class, 'customerId');
    }

    public function events()
    {
        return $this->hasMany(Event::class, 'customerId');
    }
}
