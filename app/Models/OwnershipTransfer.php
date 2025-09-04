<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * App\Models\OwnershipTransfer
 *
 * @property int $id
 * @property int $pev_id
 * @property int $from_user_id
 * @property int $to_user_id
 * @property string $previous_owner_name
 * @property string $previous_owner_address
 * @property string $new_owner_name
 * @property string $new_owner_address
 * @property string $new_owner_email
 * @property string|null $new_owner_phone
 * @property \Illuminate\Support\Carbon $transfer_date
 * @property string $status
 * @property string|null $notes
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * @property-read \App\Models\Pev $pev
 * @property-read \App\Models\User $fromUser
 * @property-read \App\Models\User $toUser
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer query()
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer wherePevId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereFromUserId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereToUserId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer wherePreviousOwnerName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer wherePreviousOwnerAddress($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereNewOwnerName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereNewOwnerAddress($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereNewOwnerEmail($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereNewOwnerPhone($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereTransferDate($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereStatus($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereNotes($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|OwnershipTransfer whereUpdatedAt($value)
 * @method static \Database\Factories\OwnershipTransferFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class OwnershipTransfer extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'pev_id',
        'from_user_id',
        'to_user_id',
        'previous_owner_name',
        'previous_owner_address',
        'new_owner_name',
        'new_owner_address',
        'new_owner_email',
        'new_owner_phone',
        'transfer_date',
        'status',
        'notes',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'transfer_date' => 'date',
        'pev_id' => 'integer',
        'from_user_id' => 'integer',
        'to_user_id' => 'integer',
    ];

    /**
     * Get the PEV associated with the transfer.
     */
    public function pev(): BelongsTo
    {
        return $this->belongsTo(Pev::class);
    }

    /**
     * Get the user transferring from.
     */
    public function fromUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'from_user_id');
    }

    /**
     * Get the user transferring to.
     */
    public function toUser(): BelongsTo
    {
        return $this->belongsTo(User::class, 'to_user_id');
    }
}