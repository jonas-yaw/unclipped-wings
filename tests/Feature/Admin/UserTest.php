<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia as Assert;

it('creates an admin user', function () {
    $this->actingAs(User::factory()->admin()->create());

    $this->post('/admin/users', [
        'name' => 'Efua Asante',
        'email' => 'efua@example.com',
        'password' => 'a-long-test-password',
        'password_confirmation' => 'a-long-test-password',
    ])->assertRedirect('/admin/users');

    $user = User::where('email', 'efua@example.com')->firstOrFail();

    expect($user->is_admin)->toBeTrue()
        ->and(Hash::check('a-long-test-password', $user->password))->toBeTrue();
});

it('cannot delete yourself', function () {
    $me = User::factory()->admin()->create();
    User::factory()->admin()->create();

    $this->actingAs($me)
        ->delete("/admin/users/{$me->id}")
        ->assertSessionHas('error', 'You can’t delete your own account.');

    expect($me->fresh())->not->toBeNull();
});

it('cannot delete the last admin', function () {
    $me = User::factory()->admin()->create();

    $this->actingAs($me)
        ->delete("/admin/users/{$me->id}")
        ->assertSessionHas('error', 'There must be at least one admin.');

    $this->get('/admin/users')->assertInertia(fn (Assert $page) => $page
        ->has('users', 1)
        ->where('users.0.can_delete', false));

    expect($me->fresh())->not->toBeNull();
});

it('deletes another admin', function () {
    $me = User::factory()->admin()->create();
    $other = User::factory()->admin()->create();

    $this->actingAs($me)
        ->delete("/admin/users/{$other->id}")
        ->assertSessionHas('success', 'Admin user deleted.');

    expect($other->fresh())->toBeNull();
});

it('forbids non-admins from managing users', function () {
    $admin = User::factory()->admin()->create();

    $this->actingAs(User::factory()->create())
        ->delete("/admin/users/{$admin->id}")
        ->assertForbidden();
});
