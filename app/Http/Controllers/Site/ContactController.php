<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Http\Requests\Site\ContactRequest;
use App\Mail\NewContactMessage;
use App\Models\ContactMessage;
use App\Support\Settings;
use Illuminate\Contracts\Encryption\DecryptException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Inertia\Response;
use Throwable;

class ContactController extends Controller
{
    /** Seconds a person needs, at least, between the page loading and sending. */
    public const MIN_FILL_SECONDS = 3;

    public function show(): Response
    {
        return Inertia::render('site/contact', [
            'content' => config('site.contact'),
            'formToken' => Crypt::encryptString((string) now()->timestamp),
        ]);
    }

    public function send(ContactRequest $request): RedirectResponse
    {
        // Bots get the same success response, so they learn nothing.
        if ($this->looksLikeSpam($request)) {
            return back()->with('success', true);
        }

        try {
            $message = ContactMessage::create([
                ...$request->safe()->only(['first_name', 'last_name', 'contact', 'message']),
                'ip_hash' => hash('sha256', $request->ip().config('app.key')),
            ]);

            $recipient = Settings::get('notify_email') ?: Settings::get('email');

            if ($recipient) {
                Mail::to($recipient)->queue(new NewContactMessage($message));
            }
        } catch (Throwable $e) {
            Log::error('Contact form failed', ['exception' => $e]);

            return back()->with('error', true);
        }

        return back()->with('success', true);
    }

    private function looksLikeSpam(ContactRequest $request): bool
    {
        if (filled($request->input('website'))) {
            return true;
        }

        try {
            $renderedAt = (int) Crypt::decryptString((string) $request->input('form_token'));
        } catch (DecryptException) {
            return true;
        }

        return now()->timestamp - $renderedAt < self::MIN_FILL_SECONDS;
    }
}
