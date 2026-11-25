<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            AdminUserSeeder::class,
            SettingSeeder::class,
            StorySeeder::class,
            ProgrammeSeeder::class,
            ActivitySeeder::class,
        ]);
    }
}
