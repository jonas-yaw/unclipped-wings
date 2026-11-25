<?php

namespace App\Models\Concerns;

use Illuminate\Support\Str;

trait HasSlug
{
    protected static function bootHasSlug(): void
    {
        static::creating(function (self $model) {
            $model->slug = static::uniqueSlug($model->slug ?: $model->title);
        });
    }

    protected static function uniqueSlug(string $value): string
    {
        $base = Str::slug($value);
        $slug = $base;
        $i = 2;

        while (static::withoutGlobalScopes()->where('slug', $slug)->exists()) {
            $slug = "{$base}-{$i}";
            $i++;
        }

        return $slug;
    }
}
