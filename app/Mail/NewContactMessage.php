<?php

namespace App\Mail;

use App\Http\Requests\Site\ContactRequest;
use App\Models\ContactMessage;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewContactMessage extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public ContactMessage $contactMessage) {}

    public function envelope(): Envelope
    {
        $name = trim($this->contactMessage->first_name.' '.$this->contactMessage->last_name);

        return new Envelope(
            subject: 'New message from '.$name,
            replyTo: ContactRequest::isEmail($this->contactMessage->contact)
                ? [new Address($this->contactMessage->contact, $name)]
                : [],
        );
    }

    public function content(): Content
    {
        return new Content(text: 'mail.new-contact-message');
    }
}
