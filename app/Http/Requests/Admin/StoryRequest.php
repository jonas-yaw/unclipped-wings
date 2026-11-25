<?php

namespace App\Http\Requests\Admin;

use App\Models\Story;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class StoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        $story = $this->route('story');

        return $story instanceof Story
            ? $this->user()->can('update', $story)
            : $this->user()->can('create', Story::class);
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'slug' => Str::slug((string) ($this->input('slug') ?: $this->input('title'))),
            'is_published' => $this->boolean('is_published'),
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'slug' => ['required', 'string', 'max:255', Rule::unique('stories', 'slug')->ignore($this->route('story'))],
            'excerpt' => ['nullable', 'string', 'max:300'],
            'body' => ['required', 'string'],
            'privacy_note' => ['required', 'string', 'max:255'],
            'tint' => ['required', Rule::in(['blush', 'sage', 'sand', 'blue'])],
            'is_published' => ['boolean'],
            'published_at' => ['nullable', 'date', 'required_if:is_published,true'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'published_at.required_if' => 'Choose a published date.',
        ];
    }
}
