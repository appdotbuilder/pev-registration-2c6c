<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StorePevRequest;
use App\Http\Requests\UpdatePevRequest;
use App\Http\Requests\TransferOwnershipRequest;
use App\Models\Pev;
use App\Models\OwnershipTransfer;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PevController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Pev::with('user')
            ->where('user_id', $request->user()->id)
            ->latest();

        if ($request->filled('search')) {
            $query->search($request->search);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $pevs = $query->paginate(10)->withQueryString();

        return Inertia::render('pevs/index', [
            'pevs' => $pevs,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('pevs/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePevRequest $request)
    {
        $pev = Pev::create([
            ...$request->validated(),
            'user_id' => $request->user()->id,
        ]);

        return redirect()->route('pevs.show', $pev)
            ->with('success', 'PEV registered successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Pev $pev)
    {
        // Check if user can view this PEV (owner or public view)
        $canEdit = auth()->user() && $pev->user_id === auth()->user()->id;

        $pev->load(['user', 'transfers.fromUser', 'transfers.toUser']);

        return Inertia::render('pevs/show', [
            'pev' => $pev,
            'canEdit' => $canEdit,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Pev $pev)
    {
        // Only allow owner to edit
        if ($pev->user_id !== auth()->user()->id) {
            abort(403);
        }

        return Inertia::render('pevs/edit', [
            'pev' => $pev,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdatePevRequest $request, Pev $pev)
    {
        // Only allow owner to update
        if ($pev->user_id !== $request->user()->id) {
            abort(403);
        }

        $pev->update($request->validated());

        return redirect()->route('pevs.show', $pev)
            ->with('success', 'PEV information updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Pev $pev)
    {
        // Only allow owner to delete
        if ($pev->user_id !== auth()->user()->id) {
            abort(403);
        }

        $pev->delete();

        return redirect()->route('pevs.index')
            ->with('success', 'PEV registration deleted successfully.');
    }




}