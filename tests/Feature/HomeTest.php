<?php

use Database\Seeders\SettingSeeder;
use Inertia\Testing\AssertableInertia as Assert;

it('renders the placeholder home page', function () {
    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('site/home'));
});

it('does not allow public registration', function () {
    $this->get('/register')->assertNotFound();
    $this->post('/register')->assertNotFound();
});

it('shares site copy, settings and the current route', function () {
    $this->seed(SettingSeeder::class);

    $this->get(route('home'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('currentRoute', 'home')
            ->where('settings.phone', '+233 54 2939444')
            ->missing('settings.notify_email')
            ->where('site.nav.0.label', 'Home')
            ->where('site.footer.copyright', '© '.now()->year.' Unclipped Wings. All rights reserved.'));
});
