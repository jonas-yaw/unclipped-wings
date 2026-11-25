<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SettingsRequest;
use App\Models\Setting;
use App\Support\Settings;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class SettingsController extends Controller
{
    public const KEYS = [
        'phone',
        'email',
        'address',
        'emergency_number',
        'instagram_url',
        'facebook_url',
        'notify_email',
    ];

    public function edit(): Response
    {
        Gate::authorize('update', new Setting);

        $values = Setting::query()->pluck('value', 'key');

        return Inertia::render('admin/settings', [
            'settings' => collect(self::KEYS)
                ->mapWithKeys(fn (string $key) => [$key => $values[$key] ?? ''])
                ->all(),
        ]);
    }

    public function update(SettingsRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request) {
            foreach (self::KEYS as $key) {
                Setting::updateOrCreate(['key' => $key], ['value' => $request->validated($key)]);
            }
        });

        Settings::flush();

        return back()->with('success', 'Settings saved.');
    }
}
