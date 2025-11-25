<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Support\Str;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $table = 'users';
    public $incrementing = false;
    protected $keyType = 'string';

    protected $fillable = [
        'employeeId',
        'email',
        'passwordHash',
        'status',
        'lastLoginAt',
        'twoFactorEnabled',
        'twoFactorSecret',
    ];

    protected $hidden = [
        'passwordHash',
        'twoFactorSecret',
    ];

    protected $casts = [
        'lastLoginAt' => 'datetime',
        'twoFactorEnabled' => 'boolean',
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

    // Override for Sanctum
    public function getAuthPassword()
    {
        return $this->passwordHash;
    }

    // Relationships
    public function employee()
    {
        return $this->belongsTo(Employee::class, 'employeeId');
    }

    public function roles()
    {
        return $this->hasMany(UserRole::class, 'userId');
    }

    public function notifications()
    {
        return $this->hasMany(Notification::class, 'userId');
    }

    public function activityLogs()
    {
        return $this->hasMany(ActivityLog::class, 'userId');
    }

    public function createdFiles()
    {
        return $this->hasMany(File::class, 'uploadedBy');
    }

    public function createdReports()
    {
        return $this->hasMany(Report::class, 'createdBy');
    }

    public function createdInternalMemos()
    {
        return $this->hasMany(InternalMemo::class, 'createdBy');
    }
}
