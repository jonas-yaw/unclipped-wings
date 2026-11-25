<?php

use App\Models\Story;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->actingAs(User::factory()->admin()->create());
});

function storyData(array $overrides = []): array
{
    return [
        'title' => 'A new story of hope',
        'slug' => '',
        'excerpt' => 'A short excerpt.',
        'body' => "First paragraph.\n\nSecond paragraph.",
        'privacy_note' => 'Shared with permission. Name withheld to protect privacy.',
        'tint' => 'sage',
        'is_published' => true,
        'published_at' => now()->subMinute()->format('Y-m-d\TH:i'),
        ...$overrides,
    ];
}

it('lists stories with search and pagination', function () {
    Story::factory()->count(16)->create();
    Story::factory()->create(['title' => 'Needle in a haystack']);

    $this->get('/admin/stories')
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/stories/index')
            ->has('stories.data', 15)
            ->where('stories.total', 17));

    $this->get('/admin/stories?search=needle')
        ->assertInertia(fn (Assert $page) => $page
            ->has('stories.data', 1)
            ->where('stories.data.0.title', 'Needle in a haystack')
            ->where('filters.search', 'needle'));
});

it('creates a story at the top of the list and shows it on the site', function () {
    $existing = Story::factory()->create(['sort_order' => 1]);

    $this->post('/admin/stories', storyData())
        ->assertRedirect(route('admin.stories.index'))
        ->assertSessionHas('success', 'Story created.');

    $story = Story::where('slug', 'a-new-story-of-hope')->sole();
    expect($story->sort_order)->toBe(1)
        ->and($existing->fresh()->sort_order)->toBe(2)
        ->and($story->is_published)->toBeTrue();

    $this->get('/stories')
        ->assertInertia(fn (Assert $page) => $page
            ->where('stories.0.title', 'A new story of hope'));
});

it('keeps slugs unique', function () {
    Story::factory()->create(['slug' => 'taken']);

    $this->post('/admin/stories', storyData(['slug' => 'Taken']))
        ->assertSessionHasErrors('slug');
});

it('returns validation errors for an empty title and body', function () {
    $this->post('/admin/stories', storyData(['title' => '', 'body' => '']))
        ->assertSessionHasErrors(['title', 'body']);

    expect(Story::count())->toBe(0);
});

it('requires a date when publishing', function () {
    $this->post('/admin/stories', storyData(['published_at' => '']))
        ->assertSessionHasErrors('published_at');
});

it('rejects an excerpt over 300 characters and an unknown tint', function () {
    $this->post('/admin/stories', storyData(['excerpt' => str_repeat('a', 301), 'tint' => 'red']))
        ->assertSessionHasErrors(['excerpt', 'tint']);
});

it('updates a story', function () {
    $story = Story::factory()->create(['slug' => 'original', 'is_published' => false]);

    $this->get("/admin/stories/{$story->id}/edit")
        ->assertInertia(fn (Assert $page) => $page
            ->component('admin/stories/edit')
            ->where('story.slug', 'original')
            ->where('story.status', 'draft'));

    $this->put("/admin/stories/{$story->id}", storyData(['title' => 'Renamed', 'slug' => 'original']))
        ->assertRedirect(route('admin.stories.index'))
        ->assertSessionHas('success', 'Story saved.');

    expect($story->fresh())
        ->title->toBe('Renamed')
        ->slug->toBe('original')
        ->tint->toBe('sage');
});

it('reorders stories', function () {
    [$a, $b, $c] = collect([1, 2, 3])->map(fn ($order) => Story::factory()->create(['sort_order' => $order]))->all();

    $this->post("/admin/stories/{$c->id}/move", ['direction' => 'up']);
    expect(Story::pluck('id')->all())->toBe([$a->id, $c->id, $b->id]);

    $this->post("/admin/stories/{$a->id}/move", ['direction' => 'up']);
    expect(Story::pluck('id')->all())->toBe([$a->id, $c->id, $b->id]);

    $this->post("/admin/stories/{$a->id}/move", ['direction' => 'down']);
    expect(Story::pluck('id')->all())->toBe([$c->id, $a->id, $b->id]);

    $this->post("/admin/stories/{$a->id}/move", ['direction' => 'sideways'])
        ->assertSessionHasErrors('direction');
});

it('deletes a story', function () {
    $story = Story::factory()->create();

    $this->delete("/admin/stories/{$story->id}")
        ->assertRedirect(route('admin.stories.index'))
        ->assertSessionHas('success', 'Story deleted.');

    expect(Story::count())->toBe(0);
});

it('forbids non-admins from changing stories', function () {
    $story = Story::factory()->create();
    $this->actingAs(User::factory()->create());

    $this->post('/admin/stories', storyData())->assertForbidden();
    $this->delete("/admin/stories/{$story->id}")->assertForbidden();
    expect(Story::count())->toBe(1);
});
