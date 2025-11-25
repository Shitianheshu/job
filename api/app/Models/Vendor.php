<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Vendor extends Model
{
    protected $table = 'vendors';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'code',
        'name',
        'kana',
        'vendorType',
        'postalCode',
        'address',
        'phone',
        'email',
        'representative',
        'contactPerson',
        'creditLimit',
        'paymentTerms',
        'bankName',
        'branchName',
        'accountType',
        'accountNumber',
        'notes',
    ];

    protected $casts = [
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
    public function materials()
    {
        return $this->hasMany(Material::class, 'preferredVendorId');
    }
}
