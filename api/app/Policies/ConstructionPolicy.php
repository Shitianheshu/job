<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Construction;

class ConstructionPolicy
{
    /**
     * Determine if the user can view any constructions.
     */
    public function viewAny(User $user): bool
    {
        // All authenticated users can view constructions list
        return true;
    }

    /**
     * Determine if the user can view the construction.
     */
    public function view(User $user, Construction $construction): bool
    {
        // All authenticated users can view construction details
        return true;
    }

    /**
     * Determine if the user can create constructions.
     */
    public function create(User $user): bool
    {
        // Check if user has permission to create constructions
        // This would typically check user roles/permissions
        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'create_constructions')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }

    /**
     * Determine if the user can update the construction.
     */
    public function update(User $user, Construction $construction): bool
    {
        // Users can update if they are the manager or have update permission
        if ($construction->managerId === $user->id) {
            return true;
        }

        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'update_constructions')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }

    /**
     * Determine if the user can delete the construction.
     */
    public function delete(User $user, Construction $construction): bool
    {
        // Only users with delete permission can delete constructions
        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'delete_constructions')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }

    /**
     * Determine if the user can restore the construction.
     */
    public function restore(User $user, Construction $construction): bool
    {
        return $this->delete($user, $construction);
    }

    /**
     * Determine if the user can permanently delete the construction.
     */
    public function forceDelete(User $user, Construction $construction): bool
    {
        return $this->delete($user, $construction);
    }
}
