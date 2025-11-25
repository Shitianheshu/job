<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class BudgetCategory extends Model
{
    protected $table = 'budget_categories';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'constructionId',
        'category',
        'budget',
        'actual',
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
    public function construction()
    {
        return $this->belongsTo(Construction::class, 'constructionId');
    }

    public function items()
    {
        return $this->hasMany(BudgetItem::class, 'categoryId');
    }
}
