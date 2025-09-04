<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Pev;
use Illuminate\Database\Seeder;

class PevSeeder extends Seeder
{
    /**
     * Run the database seeder.
     */
    public function run(): void
    {
        // Create some test users if they don't exist
        $users = User::all();
        
        if ($users->count() < 3) {
            $users = User::factory(3)->create();
        }

        // Create PEVs for each user
        foreach ($users as $user) {
            // Create 2-5 PEVs per user
            $count = random_int(2, 5);
            
            Pev::factory($count)->create([
                'user_id' => $user->id,
            ]);
        }

        // Create some additional PEVs with specific statuses
        Pev::factory(5)->active()->create();
        Pev::factory(2)->expired()->create();
        Pev::factory(2)->suspended()->create();
    }
}