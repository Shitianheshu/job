<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Customer;

class CustomerPolicy
{
    /**
     * Determine if the user can view any customers.
     */
    public function viewAny(User $user): bool
    {
        return true;
    }

    /**
     * Determine if the user can view the customer.
     */
    public function view(User $user, Customer $customer): bool
    {
        return true;
    }

    /**
     * Determine if the user can create customers.
     */
    public function create(User $user): bool
    {
        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'create_customers')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }

    /**
     * Determine if the user can update the customer.
     */
    public function update(User $user, Customer $customer): bool
    {
        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'update_customers')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }

    /**
     * Determine if the user can delete the customer.
     */
    public function delete(User $user, Customer $customer): bool
    {
        return $user->roles()
            ->whereHas('permissions', function ($query) {
                $query->where('name', 'delete_customers')
                      ->orWhere('name', 'manage_all');
            })
            ->exists();
    }
}
