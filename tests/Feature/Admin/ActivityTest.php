<?php

use App\Models\Activity;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->actingAs(User::factory()->admin()->create());
});

it('creates, reorders, updates and deletes activities', function () {
    $this->post('/admin/activities', ['title' => 'First', 'description' => 'One.', 'icon' => 'chat', 'is_published' => true])
        ->assertRedirect('/admin/activities');
    $this->post('/admin/activities', ['title' => 'Second', 'description' => 'Two.', 'icon' => 'gift', 'is_published' => true]);

    expect(Activity::pluck('title')->all())->toBe(['Second', 'First']);

    $second = Activity::where('title', 'Second')->first();
    $this->post("/admin/activities/{$second->id}/move", ['direction' => 'down']);

    expect(Activity::pluck('title')->all())->toBe(['First', 'Second']);

    $this->put("/admin/activities/{$second->id}", ['title' => 'Second', 'description' => 'Two.', 'icon' => 'heart', 'is_published' => false]);

    $this->get('/programmes')->assertInertia(fn (Assert $page) => $page
        ->has('activities', 1)
        ->where('activities.0.title', 'First'));

    $this->delete("/admin/activities/{$second->id}");

    expect(Activity::count())->toBe(1);
});

it('only accepts the known icons', function () {
    $this->post('/admin/activities', ['title' => 'X', 'description' => 'Y.', 'icon' => 'rocket'])
        ->assertSessionHasErrors('icon');
});
