<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Organization;
use Illuminate\Http\Request;

class OrganizationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Organization::with(['departments']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('code', 'like', "%{$search}%")
                  ->orWhere('representativeName', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'code');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 20);
        $organizations = $query->paginate($perPage);

        return response()->json($organizations);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|string|max:20|unique:organizations,code',
            'name' => 'required|string|max:255',
            'type' => 'required|in:HEAD_OFFICE,BRANCH,SALES_OFFICE',
            'postalCode' => 'nullable|string|max:10',
            'address' => 'nullable|string|max:500',
            'phone' => 'nullable|string|max:20',
            'representativeName' => 'nullable|string|max:100',
            'establishedDate' => 'nullable|date',
            'notes' => 'nullable|string',
        ]);

        $organization = Organization::create($validated);
        $organization->load(['departments']);

        return response()->json($organization, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $organization = Organization::with(['departments.employees'])->findOrFail($id);

        return response()->json($organization);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $organization = Organization::findOrFail($id);

        $validated = $request->validate([
            'code' => 'sometimes|required|string|max:20|unique:organizations,code,' . $id,
            'name' => 'sometimes|required|string|max:255',
            'type' => 'sometimes|required|in:HEAD_OFFICE,BRANCH,SALES_OFFICE',
            'postalCode' => 'nullable|string|max:10',
            'address' => 'nullable|string|max:500',
            'phone' => 'nullable|string|max:20',
            'representativeName' => 'nullable|string|max:100',
            'establishedDate' => 'nullable|date',
            'notes' => 'nullable|string',
        ]);

        $organization->update($validated);
        $organization->load(['departments']);

        return response()->json($organization);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $organization = Organization::findOrFail($id);
        $organization->delete();

        return response()->json([
            'message' => 'Organization deleted successfully'
        ]);
    }
}
