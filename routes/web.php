<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;

Route::get('/', HomeController::class)->name('home');
Route::get('/mahsulotlarimiz', [ProductController::class, 'index'])->name('products');
Route::get('/mahsulot/{slug}', [ProductController::class, 'show'])->name('products.show');
Route::post('/orders', [OrderController::class, 'store'])->name('orders.store');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/', [Admin\DashboardController::class, 'index'])->name('dashboard');
    Route::resource('products', Admin\ProductController::class)->except('show');
    Route::resource('faq-items', Admin\FaqItemController::class)->except('show');
    Route::resource('reviews', Admin\ReviewController::class)->except('show');
    Route::resource('hero-slides', Admin\HeroSlideController::class)->except('show');
    Route::resource('certificates', Admin\CertificateController::class)->except('show');
    Route::resource('video-items', Admin\VideoItemController::class)->except('show');
    Route::get('/orders', [Admin\OrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/{order}/edit', [Admin\OrderController::class, 'edit'])->name('orders.edit');
    Route::patch('/orders/{order}', [Admin\OrderController::class, 'update'])->name('orders.update');
    Route::delete('/orders/{order}', [Admin\OrderController::class, 'destroy'])->name('orders.destroy');
});

require __DIR__.'/auth.php';
