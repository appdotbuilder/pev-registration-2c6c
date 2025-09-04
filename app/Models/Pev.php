<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * App\Models\Pev
 *
 * @property int $id
 * @property int $user_id
 * @property string $make
 * @property string $model
 * @property int $year
 * @property string $vin
 * @property string $license_plate
 * @property string $owner_name
 * @property string $owner_address
 * @property string $owner_email
 * @property string|null $owner_phone
 * @property \Illuminate\Support\Carbon $registration_date
 * @property \Illuminate\Support\Carbon $expiration_date
 * @property string $status
 * @property string|null $notes
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\User $user
 * @property-read \Illuminate\Database\Eloquent\Collection|\App\Models\OwnershipTransfer[] $transfers
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|Pev newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Pev newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|Pev query()
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereUserId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereMake($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereModel($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereYear($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereVin($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereLicensePlate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereOwnerName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereOwnerAddress($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereOwnerEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereOwnerPhone($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereRegistrationDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereExpirationDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|Pev active()
 * @method static \Illuminate\Database\Eloquent\Builder|Pev expired()
 * @method static \Illuminate\Database\Eloquent\Builder|Pev search($term)
 * @method static \Database\Factories\PevFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class Pev extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'user_id',
        'make',
        'model',
        'year',
        'vin',
        'license_plate',
        'owner_name',
        'owner_address',
        'owner_email',
        'owner_phone',
        'registration_date',
        'expiration_date',
        'status',
        'notes',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'registration_date' => 'date',
        'expiration_date' => 'date',
        'year' => 'integer',
        'user_id' => 'integer',
    ];

    /**
     * Get the user that owns the PEV.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the ownership transfers for the PEV.
     */
    public function transfers(): HasMany
    {
        return $this->hasMany(OwnershipTransfer::class);
    }

    /**
     * Scope a query to only include active PEVs.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'active');
    }

    /**
     * Scope a query to only include expired PEVs.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeExpired($query)
    {
        return $query->where('expiration_date', '<', now());
    }

    /**
     * Scope a query to search PEVs by various fields.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @param  string  $term
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeSearch($query, $term)
    {
        return $query->where(function ($q) use ($term) {
            $q->where('make', 'like', "%{$term}%")
              ->orWhere('model', 'like', "%{$term}%")
              ->orWhere('vin', 'like', "%{$term}%")
              ->orWhere('license_plate', 'like', "%{$term}%")
              ->orWhere('owner_name', 'like', "%{$term}%");
        });
    }

    /**
     * Check if the PEV registration is expired.
     *
     * @return bool
     */
    public function isExpired(): bool
    {
        return $this->expiration_date < now()->toDateString();
    }

    /**
     * Get the full vehicle name.
     *
     * @return string
     */
    public function getFullNameAttribute(): string
    {
        return "{$this->year} {$this->make} {$this->model}";
    }
}