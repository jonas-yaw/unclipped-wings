<?php

use App\Mail\NewContactMessage;
use App\Models\ContactMessage;
use App\Models\Setting;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Mail;
use Inertia\Testing\AssertableInertia as Assert;

function contactPayload(array $overrides = []): array
{
    return [
        'first_name' => 'Ama',
        'last_name' => 'Mensah',
        'contact' => 'ama@example.com',
        'message' => 'I would like to know more about your programmes.',
        'website' => '',
        'form_token' => Crypt::encryptString((string) now()->subSeconds(10)->timestamp),
        ...$overrides,
    ];
}

beforeEach(function () {
    Mail::fake();
    Setting::create(['key' => 'email', 'value' => 'info@example.com']);
    Setting::create(['key' => 'notify_email', 'value' => 'notify@example.com']);
});

it('renders the contact page with a form token', function () {
    $this->get(route('contact'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('site/contact')
            ->where('content.form.heading', 'Send a message')
            ->has('formToken')
            ->missing('settings.notify_email'));
});

it('stores a valid message and queues the notification', function () {
    $this->from(route('contact'))
        ->post(route('contact.send'), contactPayload())
        ->assertRedirect(route('contact'))
        ->assertSessionHas('success', true);

    $message = ContactMessage::sole();
    expect($message->first_name)->toBe('Ama')
        ->and($message->ip_hash)->toHaveLength(64);

    Mail::assertQueued(NewContactMessage::class, fn ($mail) => $mail->hasTo('notify@example.com')
        && $mail->hasReplyTo('ama@example.com'));
});

it('falls back to the public email when notify_email is empty', function () {
    Setting::where('key', 'notify_email')->update(['value' => null]);

    $this->post(route('contact.send'), contactPayload(['contact' => '+233 54 293 9444', 'last_name' => '']));

    expect(ContactMessage::sole()->last_name)->toBeNull();
    Mail::assertQueued(NewContactMessage::class, fn ($mail) => $mail->hasTo('info@example.com'));
});

it('silently drops honeypot submissions', function () {
    $this->post(route('contact.send'), contactPayload(['website' => 'https://spam.example']))
        ->assertSessionHas('success', true);

    expect(ContactMessage::count())->toBe(0);
    Mail::assertNothingQueued();
});

it('silently drops submissions sent too quickly or without a valid token', function (array $overrides) {
    $this->post(route('contact.send'), contactPayload($overrides))
        ->assertSessionHas('success', true);

    expect(ContactMessage::count())->toBe(0);
    Mail::assertNothingQueued();
})->with([
    'too fast' => [fn () => ['form_token' => Crypt::encryptString((string) now()->timestamp)]],
    'tampered token' => [['form_token' => 'not-a-token']],
    'missing token' => [['form_token' => null]],
]);

it('returns validation errors', function () {
    $this->from(route('contact'))
        ->post(route('contact.send'), contactPayload([
            'first_name' => '',
            'contact' => 'not an email',
            'message' => 'Too short',
        ]))
        ->assertRedirect(route('contact'))
        ->assertSessionHasErrors(['first_name', 'contact', 'message']);

    expect(ContactMessage::count())->toBe(0);
});

it('throttles to five submissions a minute', function () {
    foreach (range(1, 5) as $i) {
        $this->post(route('contact.send'), contactPayload());
    }

    $this->from(route('contact'))
        ->post(route('contact.send'), contactPayload())
        ->assertRedirect(route('contact'))
        ->assertSessionHas('error', true);

    expect(ContactMessage::count())->toBe(5);
});
