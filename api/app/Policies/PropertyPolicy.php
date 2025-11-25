<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Property;

class PropertyPolicy
{
    /**
     * Determine if the user can view any properties.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Determine if the user can view the property.
     */
    public function view(User $user, Property $property): bool
    {
        return true;
    }

    /**
     * Determine if the user can create properties.
     */
    public function create(User $user): bool
    {
        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'create_properties')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }

    /**
     * Determine if the user can update the property.
     */
    public function update(User $user, Property $property): bool
    {
        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'update_properties')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }

    /**
     * Determine if the user can delete the property.
     */
    public function delete(User $user, Property $property): bool
    {
        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'delete_properties')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }
}
