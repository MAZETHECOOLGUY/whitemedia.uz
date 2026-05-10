<?php

namespace App\Models;

use App\Models\Concerns\ActiveSortable;
use Illuminate\Database\Eloquent\Model;

class Certificate extends Model
{
    use ActiveSortable;

    protected $fillable = ['mark', 'title', 'subtitle', 'file', 'sort', 'active'];

    protected $casts = [
        'active' => 'boolean',
        'sort' => 'integer',
    ];
}
