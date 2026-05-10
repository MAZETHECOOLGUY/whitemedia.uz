<?php

namespace App\Models;

use App\Models\Concerns\ActiveSortable;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use ActiveSortable;

    protected $fillable = [
        'slug', 'name', 'tag', 'tag_bg', 'tag_color',
        'image', 'description', 'long_description',
        'composition', 'usage', 'warnings',
        'link_color', 'sort', 'active',
    ];

    protected $casts = [
        'active' => 'boolean',
        'sort' => 'integer',
        'composition' => 'array',
    ];
}
