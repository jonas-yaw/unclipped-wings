<?php

namespace App\Http\Requests\Site;

use Closure;
use Illuminate\Foundation\Http\FormRequest;

class ContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'first_name' => ['required', 'string', 'max:80'],
            'last_name' => ['nullable', 'string', 'max:80'],
            'contact' => ['required', 'string', 'max:120', function (string $attribute, mixed $value, Closure $fail) {
                if (! self::isEmail($value) && ! self::isPhone($value)) {
                    $fail('Enter a valid email address or phone number.');
                }
            }],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
            'website' => ['nullable'],
            'form_token' => ['nullable', 'string'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'first_name' => 'first name',
            'last_name' => 'last name',
            'contact' => 'email or phone number',
        ];
    }

    public static function isEmail(mixed $value): bool
    {
        return is_string($value) && filter_var($value, FILTER_VALIDATE_EMAIL) !== false;
    }

    public static function isPhone(mixed $value): bool
    {
        return is_string($value)
            && preg_match('/^\+?[\d\s\-().]+$/', $value) === 1
            && preg_match_all('/\d/', $value) >= 7
            && preg_match_all('/\d/', $value) <= 15;
    }
}
