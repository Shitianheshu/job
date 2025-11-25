<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Notification extends Model
{
    protected $table = 'notifications';

    public $incrementing = false;
    protected $keyType = 'string';
    public $timestamps = false;  // Custom timestamp handling

    protected $fillable = [
        'userId',
        'type',
        'title',
        'message',
        'isRead',
        'link',
        'readAt',
    ];

    protected $casts = [
        'isRead' => 'boolean',
        'created_at' => 'datetime',
        'readAt' => 'datetime',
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
    public function user()
    {
        return $this->belongsTo(User::class, 'userId');
    }
}
