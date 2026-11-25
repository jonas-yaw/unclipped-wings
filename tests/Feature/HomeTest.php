<?php

use Database\Seeders\SettingSeeder;
use Inertia\Testing\AssertableInertia as Assert;

it('renders the home page with the latest three published stories', function () {
    $this->seed();

    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/home')
            ->has('focusCards', 4)
            ->has('stories', 3)
            ->has('stories.0', fn (Assert $story) => $story->hasAll(['title', 'slug', 'excerpt', 'tint']))
            ->where('content.hero.heading', 'Every *individual* deserves to be heard.'));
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
