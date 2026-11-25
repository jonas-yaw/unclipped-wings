<?php

namespace App\Http\Requests\Admin;

use App\Models\Activity;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ActivityRequest extends FormRequest
{
    public const ICONS = ['chat', 'gift', 'heart', 'people'];

    public function authorize(): bool
    {
        $activity = $this->route('activity');

        return $activity instanceof Activity
            ? $this->user()->can('update', $activity)
            : $this->user()->can('create', Activity::class);
    }

    protected function prepareForValidation(): void
    {
        $this->merge(['is_published' => $this->boolean('is_published')]);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'icon' => ['required', Rule::in(self::ICONS)],
            'is_published' => ['boolean'],
        ];
    }
}
