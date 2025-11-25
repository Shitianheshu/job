<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class BudgetItem extends Model
{
    protected $table = 'budget_items';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'categoryId',
        'name',
        'budget',
        'actual',
        'notes',
    ];

    protected $casts = [
        'budget' => 'decimal:0',
        'actual' => 'decimal:0',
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
    public function category()
    {
        return $this->belongsTo(BudgetCategory::class, 'categoryId');
    }
}
