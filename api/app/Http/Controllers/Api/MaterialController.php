<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Material;
use Illuminate\Http\Request;

class MaterialController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Material::with(['preferredVendor']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('code', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('preferredVendorId')) {
            $query->where('preferredVendorId', $request->preferredVendorId);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'code');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $materials = $query->paginate($perPage);

        return response()->json($materials);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|string|max:20|unique:materials,code',
            'name' => 'required|string|max:255',
            'unit' => 'nullable|string|max:20',
            'standardPrice' => 'nullable|numeric|min:0',
            'preferredVendorId' => 'nullable|exists:vendors,id',
            'notes' => 'nullable|string',
        ]);

        $material = Material::create($validated);
        $material->load(['preferredVendor']);

        return response()->json($material, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $material = Material::with(['preferredVendor'])->findOrFail($id);

        return response()->json($material);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $material = Material::findOrFail($id);

        $validated = $request->validate([
            'code' => 'sometimes|required|string|max:20|unique:materials,code,' . $id,
            'name' => 'sometimes|required|string|max:255',
            'unit' => 'nullable|string|max:20',
            'standardPrice' => 'nullable|numeric|min:0',
            'preferredVendorId' => 'nullable|exists:vendors,id',
            'notes' => 'nullable|string',
        ]);

        $material->update($validated);
        $material->load(['preferredVendor']);

        return response()->json($material);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $material = Material::findOrFail($id);
        $material->delete();

        return response()->json([
            'message' => 'Material deleted successfully'
        ]);
    }
}
