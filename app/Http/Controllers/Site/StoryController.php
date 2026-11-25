<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Http\Resources\StoryResource;
use App\Models\Story;
use Inertia\Inertia;
use Inertia\Response;

class StoryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('site/stories', [
            'content' => config('site.stories'),
            'stories' => StoryResource::collection(Story::published()->get()),
        ]);
    }

    public function show(Story $story): Response
    {
        abort_unless($story->isPublished(), 404);

        return Inertia::render('site/story', [
            'content' => config('site.stories'),
            'story' => new StoryResource($story),
        ]);
    }
}
