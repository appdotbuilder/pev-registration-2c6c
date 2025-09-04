<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Pev;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeController extends Controller
{
    /**
     * Display the home page with PEV dashboard.
     */
    public function index(Request $request)
    {
        if ($request->user()) {
            // Redirect authenticated users to dashboard
            return redirect()->route('dashboard');
        }

        // Guest user - show welcome page
        return Inertia::render('welcome');
    }
}