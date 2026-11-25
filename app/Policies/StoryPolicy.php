<?php

namespace App\Policies;

use App\Models\Story;
use App\Models\User;

class StoryPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->is_admin;
    }

    public function create(User $user): bool
    {
        return $user->is_admin;
    }

    public function update(User $user, Story $story): bool
    {
        return $user->is_admin;
    }

    public function delete(User $user, Story $story): bool
    {
        return $user->is_admin;
    }
}
