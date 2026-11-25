<?php

namespace App\Policies;

use App\Models\User;
use Illuminate\Auth\Access\Response;

class UserPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->is_admin;
    }

    public function create(User $user): bool
    {
        return $user->is_admin;
    }

    public function delete(User $user, User $model): Response
    {
        if (! $user->is_admin) {
            return Response::deny();
        }

        if ($model->is_admin && User::where('is_admin', true)->count() <= 1) {
            return Response::deny('There must be at least one admin.');
        }

        if ($user->is($model)) {
            return Response::deny('You can’t delete your own account.');
        }

        return Response::allow();
    }
}
