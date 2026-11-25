<?php

use App\Models\ContactMessage;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

it('redirects guests to the login page', function (string $url) {
    $this->get($url)->assertRedirect(route('login'));
})->with(['/admin', '/admin/stories', '/admin/programmes', '/admin/activities', '/admin/messages', '/admin/settings', '/admin/users']);

it('hides the admin from users who are not admins (403 shown as 404)', function () {
    $this->actingAs(User::factory()->create())
        ->get('/admin')
        ->assertNotFound();
});

it('shows the dashboard to admins', function () {
    $this->seed();
    ContactMessage::create(['first_name' => 'Ama', 'contact' => 'ama@example.com', 'message' => 'Hello there, a test message.']);
    ContactMessage::create(['first_name' => 'Kofi', 'contact' => '0241234567', 'message' => 'Already read.', 'read_at' => now()]);

    $this->actingAs(User::factory()->admin()->create())
        ->get('/admin')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/dashboard')
            ->where('stats.unreadMessages', 1)
            ->where('stats.publishedStories', 4)
            ->where('stats.programmes', 3)
            ->has('latestMessages', 2)
            ->where('unreadMessagesCount', 1)
            ->where('adminNav.0.label', 'Dashboard')
            ->where('adminNav.0.active', true)
            ->where('adminNav.1.active', false));
});

it('does not share admin data with the public site', function () {
    $this->actingAs(User::factory()->create())
        ->get('/')
        ->assertInertia(fn (Assert $page) => $page
            ->where('auth.user', null)
            ->where('unreadMessagesCount', null)
            ->where('adminNav', null));
});

it('renders admin pages without server-side rendering', function () {
    $this->actingAs(User::factory()->admin()->create())->get('/admin');

    expect(config('inertia.ssr.enabled'))->toBeFalse();
});
