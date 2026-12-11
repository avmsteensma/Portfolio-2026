<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Models\Tag;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {        
        $projectData = [
            [
                'title' => 'Portfolio',
                'image' => 'portfolio.webp',
                'git_url' => 'https://github.com/avmsteensma/Portfolio-2026',
                'url' => '/',
                'tags' => ['Laravel', 'React', 'Tailwind', 'Figma', 'SQLite']
            ],
            [
                'title' => 'On The Move',
                'image' => 'on-the-move.webp',
                'git_url' => 'https://github.com/Scamspio/scrum_project_on_the_move',
                'url' => 'https://wanderonthemove.timvanloo.nl/',
                'tags' => ['Laravel', 'JavaScript', 'Tailwind', 'SQLite', 'Scrum']
            ],
            [
                'title' => 'Lifelines vragenlijst',
                'image' => 'lifelines.webp',
                'git_url' => 'https://github.com/avmsteensma/Lifelines_Vragenlijst',
                'url' => NULL,
                'tags' => ['Data Analysis', 'JavaScript', 'Tailwind', 'Figma', 'Deep Dive']
            ],
            [
                'title' => 'Kleierbal webshop',
                'image' => 'kleierbal.webp',
                'git_url' => 'https://github.com/avmsteensma/deepdive_kleierbal_2025',
                'url' => NULL,
                'tags' => ['JavaScript', 'Tailwind', 'Figma', 'Deep Dive']
            ],
        ];


        foreach ($projectData as $data) {
            $tags = $data['tags'];
            unset($data['tags']);

            $project = Project::updateOrCreate(['title' => $data['title']], $data);

            $project->tags()->sync(Tag::whereIn('name', $tags)->pluck('id'));
        }
    }
}
