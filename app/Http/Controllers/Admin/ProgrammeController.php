<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProgrammeRequest;
use App\Models\Programme;
use App\Support\Reorder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProgrammeController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('viewAny', Programme::class);

        $programmes = Programme::query()->get();

        return Inertia::render('admin/programmes/index', [
            'programmes' => $programmes->values()->map(fn (Programme $programme, int $i) => [
                'id' => $programme->id,
                'title' => $programme->title,
                'image_url' => $programme->image_url,
                'image_position' => $programme->image_position,
                'is_published' => $programme->is_published,
                'is_first' => $i === 0,
                'is_last' => $i === $programmes->count() - 1,
            ]),
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('create', Programme::class);

        return Inertia::render('admin/programmes/create');
    }

    public function store(ProgrammeRequest $request): RedirectResponse
    {
        $data = $request->safe()->except('image');

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('programmes', 'public');
        }

        Programme::create([...$data, 'sort_order' => Reorder::first(Programme::class)]);

        return to_route('admin.programmes.index')->with('success', 'Programme created.');
    }

    public function edit(Programme $programme): Response
    {
        Gate::authorize('update', $programme);

        return Inertia::render('admin/programmes/edit', [
            'programme' => [
                'id' => $programme->id,
                'title' => $programme->title,
                'slug' => $programme->slug,
                'description' => $programme->description,
                'image_url' => $programme->image_url,
                'image_position' => $programme->image_position,
                'is_published' => $programme->is_published,
            ],
        ]);
    }

    public function update(ProgrammeRequest $request, Programme $programme): RedirectResponse
    {
        $data = $request->safe()->except('image');

        if ($request->hasFile('image')) {
            $this->deleteImage($programme);
            $data['image'] = $request->file('image')->store('programmes', 'public');
        }

        $programme->update($data);

        return to_route('admin.programmes.index')->with('success', 'Programme saved.');
    }

    public function destroy(Programme $programme): RedirectResponse
    {
        Gate::authorize('delete', $programme);

        $this->deleteImage($programme);
        $programme->delete();

        return to_route('admin.programmes.index')->with('success', 'Programme deleted.');
    }

    public function move(Request $request, Programme $programme): RedirectResponse
    {
        Gate::authorize('update', $programme);

        $request->validate(['direction' => ['required', 'in:up,down']]);

        Reorder::move($programme, $request->input('direction'));

        return back();
    }

    /**
     * Seeded images live in /public/images and are left alone; only
     * uploads on the public disk are deleted.
     */
    private function deleteImage(Programme $programme): void
    {
        if ($programme->image && ! Str::startsWith($programme->image, ['/', 'http://', 'https://'])) {
            Storage::disk('public')->delete($programme->image);
        }
    }
}
