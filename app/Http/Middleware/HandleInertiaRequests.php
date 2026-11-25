<?php

namespace App\Http\Middleware;

use App\Models\ContactMessage;
use App\Support\Settings;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Str;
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
            // The contact form flashes `true`; the admin flashes a message.
            'flash' => [
                'success' => fn () => $request->hasSession() ? $request->session()->get('success') : null,
                'error' => fn () => $request->hasSession() ? $request->session()->get('error') : null,
            ],
            'currentRoute' => fn () => $request->route()?->getName(),
            // Absolute URLs built from APP_URL so link previews work behind proxies.
            'seo' => fn () => [
                'canonical' => rtrim(config('app.url'), '/').($request->path() === '/' ? '/' : '/'.$request->path()),
                'image' => rtrim(config('app.url'), '/').'/images/og-default.jpg',
            ],
            'auth' => fn () => [
                'user' => $request->user()?->is_admin
                    ? $request->user()->only(['id', 'name', 'email'])
                    : null,
            ],
            'unreadMessagesCount' => fn () => $request->user()?->is_admin
                ? ContactMessage::whereNull('read_at')->count()
                : null,
            'adminNav' => fn () => $request->user()?->is_admin
                ? collect(config('admin.nav'))
                    ->filter(fn (array $item) => Route::has($item['route']))
                    ->map(fn (array $item) => [
                        'label' => $item['label'],
                        'href' => route($item['route'], absolute: false),
                        'icon' => $item['icon'],
                        'badge' => $item['badge'] ?? null,
                        'active' => $request->routeIs(
                            Str::endsWith($item['route'], ['.index', '.edit'])
                                ? Str::beforeLast($item['route'], '.').'.*'
                                : $item['route']
                        ),
                    ])
                    ->values()
                : null,
        ];
    }
}
