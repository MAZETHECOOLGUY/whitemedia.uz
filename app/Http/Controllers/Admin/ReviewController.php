<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReviewController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Reviews/Index', [
            'items' => Review::orderBy('sort')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Reviews/Edit', ['item' => null]);
    }

    public function store(Request $request)
    {
        Review::create($this->validated($request));

        return redirect()->route('admin.reviews.index')->with('success', 'Saqlandi.');
    }

    public function edit(Review $review)
    {
        return Inertia::render('Admin/Reviews/Edit', ['item' => $review]);
    }

    public function update(Request $request, Review $review)
    {
        $review->update($this->validated($request));

        return redirect()->route('admin.reviews.index')->with('success', 'Saqlandi.');
    }

    public function destroy(Review $review)
    {
        $review->delete();

        return redirect()->route('admin.reviews.index')->with('success', "O'chirildi.");
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'initials' => ['required', 'string', 'max:8'],
            'name' => ['required', 'string', 'max:255'],
            'role' => ['nullable', 'string', 'max:255'],
            'city' => ['nullable', 'string', 'max:255'],
            'avatar_color' => ['required', 'string', 'max:32'],
            'stars' => ['required', 'integer', 'min:1', 'max:5'],
            'content' => ['required', 'string'],
            'sort' => ['nullable', 'integer'],
            'active' => ['nullable', 'boolean'],
        ]);
    }
}
