<?php

namespace App\Models;

use App\Models\Concerns\ActiveSortable;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    use ActiveSortable;

    protected $fillable = [
        'initials', 'name', 'role', 'city', 'avatar_color',
        'stars', 'content', 'sort', 'active',
    ];

    protected $casts = [
        'active' => 'boolean',
        'sort' => 'integer',
        'stars' => 'integer',
    ];
}
