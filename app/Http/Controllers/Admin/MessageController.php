<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Site\ContactRequest;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class MessageController extends Controller
{
    public function index(Request $request): Response
    {
        Gate::authorize('viewAny', ContactMessage::class);

        $search = trim((string) $request->query('search'));
        $filter = $request->query('filter') === 'unread' ? 'unread' : 'all';

        $messages = ContactMessage::query()
            ->when($filter === 'unread', fn ($query) => $query->whereNull('read_at'))
            // Every word must match the name or contact, so "Ama Mensah" finds Ama Mensah.
            ->when($search !== '', function ($query) use ($search) {
                foreach (preg_split('/\s+/', $search) as $word) {
                    $query->where(fn ($query) => $query
                        ->where('first_name', 'like', "%{$word}%")
                        ->orWhere('last_name', 'like', "%{$word}%")
                        ->orWhere('contact', 'like', "%{$word}%"));
                }
            })
            ->latest()
            ->latest('id')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (ContactMessage $message) => [
                'id' => $message->id,
                'name' => $this->name($message),
                'contact' => $message->contact,
                'excerpt' => str($message->message)->squish()->limit(90)->toString(),
                'read' => $message->read_at !== null,
                'created_at' => $message->created_at->toIso8601String(),
            ]);

        return Inertia::render('admin/messages/index', [
            'messages' => $messages,
            'filters' => ['search' => $search, 'filter' => $filter],
        ]);
    }

    public function show(ContactMessage $message): Response
    {
        Gate::authorize('view', $message);

        if ($message->read_at === null) {
            $message->update(['read_at' => now()]);
        }

        $contactType = match (true) {
            ContactRequest::isEmail($message->contact) => 'email',
            ContactRequest::isPhone($message->contact) => 'phone',
            default => null,
        };

        return Inertia::render('admin/messages/show', [
            'message' => [
                'id' => $message->id,
                'name' => $this->name($message),
                'contact' => $message->contact,
                'contact_type' => $contactType,
                'message' => $message->message,
                'created_at' => $message->created_at->toIso8601String(),
            ],
        ]);
    }

    public function unread(ContactMessage $message): RedirectResponse
    {
        Gate::authorize('update', $message);

        $message->update(['read_at' => null]);

        return to_route('admin.messages.index')->with('success', 'Marked as unread.');
    }

    public function destroy(ContactMessage $message): RedirectResponse
    {
        Gate::authorize('delete', $message);

        $message->delete();

        return to_route('admin.messages.index')->with('success', 'Message deleted.');
    }

    public function bulkDestroy(Request $request): RedirectResponse
    {
        Gate::authorize('viewAny', ContactMessage::class);

        $ids = $request->validate([
            'ids' => ['required', 'array', 'min:1'],
            'ids.*' => ['integer'],
        ])['ids'];

        $count = ContactMessage::whereIn('id', $ids)->delete();

        return back()->with('success', $count === 1 ? '1 message deleted.' : "{$count} messages deleted.");
    }

    private function name(ContactMessage $message): string
    {
        return trim($message->first_name.' '.$message->last_name);
    }
}
