<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Organization;
use App\Models\Department;
use App\Models\Employee;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create organization
        $org = Organization::firstOrCreate(
            ['code' => 'MAIN'],
            [
                'name' => 'Main Organization',
                'type' => 'HEAD_OFFICE',
            ]
        );

        // Create department
        $dept = Department::firstOrCreate(
            ['code' => 'DEV'],
            [
                'organizationId' => $org->id,
                'name' => 'Development',
            ]
        );

        // Create employee
        $emp = Employee::firstOrCreate(
            ['employeeCode' => 'EMP001'],
            [
                'name' => 'Test Employee',
                'departmentId' => $dept->id,
                'email' => 'test@example.com',
                'hireDate' => now(),
                'isActive' => true,
            ]
        );

        // Create user
        $user = User::firstOrCreate(
            ['email' => 'test@example.com'],
            [
                'employeeId' => $emp->id,
                'passwordHash' => Hash::make('password123'),
                'status' => 'ACTIVE',
            ]
        );

        $this->command->info('Test data created successfully!');
        $this->command->info('Email: test@example.com');
        $this->command->info('Password: password123');
        $this->command->info('Employee ID: ' . $emp->id);
    }
}
