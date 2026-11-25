<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\StoryRequest;
use App\Models\Story;
use App\Support\Reorder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class StoryController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', Story::class);

        $search = trim((string) $request->query('search'));
        $ids = Story::query()->pluck('id');

        $stories = Story::query()
            ->when($search !== '', fn ($query) => $query->where('title', 'like', "%{$search}%"))
            ->paginate(15)
            ->withQueryString()
            ->through(fn (Story $story) => [
                'id' => $story->id,
                'title' => $story->title,
                'slug' => $story->slug,
                'status' => $this->status($story),
                'published_at' => $story->published_at?->toIso8601String(),
                'is_first' => $story->id === $ids->first(),
                'is_last' => $story->id === $ids->last(),
            ]);

        return Inertia::render('admin/stories/index', [
            'stories' => $stories,
            'filters' => ['search' => $search],
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('create', Story::class);

        return Inertia::render('admin/stories/create', [
            'defaults' => [
                'privacy_note' => config('site.stories.privacy_note'),
            ],
        ]);
    }

    public function store(StoryRequest $request): RedirectResponse
    {
        Story::create([
            ...$request->validated(),
            'sort_order' => Reorder::first(Story::class),
        ]);

        return to_route('admin.stories.index')->with('success', 'Story created.');
    }

    public function edit(Story $story): Response
    {
        Gate::authorize('update', $story);

        return Inertia::render('admin/stories/edit', [
            'story' => [
                'id' => $story->id,
                'title' => $story->title,
                'slug' => $story->slug,
                'excerpt' => $story->excerpt ?? '',
                'body' => $story->body,
                'privacy_note' => $story->privacy_note,
                'tint' => $story->tint,
                'is_published' => $story->is_published,
                'published_at' => $story->published_at?->format('Y-m-d\TH:i'),
                'status' => $this->status($story),
            ],
        ]);
    }

    public function update(StoryRequest $request, Story $story): RedirectResponse
    {
        $story->update($request->validated());

        return to_route('admin.stories.index')->with('success', 'Story saved.');
    }

    public function destroy(Story $story): RedirectResponse
    {
        Gate::authorize('delete', $story);

        $story->delete();

        return to_route('admin.stories.index')->with('success', 'Story deleted.');
    }

    public function move(Request $request, Story $story): RedirectResponse
    {
        Gate::authorize('update', $story);

        $request->validate(['direction' => ['required', 'in:up,down']]);

        Reorder::move($story, $request->input('direction'));

        return back();
    }

    private function status(Story $story): string
    {
        return match (true) {
            ! $story->is_published || $story->published_at === null => 'draft',
            $story->published_at->isFuture() => 'scheduled',
            default => 'published',
        };
    }
}
