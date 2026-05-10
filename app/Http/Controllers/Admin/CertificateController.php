<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Certificate;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CertificateController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Certificates/Index', [
            'items' => Certificate::orderBy('sort')->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Admin/Certificates/Edit', ['item' => null]);
    }

    public function store(Request $request)
    {
        $data = $this->validated($request);
        $data['file'] = $this->handleFile($request, null);
        Certificate::create($data);

        return redirect()->route('admin.certificates.index')->with('success', 'Saqlandi.');
    }

    public function edit(Certificate $certificate)
    {
        return Inertia::render('Admin/Certificates/Edit', ['item' => $certificate]);
    }

    public function update(Request $request, Certificate $certificate)
    {
        $data = $this->validated($request);
        $data['file'] = $this->handleFile($request, $certificate->file);
        $certificate->update($data);

        return redirect()->route('admin.certificates.index')->with('success', 'Saqlandi.');
    }

    public function destroy(Certificate $certificate)
    {
        $certificate->delete();

        return redirect()->route('admin.certificates.index')->with('success', "O'chirildi.");
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'mark' => ['required', 'string', 'max:8'],
            'title' => ['required', 'string', 'max:255'],
            'subtitle' => ['nullable', 'string', 'max:255'],
            'sort' => ['nullable', 'integer'],
            'active' => ['nullable', 'boolean'],
        ]);
    }

    private function handleFile(Request $request, ?string $current): ?string
    {
        if ($request->hasFile('file')) {
            return $request->file('file')->store('certificates', 'public');
        }

        return $current;
    }
}
