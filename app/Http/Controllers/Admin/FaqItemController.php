<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\FaqItem;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FaqItemController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/FaqItems/Index', [
            'items' => FaqItem::orderBy('sort')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/FaqItems/Edit', ['item' => null]);
    }

    public function store(Request $request)
    {
        FaqItem::create($this->validated($request));

        return redirect()->route('admin.faq-items.index')->with('success', 'Saqlandi.');
    }

    public function edit(FaqItem $faqItem)
    {
        return Inertia::render('Admin/FaqItems/Edit', ['item' => $faqItem]);
    }

    public function update(Request $request, FaqItem $faqItem)
    {
        $faqItem->update($this->validated($request));

        return redirect()->route('admin.faq-items.index')->with('success', 'Saqlandi.');
    }

    public function destroy(FaqItem $faqItem)
    {
        $faqItem->delete();

        return redirect()->route('admin.faq-items.index')->with('success', "O'chirildi.");
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'question' => ['required', 'string', 'max:500'],
            'answer' => ['required', 'string'],
            'sort' => ['nullable', 'integer'],
            'active' => ['nullable', 'boolean'],
        ]);
    }
}
