<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Promotion extends Model
{
    protected $table = 'promotions';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'title', 'description', 'content', 'status',
        'startDate', 'endDate', 'targetCustomerIds',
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
                $model->id = Str::random(25);
            }
        });
    }
}
