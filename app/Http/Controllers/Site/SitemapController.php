<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\Programme;
use App\Models\Story;
use Illuminate\Http\Response;
use Illuminate\Support\Carbon;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $base = rtrim(config('app.url'), '/');
        $stories = Story::published()->get();
        $latestStory = $stories->max('updated_at');
        $latestProgramme = Programme::published()->max('updated_at');
        $latest = collect([$latestStory, $latestProgramme])
            ->filter()
            ->map(fn ($date) => Carbon::parse($date))
            ->max();

        $urls = [
            ['loc' => $base.'/', 'lastmod' => $latest],
            ['loc' => $base.'/about', 'lastmod' => null],
            ['loc' => $base.'/our-focus', 'lastmod' => null],
            ['loc' => $base.'/programmes', 'lastmod' => $latestProgramme],
            ['loc' => $base.'/stories', 'lastmod' => $latestStory],
            ['loc' => $base.'/contact', 'lastmod' => null],
            ...$stories->map(fn (Story $story) => [
                'loc' => $base.'/stories/'.$story->slug,
                'lastmod' => $story->updated_at,
            ]),
        ];

        return response()
            ->view('sitemap', ['urls' => $urls])
            ->header('Content-Type', 'application/xml; charset=UTF-8');
    }
}
