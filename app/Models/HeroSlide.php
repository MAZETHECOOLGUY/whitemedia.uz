<?php

namespace App\Models;

use App\Models\Concerns\ActiveSortable;
use Illuminate\Database\Eloquent\Model;

class HeroSlide extends Model
{
    use ActiveSortable;

    protected $fillable = [
        'product_slug', 'pill',
        'title_before', 'highlight1', 'middle', 'highlight2', 'title_after',
        'description', 'image', 'badges', 'cta_label',
        'sort', 'active',
    ];

    protected $casts = [
        'badges' => 'array',
        'active' => 'boolean',
        'sort' => 'integer',
    ];
}
