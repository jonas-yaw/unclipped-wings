<?php

use App\Models\Story;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    config(['app.url' => 'https://unclippedwingsfoundation.org']);
});

it('shares the canonical URL and share image', function () {
    $this->get('/about')->assertInertia(fn (Assert $page) => $page
        ->where('seo.canonical', 'https://unclippedwingsfoundation.org/about')
        ->where('seo.image', 'https://unclippedwingsfoundation.org/images/og-default.jpg'));

    $this->get('/?utm_source=x')->assertInertia(fn (Assert $page) => $page
        ->where('seo.canonical', 'https://unclippedwingsfoundation.org/'));
});

it('lists static pages and published stories in the sitemap', function () {
    $published = Story::factory()->create(['slug' => 'live-story', 'is_published' => true, 'published_at' => now()->subDay()]);
    Story::factory()->create(['slug' => 'draft-story', 'is_published' => false]);
    Story::factory()->create(['slug' => 'future-story', 'is_published' => true, 'published_at' => now()->addDay()]);

    $response = $this->get('/sitemap.xml')
        ->assertOk()
        ->assertHeader('Content-Type', 'application/xml; charset=UTF-8');

    preg_match_all('#<loc>(.*?)</loc>#', $response->getContent(), $matches);
    $locs = $matches[1];

    expect($locs)->toContain(
        'https://unclippedwingsfoundation.org/',
        'https://unclippedwingsfoundation.org/about',
        'https://unclippedwingsfoundation.org/our-focus',
        'https://unclippedwingsfoundation.org/programmes',
        'https://unclippedwingsfoundation.org/stories',
        'https://unclippedwingsfoundation.org/contact',
        'https://unclippedwingsfoundation.org/stories/live-story',
    )->not->toContain(
        'https://unclippedwingsfoundation.org/stories/draft-story',
        'https://unclippedwingsfoundation.org/stories/future-story',
    );

    expect($response->getContent())->toContain('<lastmod>'.$published->updated_at->toAtomString().'</lastmod>');
});

it('keeps crawlers out of the admin', function () {
    expect(file_get_contents(public_path('robots.txt')))
        ->toContain('Disallow: /admin')
        ->toContain('Sitemap: https://unclippedwingsfoundation.org/sitemap.xml');
});

it('shows a friendly 404 page', function () {
    $this->seed();

    $this->get('/no-such-page')
        ->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/error')
            ->where('status', 404)
            ->where('content.not_found.title', 'Page not found')
            ->has('site.nav')
            ->where('settings.phone', '+233 54 2939444'));

    $this->get('/stories/no-such-story')->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page->component('site/error'));
});

it('shows the 404 page to non-admins on admin URLs', function () {
    $this->actingAs(User::factory()->create())
        ->get('/admin')
        ->assertNotFound()
        ->assertInertia(fn (Assert $page) => $page->component('site/error'));
});

it('shows a friendly 500 page when debug is off', function () {
    config(['app.debug' => false]);
    Route::get('/_boom', fn () => throw new RuntimeException('boom'))->middleware('web');

    $this->get('/_boom')
        ->assertStatus(500)
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/error')
            ->where('status', 500));
});

it('ships the share image at 1200×630', function () {
    [$width, $height] = getimagesize(public_path('images/og-default.jpg'));

    expect([$width, $height])->toBe([1200, 630]);
});
