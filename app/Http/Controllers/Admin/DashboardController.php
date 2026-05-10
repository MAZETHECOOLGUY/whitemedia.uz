<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certificate;
use App\Models\FaqItem;
use App\Models\HeroSlide;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use App\Models\VideoItem;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'orders_new' => Order::where('status', 'new')->count(),
                'orders_total' => Order::count(),
                'products' => Product::count(),
                'reviews' => Review::count(),
                'faqs' => FaqItem::count(),
                'hero_slides' => HeroSlide::count(),
                'certificates' => Certificate::count(),
                'videos' => VideoItem::count(),
            ],
            'recent_orders' => Order::orderByDesc('created_at')->limit(8)->get(),
        ]);
    }
}
