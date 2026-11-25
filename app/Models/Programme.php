<?php

namespace App\Models;

use App\Models\Concerns\HasSlug;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Programme extends Model
{
    use HasSlug;

    protected $fillable = [
        'title',
        'slug',
        'description',
        'image',
        'image_position',
        'sort_order',
        'is_published',
    ];

    protected function casts(): array
    {
        return [
            'is_published' => 'boolean',
            'sort_order' => 'integer',
        ];
    }

    protected static function booted(): void
    {
        static::addGlobalScope('ordered', fn (Builder $query) => $query->orderBy('sort_order'));
    }

    public function scopePublished(Builder $query): void
    {
        $query->where('is_published', true);
    }

    /**
     * Seeded images are stored as public paths ("/images/..."); admin uploads
     * are stored as paths on the public disk.
     */
    protected function imageUrl(): Attribute
    {
        return Attribute::get(function (): ?string {
            if (! $this->image) {
                return null;
            }

            if (Str::startsWith($this->image, ['/', 'http://', 'https://'])) {
                return $this->image;
            }

            // Root-relative, so it works on any host (APP_URL may differ locally).
            return parse_url(Storage::disk('public')->url($this->image), PHP_URL_PATH);
        });
    }
}
