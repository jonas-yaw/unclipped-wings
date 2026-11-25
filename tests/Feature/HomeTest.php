<?php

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
