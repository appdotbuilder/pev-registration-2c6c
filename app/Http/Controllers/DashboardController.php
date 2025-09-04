<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Pev;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the authenticated user's dashboard.
     */
    public function index(Request $request)
    {
        $userPevs = Pev::where('user_id', $request->user()->id)
            ->latest()
            ->limit(5)
            ->get();

        $stats = [
            'total' => Pev::where('user_id', $request->user()->id)->count(),
            'active' => Pev::where('user_id', $request->user()->id)->where('status', 'active')->count(),
            'expired' => Pev::where('user_id', $request->user()->id)->expired()->count(),
            'expiring_soon' => Pev::where('user_id', $request->user()->id)
                ->where('expiration_date', '>', now())
                ->where('expiration_date', '<', now()->addDays(30))
                ->count(),
        ];

        return Inertia::render('dashboard', [
            'userPevs' => $userPevs,
            'stats' => $stats,
        ]);
    }
}