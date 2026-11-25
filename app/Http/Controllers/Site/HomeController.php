<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Http\Resources\StoryResource;
use App\Models\Story;
use Illuminate\Support\Arr;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $stories = StoryResource::collection(Story::published()->limit(3)->get())->resolve();

        return Inertia::render('site/home', [
            'content' => config('site.home'),
            'focusCards' => config('site.focus_cards'),
            'stories' => array_map(fn (array $story) => Arr::only($story, ['title', 'slug', 'excerpt', 'tint']), $stories),
        ]);
    }
}
