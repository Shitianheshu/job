<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ConstructionType;
use Illuminate\Http\Request;

class ConstructionTypeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = ConstructionType::with(['processes']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('code', 'like', "%{$search}%");
            });
        }

        // ソート
        $sortBy = $request->get('sortBy', 'code');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $types = $query->paginate($perPage);

        return response()->json($types);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|string|max:20|unique:construction_types,code',
            'name' => 'required|string|max:255',
            'standardDuration' => 'nullable|integer|min:0',
            'notes' => 'nullable|string',
        ]);

        $type = ConstructionType::create($validated);
        $type->load(['processes']);

        return response()->json($type, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $type = ConstructionType::with(['processes', 'constructions'])->findOrFail($id);

        return response()->json($type);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $type = ConstructionType::findOrFail($id);

        $validated = $request->validate([
            'code' => 'sometimes|required|string|max:20|unique:construction_types,code,' . $id,
            'name' => 'sometimes|required|string|max:255',
            'standardDuration' => 'nullable|integer|min:0',
            'notes' => 'nullable|string',
        ]);

        $type->update($validated);
        $type->load(['processes']);

        return response()->json($type);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $type = ConstructionType::findOrFail($id);
        $type->delete();

        return response()->json([
            'message' => 'Construction type deleted successfully'
        ]);
    }
}
