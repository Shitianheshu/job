<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class InternalMemo extends Model
{
    protected $table = 'internal_memos';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = ['constructionId', 'title', 'content', 'isPinned', 'createdBy'];

    protected $casts = [
        'isPinned' => 'boolean',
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

    public function creator()
    {
        return $this->belongsTo(User::class, 'createdBy');
    }
}
