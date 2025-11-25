<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Department extends Model
{
    protected $table = 'departments';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'organizationId',
        'code',
        'name',
        'parentDepartmentId',
        'managerEmployeeId',
        'notes',
    ];

    protected $casts = [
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
    public function organization()
    {
        return $this->belongsTo(Organization::class, 'organizationId');
    }

    public function parentDepartment()
    {
        return $this->belongsTo(Department::class, 'parentDepartmentId');
    }

    public function childDepartments()
    {
        return $this->hasMany(Department::class, 'parentDepartmentId');
    }

    public function employees()
    {
        return $this->hasMany(Employee::class, 'departmentId');
    }

    public function manager()
    {
        return $this->belongsTo(Employee::class, 'managerEmployeeId');
    }
}
