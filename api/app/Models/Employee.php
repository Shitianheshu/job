<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Employee extends Model
{
    protected $table = 'employees';

    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'employeeCode',
        'name',
        'kana',
        'departmentId',
        'email',
        'phone',
        'hireDate',
        'retirementDate',
        'isActive',
        'notes',
    ];

    protected $casts = [
        'hireDate' => 'date',
        'retirementDate' => 'date',
        'isActive' => 'boolean',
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
    public function department()
    {
        return $this->belongsTo(Department::class, 'departmentId');
    }

    public function managedDepartments()
    {
        return $this->hasMany(Department::class, 'managerEmployeeId');
    }

    public function managedConstructions()
    {
        return $this->hasMany(Construction::class, 'managerId');
    }

    public function salesCustomers()
    {
        return $this->hasMany(Customer::class, 'salesRepId');
    }
}
