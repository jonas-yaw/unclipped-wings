<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ActivityRequest;
use App\Models\Activity;
use App\Support\Reorder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class ActivityController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('viewAny', Activity::class);

        $activities = Activity::query()->get();

        return Inertia::render('admin/activities/index', [
            'activities' => $activities->values()->map(fn (Activity $activity, int $i) => [
                'id' => $activity->id,
                'title' => $activity->title,
                'icon' => $activity->icon,
                'is_published' => $activity->is_published,
                'is_first' => $i === 0,
                'is_last' => $i === $activities->count() - 1,
            ]),
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('create', Activity::class);

        return Inertia::render('admin/activities/create');
    }

    public function store(ActivityRequest $request): RedirectResponse
    {
        Activity::create([...$request->validated(), 'sort_order' => Reorder::first(Activity::class)]);

        return to_route('admin.activities.index')->with('success', 'Activity created.');
    }

    public function edit(Activity $activity): Response
    {
        Gate::authorize('update', $activity);

        return Inertia::render('admin/activities/edit', [
            'activity' => $activity->only(['id', 'title', 'description', 'icon', 'is_published']),
        ]);
    }

    public function update(ActivityRequest $request, Activity $activity): RedirectResponse
    {
        $activity->update($request->validated());

        return to_route('admin.activities.index')->with('success', 'Activity saved.');
    }

    public function destroy(Activity $activity): RedirectResponse
    {
        Gate::authorize('delete', $activity);

        $activity->delete();

        return to_route('admin.activities.index')->with('success', 'Activity deleted.');
    }

    public function move(Request $request, Activity $activity): RedirectResponse
    {
        Gate::authorize('update', $activity);

        $request->validate(['direction' => ['required', 'in:up,down']]);

        Reorder::move($activity, $request->input('direction'));

        return back();
    }
}
