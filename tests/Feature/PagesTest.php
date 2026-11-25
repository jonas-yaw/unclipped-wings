<?php

use App\Models\Programme;
use App\Models\Story;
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

it('renders the programmes page with published programmes and activities', function () {
    $this->seed();
    Programme::first()->update(['is_published' => false]);

    $this->get(route('programmes'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/programmes')
            ->where('content.title', 'Our programmes')
            ->has('programmes', 2)
            ->where('programmes.0.title', 'Mentorship')
            ->has('activities', 2));
});

it('lists published stories in order', function () {
    $this->seed();
    Story::where('sort_order', 2)->update(['is_published' => false]);
    Story::where('sort_order', 3)->update(['published_at' => now()->addDay()]);

    $this->get(route('stories'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/stories')
            ->has('stories', 2)
            ->where('stories.0.title', 'A story of vulnerability, resilience and the need for support')
            ->has('stories.0.paragraphs', 5));
});

it('shows a single published story', function () {
    $story = Story::factory()->create([
        'title' => 'A test story',
        'excerpt' => 'Short excerpt.',
        'body' => "First paragraph.\n\nSecond <b>paragraph</b>.",
    ]);

    $this->get(route('stories.show', $story))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/story')
            ->where('story.title', 'A test story')
            ->where('story.excerpt', 'Short excerpt.')
            ->where('story.paragraphs', ['First paragraph.', 'Second <b>paragraph</b>.']));
});

it('returns 404 for unpublished or scheduled stories', function () {
    $draft = Story::factory()->create(['is_published' => false]);
    $scheduled = Story::factory()->create(['published_at' => now()->addDay()]);

    $this->get(route('stories.show', $draft))->assertNotFound();
    $this->get(route('stories.show', $scheduled))->assertNotFound();
    $this->get('/stories/does-not-exist')->assertNotFound();
});
