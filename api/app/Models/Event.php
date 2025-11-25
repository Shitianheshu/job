<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Event extends Model
{
    protected $table = 'events';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'customerId',
        'type',
        'title',
        'description',
        'eventDate',
        'location',
        'notes',
    ];

    protected $casts = [
        'eventDate' => 'datetime',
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
    public function customer()
    {
        return $this->belongsTo(Customer::class, 'customerId');
    }
}
