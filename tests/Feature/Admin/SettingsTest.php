<?php

use App\Models\User;
use App\Support\Settings;
use Illuminate\Support\Facades\Cache;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->seed();
    $this->actingAs(User::factory()->admin()->create());
});

function settingsData(array $overrides = []): array
{
    return [
        'phone' => '+233 20 0000000',
        'email' => 'hello@unclippedwings.com',
        'address' => 'Kumasi, Ghana',
        'emergency_number' => '112',
        'instagram_url' => 'https://instagram.com/unclippedwings',
        'facebook_url' => 'https://facebook.com/unclippedwings',
        'notify_email' => 'team@unclippedwings.com',
        ...$overrides,
    ];
}

it('updates settings, clears the cache and shows them on the site', function () {
    Settings::all();
    expect(Cache::has('settings'))->toBeTrue();

    $this->put('/admin/settings', settingsData())
        ->assertRedirect()
        ->assertSessionHas('success', 'Settings saved.');

    expect(Settings::get('phone'))->toBe('+233 20 0000000');

    $this->get('/')->assertInertia(fn (Assert $page) => $page
        ->where('settings.phone', '+233 20 0000000')
        ->where('settings.email', 'hello@unclippedwings.com')
        ->where('settings.instagram_url', 'https://instagram.com/unclippedwings')
        ->missing('settings.notify_email'));
});

it('validates emails and links', function () {
    $this->put('/admin/settings', settingsData([
        'email' => 'not-an-email',
        'instagram_url' => 'javascript:alert(1)',
        'notify_email' => 'nope',
    ]))->assertSessionHasErrors(['email', 'instagram_url', 'notify_email']);
});

it('allows the emergency number to be empty', function () {
    $this->put('/admin/settings', settingsData(['emergency_number' => '']))->assertSessionHasNoErrors();

    expect(Settings::get('emergency_number'))->toBeNull();
});
