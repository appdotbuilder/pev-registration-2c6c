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
        Schema::create('ownership_transfers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pev_id')->constrained()->onDelete('cascade');
            $table->foreignId('from_user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('to_user_id')->constrained('users')->onDelete('cascade');
            $table->string('previous_owner_name')->comment('Previous owner name');
            $table->text('previous_owner_address')->comment('Previous owner address');
            $table->string('new_owner_name')->comment('New owner name');
            $table->text('new_owner_address')->comment('New owner address');
            $table->string('new_owner_email')->comment('New owner email');
            $table->string('new_owner_phone')->nullable()->comment('New owner phone');
            $table->date('transfer_date')->comment('Date of ownership transfer');
            $table->enum('status', ['pending', 'completed', 'cancelled'])->default('pending');
            $table->text('notes')->nullable()->comment('Transfer notes');
            $table->timestamps();
            
            // Indexes for performance
            $table->index('pev_id');
            $table->index('from_user_id');
            $table->index('to_user_id');
            $table->index('transfer_date');
            $table->index('status');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('ownership_transfers');
    }
};