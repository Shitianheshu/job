<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Report;

class ReportPolicy
{
    /**
     * Determine if the user can view any reports.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Determine if the user can view the report.
     */
    public function view(User $user, Report $report): bool
    {
        return true;
    }

    /**
     * Determine if the user can create reports.
     */
    public function create(User $user): bool
    {
        return true; // All authenticated users can create reports
    }

    /**
     * Determine if the user can update the report.
     */
    public function update(User $user, Report $report): bool
    {
        // Users can update their own reports or if they have permission
        if ($report->createdBy === $user->id) {
            return true;
        }

        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'update_all_reports')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }

    /**
     * Determine if the user can delete the report.
     */
    public function delete(User $user, Report $report): bool
    {
        // Users can delete their own reports or if they have permission
        if ($report->createdBy === $user->id) {
            return true;
        }

        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'delete_all_reports')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }
}
