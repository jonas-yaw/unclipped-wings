<?php

use App\Http\Middleware\EnsureUserIsAdmin;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Exceptions\ThrottleRequestsException;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->alias(['admin' => EnsureUserIsAdmin::class]);

        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // Too many contact attempts: show the form's error message instead of a 429 page.
        $exceptions->render(function (ThrottleRequestsException $e, Request $request) {
            if ($request->routeIs('contact.send')) {
                return back()->with('error', true);
            }
        });

        // Friendly error pages in the site style. 403 is shown as "not found"
        // so the admin area isn't advertised. Server errors keep Laravel's
        // debug page while APP_DEBUG is on.
        $exceptions->respond(function (Response $response, Throwable $e, Request $request) {
            $status = $response->getStatusCode();
            $isServerError = in_array($status, [500, 503], true);

            if ($request->expectsJson() || ! in_array($status, [403, 404, 500, 503], true)) {
                return $response;
            }

            if ($isServerError && config('app.debug')) {
                return $response;
            }

            // Unmatched routes skip the web middleware, so share the site props here.
            Inertia::share(app(HandleInertiaRequests::class)->share($request));

            return Inertia::render('site/error', [
                'status' => $isServerError ? 500 : 404,
                'content' => config('site.errors'),
            ])
                ->toResponse($request)
                ->setStatusCode($isServerError ? $status : 404);
        });
    })->create();
