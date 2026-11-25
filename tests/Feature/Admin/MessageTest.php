<?php

use App\Models\ContactMessage;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->actingAs(User::factory()->admin()->create());
});

function message(array $attributes = []): ContactMessage
{
    return ContactMessage::create([
        'first_name' => 'Ama',
        'last_name' => 'Mensah',
        'contact' => 'ama@example.com',
        'message' => 'I would like to join a support circle.',
        ...$attributes,
    ]);
}

it('marks a message as read when it is opened', function () {
    $message = message();

    $this->get('/admin/messages')->assertInertia(fn (Assert $page) => $page
        ->where('unreadMessagesCount', 1)
        ->where('messages.data.0.read', false));

    $this->get("/admin/messages/{$message->id}")
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/messages/show')
            ->where('message.contact_type', 'email')
            ->where('unreadMessagesCount', 0));

    expect($message->fresh()->read_at)->not->toBeNull();
});

it('marks a message as unread again', function () {
    $message = message(['read_at' => now()]);

    $this->post("/admin/messages/{$message->id}/unread")->assertRedirect('/admin/messages');

    expect($message->fresh()->read_at)->toBeNull();
});

it('filters unread messages and searches by name or contact', function () {
    message();
    message(['first_name' => 'Kofi', 'last_name' => 'Boateng', 'contact' => '0241234567', 'read_at' => now()]);

    $this->get('/admin/messages?filter=unread')->assertInertia(fn (Assert $page) => $page
        ->has('messages.data', 1)
        ->where('messages.data.0.name', 'Ama Mensah'));

    $this->get('/admin/messages?search=0241')->assertInertia(fn (Assert $page) => $page
        ->has('messages.data', 1)
        ->where('messages.data.0.name', 'Kofi Boateng'));

    $this->get('/admin/messages?search=ama+mensah')->assertInertia(fn (Assert $page) => $page
        ->has('messages.data', 1));
});

it('deletes one message or several', function () {
    $a = message();
    $b = message();
    $c = message();

    $this->delete("/admin/messages/{$a->id}")->assertRedirect('/admin/messages');
    $this->delete('/admin/messages', ['ids' => [$b->id, $c->id]])->assertSessionHas('success', '2 messages deleted.');

    expect(ContactMessage::count())->toBe(0);
});
