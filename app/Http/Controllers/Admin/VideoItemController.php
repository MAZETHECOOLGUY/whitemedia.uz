<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\VideoItem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VideoItemController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/VideoItems/Index', [
            'items' => VideoItem::orderBy('sort')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/VideoItems/Edit', ['item' => null]);
    }

    public function store(Request $request)
    {
        VideoItem::create($this->validated($request));

        return redirect()->route('admin.video-items.index')->with('success', 'Saqlandi.');
    }

    public function edit(VideoItem $videoItem)
    {
        return Inertia::render('Admin/VideoItems/Edit', ['item' => $videoItem]);
    }

    public function update(Request $request, VideoItem $videoItem)
    {
        $videoItem->update($this->validated($request));

        return redirect()->route('admin.video-items.index')->with('success', 'Saqlandi.');
    }

    public function destroy(VideoItem $videoItem)
    {
        $videoItem->delete();

        return redirect()->route('admin.video-items.index')->with('success', "O'chirildi.");
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'tag' => ['required', 'string', 'max:255'],
            'title' => ['required', 'string', 'max:255'],
            'duration' => ['required', 'string', 'max:16'],
            'gradient_from' => ['required', 'string', 'max:32'],
            'gradient_to' => ['required', 'string', 'max:32'],
            'url' => ['nullable', 'url', 'max:500'],
            'sort' => ['nullable', 'integer'],
            'active' => ['nullable', 'boolean'],
        ]);
    }
}
