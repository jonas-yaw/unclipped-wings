<?php

use App\Models\Activity;
use App\Models\Programme;
use App\Models\Setting;
use App\Models\Story;
use App\Support\Settings;

beforeEach(fn () => $this->seed());

it('seeds the client content', function () {
    expect(Story::published()->count())->toBe(4)
        ->and(Programme::published()->count())->toBe(3)
        ->and(Activity::published()->count())->toBe(2)
        ->and(Settings::get('phone'))->toBe('+233 54 2939444');
});

it('excludes unpublished and future stories from the published scope', function () {
    Story::create(['title' => 'Draft', 'body' => 'Text']);
    Story::create(['title' => 'Scheduled', 'body' => 'Text', 'is_published' => true, 'published_at' => now()->addDay()]);

    expect(Story::published()->count())->toBe(4);
});

it('generates unique slugs', function () {
    $first = Programme::create(['title' => 'Mentorship', 'description' => 'Text']);

    expect($first->slug)->toBe('mentorship-2');
});

it('resolves seeded and uploaded programme images', function () {
    expect(Programme::first()->image_url)->toBe('/images/focus-partners.jpg')
        ->and((new Programme(['image' => 'programmes/photo.jpg']))->image_url)->toEndWith('/storage/programmes/photo.jpg');
});

it('clears the settings cache when a setting is saved', function () {
    expect(Settings::get('address'))->toBe('Accra, Ghana');

    Setting::where('key', 'address')->first()->update(['value' => 'Kumasi, Ghana']);

    expect(Settings::get('address'))->toBe('Kumasi, Ghana');
});
