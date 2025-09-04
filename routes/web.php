<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OwnershipTransferController;
use App\Http\Controllers\PevController;
use App\Http\Controllers\SearchController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/health-check', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
    ]);
})->name('health-check');

// Home page with PEV dashboard
Route::get('/', [HomeController::class, 'index'])->name('home');

// Public PEV search
Route::get('/search', [SearchController::class, 'create'])->name('search.create');
Route::get('/search/results', [SearchController::class, 'index'])->name('search.index');
Route::get('/pevs/{pev}/public', [PevController::class, 'show'])->name('pevs.public');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // PEV management routes
    Route::resource('pevs', PevController::class);
    
    // Ownership transfer routes
    Route::get('/pevs/{pev}/transfer', [OwnershipTransferController::class, 'create'])->name('ownership-transfers.create');
    Route::post('/pevs/{pev}/transfer', [OwnershipTransferController::class, 'store'])->name('ownership-transfers.store');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
