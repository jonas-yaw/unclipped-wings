<?php

namespace Database\Seeders;

use App\Models\Programme;
use Illuminate\Database\Seeder;

class ProgrammeSeeder extends Seeder
{
    public function run(): void
    {
        $programmes = [
            [
                'title' => 'Counselling and emotional support',
                'description' => 'Providing a supportive space for individuals, both male and female, to receive guidance and emotional support.',
                'image' => '/images/focus-partners.jpg',
                'image_position' => '50% 25%',
            ],
            [
                'title' => 'Mentorship',
                'description' => 'Encouraging personal growth, confidence and empowerment through guidance and meaningful connections.',
                'image' => '/images/collage-selfie.jpg',
                'image_position' => '50% 45%',
            ],
            [
                'title' => 'Community care and outreach',
                'description' => 'Providing practical assistance and essential supplies to individuals and families in need.',
                'image' => '/images/focus-community.jpg',
                'image_position' => '45% 70%',
            ],
        ];

        foreach ($programmes as $i => $programme) {
            Programme::create([...$programme, 'sort_order' => $i + 1, 'is_published' => true]);
        }
    }
}
