<?php

namespace App\Http\Requests\Admin;

use App\Models\Programme;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class ProgrammeRequest extends FormRequest
{
    public function authorize(): bool
    {
        $programme = $this->route('programme');

        return $programme instanceof Programme
            ? $this->user()->can('update', $programme)
            : $this->user()->can('create', Programme::class);
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'slug' => Str::slug((string) ($this->input('slug') ?: $this->input('title'))),
            'image_position' => Str::squish((string) $this->input('image_position')),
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
            'slug' => ['required', 'string', 'max:255', Rule::unique('programmes', 'slug')->ignore($this->route('programme'))],
            'description' => ['required', 'string'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:4096'],
            // CSS object-position: keywords, percentages and lengths only.
            'image_position' => ['required', 'string', 'max:40', 'regex:/^[a-z0-9.%\- ]+$/i'],
            'is_published' => ['boolean'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'image.max' => 'The image must be 4 MB or smaller.',
            'image.mimes' => 'The image must be a JPG, PNG or WebP file.',
            'image_position.regex' => 'Use a position like “50% 30%” or “center top”.',
        ];
    }
}
