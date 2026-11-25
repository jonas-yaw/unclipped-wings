<?php

namespace App\Http\Middleware;

use App\Support\Settings;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'settings' => fn () => Arr::except(Settings::all(), ['notify_email']),
            'site' => fn () => [
                'name' => config('site.name'),
                'tagline' => config('site.tagline'),
                'nav' => config('site.nav'),
                'nav_cta' => config('site.nav_cta'),
                'cta_band' => config('site.cta_band'),
                'footer' => [
                    ...config('site.footer'),
                    'copyright' => str_replace(':year', (string) now()->year, config('site.footer.copyright')),
                ],
            ],
            'flash' => [
                'success' => fn () => (bool) $request->session()->get('success'),
                'error' => fn () => (bool) $request->session()->get('error'),
            ],
            'currentRoute' => fn () => $request->route()?->getName(),
            'auth' => [
                'user' => $request->user(),
            ],
        ];
    }
}
