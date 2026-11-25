New message from the Unclipped Wings website.

Name: {{ trim($contactMessage->first_name.' '.$contactMessage->last_name) }}
Contact: {{ $contactMessage->contact }}
Sent: {{ $contactMessage->created_at->format('j F Y, H:i') }}

{{ $contactMessage->message }}
