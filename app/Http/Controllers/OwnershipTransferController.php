<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\TransferOwnershipRequest;
use App\Models\Pev;
use App\Models\OwnershipTransfer;
use App\Models\User;
use Inertia\Inertia;

class OwnershipTransferController extends Controller
{
    /**
     * Show the form for transferring ownership.
     */
    public function create(Pev $pev)
    {
        // Only allow owner to transfer
        if ($pev->user_id !== auth()->user()->id) {
            abort(403);
        }

        return Inertia::render('pevs/transfer', [
            'pev' => $pev,
        ]);
    }

    /**
     * Process ownership transfer.
     */
    public function store(TransferOwnershipRequest $request, Pev $pev)
    {
        // Only allow owner to transfer
        if ($pev->user_id !== $request->user()->id) {
            abort(403);
        }

        // Find or create the new owner user
        $newOwner = User::firstOrCreate(
            ['email' => $request->new_owner_email],
            [
                'name' => $request->new_owner_name,
                'password' => bcrypt('temporary_password_' . time()),
            ]
        );

        // Create transfer record
        $transfer = OwnershipTransfer::create([
            'pev_id' => $pev->id,
            'from_user_id' => $request->user()->id,
            'to_user_id' => $newOwner->id,
            'previous_owner_name' => $pev->owner_name,
            'previous_owner_address' => $pev->owner_address,
            'new_owner_name' => $request->new_owner_name,
            'new_owner_address' => $request->new_owner_address,
            'new_owner_email' => $request->new_owner_email,
            'new_owner_phone' => $request->new_owner_phone,
            'transfer_date' => $request->transfer_date,
            'notes' => $request->notes,
            'status' => 'completed',
        ]);

        // Update PEV ownership and details
        $pev->update([
            'user_id' => $newOwner->id,
            'owner_name' => $request->new_owner_name,
            'owner_address' => $request->new_owner_address,
            'owner_email' => $request->new_owner_email,
            'owner_phone' => $request->new_owner_phone,
            'status' => 'transferred',
        ]);

        return redirect()->route('pevs.index')
            ->with('success', 'Ownership transfer completed successfully.');
    }
}