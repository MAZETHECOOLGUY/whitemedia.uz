<?php

namespace App\Http\Controllers;

use App\Models\FaqItem;
use App\Models\HeroSlide;
use App\Models\Product;
use App\Models\Review;
use App\Models\VideoItem;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Home', [
            'heroSlides' => HeroSlide::active()->ordered()->get(),
            'products' => Product::active()->ordered()->get(),
            'reviews' => Review::active()->ordered()->get(),
            'faqs' => FaqItem::active()->ordered()->get(),
            'videos' => VideoItem::active()->ordered()->get(),
        ]);
    }
}
