<?php

namespace Database\Factories;

use App\Models\Pev;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\OwnershipTransfer>
 */
class OwnershipTransferFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'pev_id' => Pev::factory(),
            'from_user_id' => User::factory(),
            'to_user_id' => User::factory(),
            'previous_owner_name' => fake()->name(),
            'previous_owner_address' => fake()->address(),
            'new_owner_name' => fake()->name(),
            'new_owner_address' => fake()->address(),
            'new_owner_email' => fake()->unique()->safeEmail(),
            'new_owner_phone' => fake()->phoneNumber(),
            'transfer_date' => fake()->dateTimeBetween('-1 year', 'now'),
            'status' => fake()->randomElement(['pending', 'completed', 'cancelled']),
            'notes' => fake()->boolean(30) ? fake()->sentence() : null,
        ];
    }

    /**
     * Indicate that the transfer is pending.
     */
    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'pending',
        ]);
    }

    /**
     * Indicate that the transfer is completed.
     */
    public function completed(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'completed',
        ]);
    }

    /**
     * Indicate that the transfer is cancelled.
     */
    public function cancelled(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'cancelled',
        ]);
    }
}