<?php

namespace Database\Factories;

use App\Models\Story;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Story>
 */
class StoryFactory extends Factory
{
    public function definition(): array
    {
        return [
            'title' => fake()->sentence(),
            'excerpt' => fake()->sentence(),
            'body' => fake()->paragraph()."\n\n".fake()->paragraph(),
            'tint' => fake()->randomElement(['blush', 'sage', 'sand', 'blue']),
            'is_published' => true,
            'published_at' => now()->subDay(),
            'sort_order' => 0,
        ];
    }
}
