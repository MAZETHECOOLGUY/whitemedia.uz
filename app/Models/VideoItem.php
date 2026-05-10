<?php

namespace App\Models;

use App\Models\Concerns\ActiveSortable;
use Illuminate\Database\Eloquent\Model;

class VideoItem extends Model
{
    use ActiveSortable;

    protected $fillable = [
        'tag', 'title', 'duration',
        'gradient_from', 'gradient_to', 'url',
        'sort', 'active',
    ];

    protected $casts = [
        'active' => 'boolean',
        'sort' => 'integer',
    ];
}
