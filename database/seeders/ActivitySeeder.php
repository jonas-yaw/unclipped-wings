<?php

namespace Database\Seeders;

use App\Models\Activity;
use Illuminate\Database\Seeder;

class ActivitySeeder extends Seeder
{
    public function run(): void
    {
        $activities = [
            [
                'title' => 'Counselling and mentorship',
                'description' => 'Individual support for men and women.',
                'icon' => 'chat',
            ],
            [
                'title' => 'October community outreach',
                'description' => 'Distribution of essential food and household supplies to community members.',
                'icon' => 'gift',
            ],
        ];

        foreach ($activities as $i => $activity) {
            Activity::create([...$activity, 'sort_order' => $i + 1, 'is_published' => true]);
        }
    }
}
