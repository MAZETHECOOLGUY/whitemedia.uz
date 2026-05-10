<?php

namespace App\Http\Controllers;

use App\Models\Certificate;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Products', [
            'products' => Product::active()->ordered()->get(),
            'certificates' => Certificate::active()->ordered()->get(),
        ]);
    }

    public function show(string $slug): Response
    {
        $product = Product::active()->where('slug', $slug)->firstOrFail();

        return Inertia::render('ProductDetail', [
            'product' => $product,
        ]);
    }
}
