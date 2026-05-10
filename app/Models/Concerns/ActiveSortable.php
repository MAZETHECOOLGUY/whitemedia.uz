<?php

namespace App\Models\Concerns;

use Illuminate\Database\Eloquent\Builder;

trait ActiveSortable
{
    public function scopeActive(Builder $q): Builder
    {
        return $q->where('active', true);
    }

    public function scopeOrdered(Builder $q): Builder
    {
        return $q->orderBy('sort');
    }
}
