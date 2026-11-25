<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Programme;
use App\Models\Story;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('admin/dashboard', [
            'stats' => [
                'unreadMessages' => ContactMessage::whereNull('read_at')->count(),
                'publishedStories' => Story::published()->count(),
                'programmes' => Programme::count(),
            ],
            'latestMessages' => ContactMessage::latest()->limit(5)->get()
                ->map(fn (ContactMessage $message) => [
                    'id' => $message->id,
                    'name' => trim($message->first_name.' '.$message->last_name),
                    'contact' => $message->contact,
                    'excerpt' => str($message->message)->squish()->limit(80)->toString(),
                    'read' => $message->read_at !== null,
                    'created_at' => $message->created_at->toIso8601String(),
                ]),
        ]);
    }
}
