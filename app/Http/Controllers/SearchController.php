<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Pev;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SearchController extends Controller
{
    /**
     * Search for PEVs (public search for basic info).
     */
    public function index(Request $request)
    {
        $request->validate([
            'search' => 'required|string|min:3',
        ]);

        $pevs = Pev::search($request->search)
            ->select(['id', 'make', 'model', 'year', 'license_plate', 'status'])
            ->active()
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('pevs/search', [
            'pevs' => $pevs,
            'search' => $request->search,
        ]);
    }

    /**
     * Show the search form.
     */
    public function create()
    {
        return Inertia::render('pevs/search');
    }
}