<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Construction;
use Illuminate\Http\Request;

class ConstructionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $this->authorize('viewAny', Construction::class);

        $query = Construction::with(['customer', 'property', 'constructionType', 'manager']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('customerId')) {
            $query->where('customerId', $request->customerId);
        }

        if ($request->has('propertyId')) {
            $query->where('propertyId', $request->propertyId);
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('managerId')) {
            $query->where('managerId', $request->managerId);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'created_at');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 15);
        $constructions = $query->paginate($perPage);

        return response()->json($constructions);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $this->authorize('create', Construction::class);

        $validated = $request->validate([
            'customerId' => 'required|exists:customers,id',
            'propertyId' => 'nullable|exists:properties,id',
            'constructionTypeId' => 'nullable|exists:construction_types,id',
            'managerId' => 'nullable|exists:employees,id',
            'name' => 'required|string|max:255',
            'location' => 'nullable|string|max:500',
            'startDate' => 'nullable|date',
            'endDate' => 'nullable|date|after_or_equal:startDate',
            'actualEndDate' => 'nullable|date',
            'budget' => 'nullable|numeric|min:0',
            'spent' => 'nullable|numeric|min:0',
            'progress' => 'nullable|integer|min:0|max:100',
            'status' => 'required|in:PLANNING,IN_PROGRESS,COMPLETED,ON_HOLD,CANCELLED',
            'notes' => 'nullable|string',
            'detailsRichText' => 'nullable|string',
        ]);

        $construction = Construction::create($validated);
        $construction->load(['customer', 'property', 'constructionType', 'manager']);

        return response()->json($construction, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $construction = Construction::with([
            'customer',
            'property',
            'constructionType',
            'manager',
        ])->findOrFail($id);

        $this->authorize('view', $construction);

        return response()->json($construction);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $construction = Construction::findOrFail($id);

        $this->authorize('update', $construction);

        $validated = $request->validate([
            'customerId' => 'sometimes|required|exists:customers,id',
            'propertyId' => 'nullable|exists:properties,id',
            'constructionTypeId' => 'nullable|exists:construction_types,id',
            'managerId' => 'nullable|exists:employees,id',
            'name' => 'sometimes|required|string|max:255',
            'location' => 'nullable|string|max:500',
            'startDate' => 'nullable|date',
            'endDate' => 'nullable|date|after_or_equal:startDate',
            'actualEndDate' => 'nullable|date',
            'budget' => 'nullable|numeric|min:0',
            'spent' => 'nullable|numeric|min:0',
            'progress' => 'nullable|integer|min:0|max:100',
            'status' => 'sometimes|required|in:PLANNING,IN_PROGRESS,COMPLETED,ON_HOLD,CANCELLED',
            'notes' => 'nullable|string',
            'detailsRichText' => 'nullable|string',
        ]);

        $construction->update($validated);
        $construction->load(['customer', 'property', 'constructionType', 'manager']);

        return response()->json($construction);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $construction = Construction::findOrFail($id);

        $this->authorize('delete', $construction);

        $construction->delete();

        return response()->json([
            'message' => 'Construction deleted successfully'
        ]);
    }
}
