<?php

namespace Database\Seeders;

use App\Models\Tag;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class TagSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $tags = [
            ['name' => 'Laravel'],
            ['name' => 'PostgreSQL'],
            ['name' => 'JavaScript'],
            ['name' => 'Tailwind'],
            ['name' => 'React'],
            ['name' => 'Figma'],
            ['name' => 'SQLite'],
            ['name' => 'Scrum'],
            ['name' => 'Data Analysis'],
            ['name' => 'Deep Dive'],
        ];

        $storedTags = Tag::upsert($tags, uniqueBy: ['name']);
    }
}
