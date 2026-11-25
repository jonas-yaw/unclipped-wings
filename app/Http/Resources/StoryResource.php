<?php

namespace App\Http\Resources;

use App\Models\Story;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Str;

/** @mixin Story */
class StoryResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'excerpt' => $this->excerpt ?: Str::limit($this->body, 160),
            'paragraphs' => array_values(array_filter(array_map('trim', preg_split('/\R\s*\R/', $this->body)))),
            'privacy_note' => $this->privacy_note,
            'tint' => $this->tint,
            'published_at' => $this->published_at?->toDateString(),
        ];
    }
}
