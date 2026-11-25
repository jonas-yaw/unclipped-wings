<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function about(): Response
    {
        return Inertia::render('site/about', [
            'content' => config('site.about'),
            'values' => config('site.values'),
        ]);
    }

    public function focus(): Response
    {
        return Inertia::render('site/focus', [
            'content' => config('site.focus'),
        ]);
    }
}
