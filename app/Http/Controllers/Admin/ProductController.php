<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Products/Index', [
            'items' => Product::orderBy('sort')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Products/Edit', ['item' => null]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        $data['image'] = $this->handleImage($request, null);
        Product::create($data);

        return redirect()->route('admin.products.index')->with('success', 'Mahsulot qo\'shildi.');
    }

    public function edit(Product $product)
    {
        return Inertia::render('Admin/Products/Edit', ['item' => $product]);
    }

    public function update(Request $request, Product $product)
    {
        $data = $this->validated($request, $product->id);
        $data['image'] = $this->handleImage($request, $product->image);
        $product->update($data);

        return redirect()->route('admin.products.index')->with('success', 'Saqlandi.');
    }

    public function destroy(Product $product)
    {
        $product->delete();

        return redirect()->route('admin.products.index')->with('success', "O'chirildi.");
    }

    private function validated(Request $request, ?int $id = null): array
    {
        return $request->validate([
            'slug' => ['required', 'string', 'max:255', 'unique:products,slug,'.($id ?? 'NULL').',id'],
            'name' => ['required', 'string', 'max:255'],
            'tag' => ['nullable', 'string', 'max:255'],
            'tag_bg' => ['nullable', 'string', 'max:255'],
            'tag_color' => ['nullable', 'string', 'max:255'],
            'link_color' => ['nullable', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'long_description' => ['nullable', 'string'],
            'composition' => ['nullable', 'array'],
            'composition.*.name' => ['required_with:composition', 'string'],
            'composition.*.dose' => ['required_with:composition', 'string'],
            'composition.*.note' => ['nullable', 'string'],
            'usage' => ['nullable', 'string'],
            'warnings' => ['nullable', 'string'],
            'sort' => ['nullable', 'integer'],
            'active' => ['nullable', 'boolean'],
        ]);
    }

    private function handleImage(Request $request, ?string $current): ?string
    {
        if ($request->hasFile('image')) {
            return $request->file('image')->store('products', 'public');
        }

        return $current;
    }
}
