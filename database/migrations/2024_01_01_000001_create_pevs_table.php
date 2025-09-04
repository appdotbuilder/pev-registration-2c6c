<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('pevs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('make')->comment('Vehicle manufacturer');
            $table->string('model')->comment('Vehicle model');
            $table->integer('year')->comment('Manufacturing year');
            $table->string('vin', 17)->unique()->comment('Vehicle Identification Number');
            $table->string('license_plate')->unique()->comment('License plate number');
            $table->string('owner_name')->comment('Current owner name');
            $table->text('owner_address')->comment('Owner address');
            $table->string('owner_email')->comment('Owner email address');
            $table->string('owner_phone')->nullable()->comment('Owner phone number');
            $table->date('registration_date')->comment('Initial registration date');
            $table->date('expiration_date')->comment('Registration expiration date');
            $table->enum('status', ['active', 'expired', 'suspended', 'transferred'])->default('active');
            $table->text('notes')->nullable()->comment('Additional notes');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('make');
            $table->index('model');
            $table->index('year');
            $table->index('vin');
            $table->index('license_plate');
            $table->index('owner_name');
            $table->index('status');
            $table->index(['status', 'expiration_date']);
            $table->index(['user_id', 'status']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pevs');
    }
};