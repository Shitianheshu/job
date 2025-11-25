<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Report extends Model
{
    protected $table = 'reports';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'constructionId', 'customerId', 'propertyId', 'reportType',
        'title', 'content', 'reportDate', 'status', 'createdBy',
    ];

    protected $casts = [
        'reportDate' => 'date',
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

    public function construction()
    {
        return $this->belongsTo(Construction::class, 'constructionId');
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class, 'customerId');
    }

    public function property()
    {
        return $this->belongsTo(Property::class, 'propertyId');
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'createdBy');
    }
}
