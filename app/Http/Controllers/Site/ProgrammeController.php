<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Http\Resources\ActivityResource;
use App\Http\Resources\ProgrammeResource;
use App\Models\Activity;
use App\Models\Programme;
use Inertia\Inertia;
use Inertia\Response;

class ProgrammeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('site/programmes', [
            'content' => config('site.programmes'),
            'programmes' => ProgrammeResource::collection(Programme::published()->get()),
            'activities' => ActivityResource::collection(Activity::published()->get()),
        ]);
    }
}
