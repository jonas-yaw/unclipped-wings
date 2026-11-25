<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\UserRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', User::class);

        return Inertia::render('admin/users/index', [
            'users' => User::query()
                ->where('is_admin', true)
                ->orderBy('name')
                ->get()
                ->map(fn (User $user) => [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'created_at' => $user->created_at?->toIso8601String(),
                    'can_delete' => $request->user()->can('delete', $user),
                ]),
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('create', User::class);

        return Inertia::render('admin/users/create');
    }

    public function store(UserRequest $request): RedirectResponse
    {
        $user = new User($request->safe()->only(['name', 'email', 'password']));
        $user->forceFill(['is_admin' => true, 'email_verified_at' => now()])->save();

        return to_route('admin.users.index')->with('success', 'Admin user created.');
    }

    public function destroy(Request $request, User $user): RedirectResponse
    {
        $response = Gate::inspect('delete', $user);

        if ($response->denied()) {
            abort_unless($request->user()->is_admin, 403);

            return back()->with('error', $response->message());
        }

        $user->delete();

        return to_route('admin.users.index')->with('success', 'Admin user deleted.');
    }
}
