<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        $settings = [
            'phone' => '+233 54 2939444',
            'email' => 'info@unclippedwings.com',
            'address' => 'Accra, Ghana',
            'emergency_number' => null,
            'instagram_url' => 'https://instagram.com/',
            'facebook_url' => 'https://facebook.com/',
            'notify_email' => 'info@unclippedwings.com',
        ];

        foreach ($settings as $key => $value) {
            Setting::updateOrCreate(['key' => $key], ['value' => $value]);
        }
    }
}
