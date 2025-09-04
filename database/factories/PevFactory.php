<?php

namespace Database\Factories;

use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Pev>
 */
class PevFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $makes = ['Tesla', 'BMW', 'Audi', 'Mercedes-Benz', 'Volkswagen', 'Ford', 'Chevrolet', 'Nissan', 'Hyundai', 'Kia'];
        $models = [
            'Tesla' => ['Model S', 'Model 3', 'Model X', 'Model Y'],
            'BMW' => ['i3', 'i4', 'iX', 'i7'],
            'Audi' => ['e-tron', 'e-tron GT', 'Q4 e-tron'],
            'Mercedes-Benz' => ['EQS', 'EQC', 'EQA', 'EQB'],
            'Volkswagen' => ['ID.4', 'ID.3', 'e-Golf'],
            'Ford' => ['Mustang Mach-E', 'F-150 Lightning'],
            'Chevrolet' => ['Bolt EV', 'Bolt EUV'],
            'Nissan' => ['Leaf', 'Ariya'],
            'Hyundai' => ['IONIQ 5', 'Kona Electric'],
            'Kia' => ['EV6', 'Niro EV', 'Soul EV']
        ];

        $make = fake()->randomElement($makes);
        $model = fake()->randomElement($models[$make]);

        return [
            'user_id' => User::factory(),
            'make' => $make,
            'model' => $model,
            'year' => fake()->numberBetween(2015, 2024),
            'vin' => strtoupper(fake()->regexify('[A-HJ-NPR-Z0-9]{17}')),
            'license_plate' => strtoupper(fake()->regexify('[A-Z]{3}[0-9]{4}')),
            'owner_name' => fake()->name(),
            'owner_address' => fake()->address(),
            'owner_email' => fake()->unique()->safeEmail(),
            'owner_phone' => fake()->phoneNumber(),
            'registration_date' => fake()->dateTimeBetween('-2 years', 'now'),
            'expiration_date' => fake()->dateTimeBetween('now', '+2 years'),
            'status' => fake()->randomElement(['active', 'expired', 'suspended']),
            'notes' => fake()->boolean(30) ? fake()->sentence() : null,
        ];
    }

    /**
     * Indicate that the PEV is active.
     */
    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'active',
            'expiration_date' => fake()->dateTimeBetween('now', '+2 years'),
        ]);
    }

    /**
     * Indicate that the PEV is expired.
     */
    public function expired(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'expired',
            'expiration_date' => fake()->dateTimeBetween('-1 year', 'now'),
        ]);
    }

    /**
     * Indicate that the PEV is suspended.
     */
    public function suspended(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => 'suspended',
        ]);
    }
}