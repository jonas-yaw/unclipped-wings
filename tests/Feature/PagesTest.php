<?php

use Inertia\Testing\AssertableInertia as Assert;

it('renders the about page', function () {
    $this->get(route('about'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/about')
            ->where('content.title', 'About *Unclipped Wings*')
            ->has('content.pillars', 3)
            ->has('values', 6));
});

it('renders the our focus page', function () {
    $this->get(route('focus'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/focus')
            ->has('content.areas', 4));
});
