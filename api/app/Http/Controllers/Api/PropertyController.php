<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Property;
use Illuminate\Http\Request;

class PropertyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Property::with(['customer', 'constructions']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('address', 'like', "%{$search}%")
                  ->orWhere('owner', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('customerId')) {
            $query->where('customerId', $request->customerId);
        }

        if ($request->has('propertyType')) {
            $query->where('propertyType', $request->propertyType);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'created_at');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 15);
        $properties = $query->paginate($perPage);

        return response()->json($properties);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customerId' => 'required|exists:customers,id',
            'name' => 'required|string|max:255',
            'postalCode' => 'nullable|string|max:10',
            'address' => 'nullable|string|max:500',
            'propertyType' => 'nullable|in:OFFICE_BUILDING,HOUSE,APARTMENT',
            'structure' => 'nullable|string|max:100',
            'floors' => 'nullable|integer',
            'totalFloorArea' => 'nullable|numeric',
            'buildYear' => 'nullable|integer|min:1800|max:2100',
            'owner' => 'nullable|string|max:100',
            'notes' => 'nullable|string',
        ]);

        $property = Property::create($validated);
        $property->load(['customer', 'constructions']);

        return response()->json($property, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $property = Property::with([
            'customer',
            'constructions.constructionType',
            'constructions.manager',
        ])->findOrFail($id);

        return response()->json($property);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $property = Property::findOrFail($id);

        $validated = $request->validate([
            'customerId' => 'sometimes|required|exists:customers,id',
            'name' => 'sometimes|required|string|max:255',
            'postalCode' => 'nullable|string|max:10',
            'address' => 'nullable|string|max:500',
            'propertyType' => 'nullable|in:OFFICE_BUILDING,HOUSE,APARTMENT',
            'structure' => 'nullable|string|max:100',
            'floors' => 'nullable|integer',
            'totalFloorArea' => 'nullable|numeric',
            'buildYear' => 'nullable|integer|min:1800|max:2100',
            'owner' => 'nullable|string|max:100',
            'notes' => 'nullable|string',
        ]);

        $property->update($validated);
        $property->load(['customer', 'constructions']);

        return response()->json($property);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $property = Property::findOrFail($id);
        $property->delete();

        return response()->json([
            'message' => 'Property deleted successfully'
        ]);
    }
}
