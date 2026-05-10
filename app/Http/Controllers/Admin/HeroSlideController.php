<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HeroSlide;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HeroSlideController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/HeroSlides/Index', [
            'items' => HeroSlide::orderBy('sort')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/HeroSlides/Edit', ['item' => null]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        $data['image'] = $this->handleImage($request, null);
        HeroSlide::create($data);

        return redirect()->route('admin.hero-slides.index')->with('success', 'Saqlandi.');
    }

    public function edit(HeroSlide $heroSlide)
    {
        return Inertia::render('Admin/HeroSlides/Edit', ['item' => $heroSlide]);
    }

    public function update(Request $request, HeroSlide $heroSlide)
    {
        $data = $this->validated($request);
        $data['image'] = $this->handleImage($request, $heroSlide->image);
        $heroSlide->update($data);

        return redirect()->route('admin.hero-slides.index')->with('success', 'Saqlandi.');
    }

    public function destroy(HeroSlide $heroSlide)
    {
        $heroSlide->delete();

        return redirect()->route('admin.hero-slides.index')->with('success', "O'chirildi.");
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'product_slug' => ['nullable', 'string', 'max:255'],
            'pill' => ['required', 'string', 'max:255'],
            'title_before' => ['nullable', 'string', 'max:255'],
            'highlight1' => ['nullable', 'string', 'max:255'],
            'middle' => ['nullable', 'string', 'max:255'],
            'highlight2' => ['nullable', 'string', 'max:255'],
            'title_after' => ['nullable', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'badges' => ['nullable', 'array', 'max:3'],
            'badges.*.icon' => ['required_with:badges', 'string'],
            'badges.*.strong' => ['required_with:badges', 'string'],
            'badges.*.small' => ['nullable', 'string'],
            'cta_label' => ['required', 'string', 'max:255'],
            'sort' => ['nullable', 'integer'],
            'active' => ['nullable', 'boolean'],
        ]);
    }

    private function handleImage(Request $request, ?string $current): ?string
    {
        if ($request->hasFile('image')) {
            return $request->file('image')->store('hero', 'public');
        }

        return $current;
    }
}
