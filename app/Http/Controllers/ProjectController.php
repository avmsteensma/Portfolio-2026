<?php

namespace App\Http\Controllers;

use App\Models\Project;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProjectController extends Controller
{
    public function index() 
    {
        return Inertia::render('home', [
            'projects' => Project::with('tags')->get()
        ]);
    }
}
