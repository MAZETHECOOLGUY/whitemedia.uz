<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $status = $request->query('status');

        return Inertia::render('Admin/Orders/Index', [
            'items' => Order::query()
                ->when($status, fn ($q) => $q->where('status', $status))
                ->orderByDesc('created_at')
                ->get(),
            'filter' => ['status' => $status],
        ]);
    }

    public function edit(Order $order)
    {
        return Inertia::render('Admin/Orders/Edit', ['item' => $order]);
    }

    public function update(Request $request, Order $order)
    {
        $data = $request->validate([
            'status' => ['required', 'in:new,contacted,fulfilled,cancelled'],
            'notes' => ['nullable', 'string', 'max:5000'],
        ]);
        $order->update($data);

        return redirect()->route('admin.orders.index')->with('success', 'Saqlandi.');
    }

    public function destroy(Order $order)
    {
        $order->delete();

        return redirect()->route('admin.orders.index')->with('success', "O'chirildi.");
    }
}
