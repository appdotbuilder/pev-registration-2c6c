<?php

use App\Models\Pev;
use App\Models\User;

it('allows authenticated user to view dashboard', function () {
    $user = User::factory()->create();
    Pev::factory(3)->create(['user_id' => $user->id]);

    $response = $this->actingAs($user)->get('/dashboard');

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => 
        $page->component('dashboard')
            ->has('userPevs')
            ->has('stats')
    );
});

it('allows user to create pev', function () {
    $user = User::factory()->create();

    $pevData = [
        'make' => 'Tesla',
        'model' => 'Model 3',
        'year' => 2023,
        'vin' => 'ABCDEFGH123456789',
        'license_plate' => 'ABC1234',
        'owner_name' => 'John Doe',
        'owner_address' => '123 Main St, City, State 12345',
        'owner_email' => 'john@example.com',
        'owner_phone' => '555-123-4567',
        'registration_date' => '2024-01-01',
        'expiration_date' => '2025-01-01',
        'notes' => 'Test notes',
    ];

    $response = $this->actingAs($user)->post('/pevs', $pevData);

    $response->assertRedirect();
    $this->assertDatabaseHas('pevs', [
        'make' => 'Tesla',
        'model' => 'Model 3',
        'vin' => 'ABCDEFGH123456789',
        'user_id' => $user->id,
    ]);
});

it('allows user to view their pevs', function () {
    $user = User::factory()->create();
    $pev = Pev::factory()->create(['user_id' => $user->id]);

    $response = $this->actingAs($user)->get('/pevs');

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => 
        $page->component('pevs/index')
            ->has('pevs.data', 1)
    );
});

it('allows user to view pev details', function () {
    $user = User::factory()->create();
    $pev = Pev::factory()->create(['user_id' => $user->id]);

    $response = $this->actingAs($user)->get("/pevs/{$pev->id}");

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => 
        $page->component('pevs/show')
            ->where('pev.id', $pev->id)
            ->where('canEdit', true)
    );
});

it('allows user to update their pev', function () {
    $user = User::factory()->create();
    $pev = Pev::factory()->create(['user_id' => $user->id]);

    $updateData = [
        'make' => 'BMW',
        'model' => 'i4',
        'year' => $pev->year,
        'vin' => $pev->vin,
        'license_plate' => $pev->license_plate,
        'owner_name' => 'Updated Name',
        'owner_address' => $pev->owner_address,
        'owner_email' => $pev->owner_email,
        'owner_phone' => $pev->owner_phone,
        'registration_date' => $pev->registration_date->format('Y-m-d'),
        'expiration_date' => $pev->expiration_date->format('Y-m-d'),
        'status' => 'active',
        'notes' => 'Updated notes',
    ];

    $response = $this->actingAs($user)->put("/pevs/{$pev->id}", $updateData);

    $response->assertRedirect();
    $this->assertDatabaseHas('pevs', [
        'id' => $pev->id,
        'make' => 'BMW',
        'model' => 'i4',
        'owner_name' => 'Updated Name',
    ]);
});

it('prevents user from viewing other users pevs', function () {
    $user1 = User::factory()->create();
    $user2 = User::factory()->create();
    $pev = Pev::factory()->create(['user_id' => $user2->id]);

    $response = $this->actingAs($user1)->get("/pevs/{$pev->id}/edit");

    $response->assertStatus(403);
});

it('allows public search to work', function () {
    Pev::factory()->create([
        'make' => 'Tesla',
        'model' => 'Model S',
        'status' => 'active',
    ]);

    $response = $this->get('/search/results?search=Tesla');

    $response->assertStatus(200);
    $response->assertInertia(fn ($page) => 
        $page->component('pevs/search')
            ->has('pevs.data', 1)
    );
});

it('requires vin to be unique', function () {
    $user = User::factory()->create();
    $existingPev = Pev::factory()->create();

    $pevData = [
        'make' => 'Tesla',
        'model' => 'Model 3',
        'year' => 2023,
        'vin' => $existingPev->vin, // Same VIN
        'license_plate' => 'DEF5678',
        'owner_name' => 'John Doe',
        'owner_address' => '123 Main St, City, State 12345',
        'owner_email' => 'john@example.com',
        'owner_phone' => '555-123-4567',
        'registration_date' => '2024-01-01',
        'expiration_date' => '2025-01-01',
    ];

    $response = $this->actingAs($user)->post('/pevs', $pevData);

    $response->assertSessionHasErrors(['vin']);
});

it('requires license plate to be unique', function () {
    $user = User::factory()->create();
    $existingPev = Pev::factory()->create();

    $pevData = [
        'make' => 'Tesla',
        'model' => 'Model 3',
        'year' => 2023,
        'vin' => 'UNIQUEVIN12345678',
        'license_plate' => $existingPev->license_plate, // Same license plate
        'owner_name' => 'John Doe',
        'owner_address' => '123 Main St, City, State 12345',
        'owner_email' => 'john@example.com',
        'owner_phone' => '555-123-4567',
        'registration_date' => '2024-01-01',
        'expiration_date' => '2025-01-01',
    ];

    $response = $this->actingAs($user)->post('/pevs', $pevData);

    $response->assertSessionHasErrors(['license_plate']);
});

it('allows ownership transfer to work', function () {
    $currentOwner = User::factory()->create();
    $pev = Pev::factory()->create([
        'user_id' => $currentOwner->id,
        'status' => 'active',
    ]);

    $transferData = [
        'new_owner_name' => 'New Owner',
        'new_owner_address' => '456 New St, City, State 67890',
        'new_owner_email' => 'newowner@example.com',
        'new_owner_phone' => '555-987-6543',
        'transfer_date' => '2024-01-15',
        'notes' => 'Sale transfer',
    ];

    $response = $this->actingAs($currentOwner)
        ->post(route('ownership-transfers.store', $pev->id), $transferData);

    $response->assertRedirect('/pevs');
    
    // Check that PEV ownership was updated
    $pev->refresh();
    expect($pev->owner_name)->toBe('New Owner');
    expect($pev->owner_email)->toBe('newowner@example.com');
    expect($pev->status)->toBe('transferred');
    
    // Check that transfer record was created
    $this->assertDatabaseHas('ownership_transfers', [
        'pev_id' => $pev->id,
        'from_user_id' => $currentOwner->id,
        'new_owner_name' => 'New Owner',
        'status' => 'completed',
    ]);
});