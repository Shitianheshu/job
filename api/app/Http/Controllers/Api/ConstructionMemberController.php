<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ConstructionMember;
use Illuminate\Http\Request;

class ConstructionMemberController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = ConstructionMember::with(['construction', 'employee']);

        // フィルター
        if ($request->has('constructionId')) {
            $query->where('constructionId', $request->constructionId);
        }

        if ($request->has('employeeId')) {
            $query->where('employeeId', $request->employeeId);
        }

        if ($request->has('role')) {
            $query->where('role', $request->role);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'startDate');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $members = $query->paginate($perPage);

        return response()->json($members);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'constructionId' => 'required|exists:constructions,id',
            'employeeId' => 'required|exists:employees,id',
            'role' => 'required|string|max:100',
            'startDate' => 'required|date',
            'endDate' => 'nullable|date|after_or_equal:startDate',
        ]);

        $member = ConstructionMember::create($validated);
        $member->load(['construction', 'employee']);

        return response()->json($member, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $member = ConstructionMember::with(['construction', 'employee'])->findOrFail($id);

        return response()->json($member);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $member = ConstructionMember::findOrFail($id);

        $validated = $request->validate([
            'constructionId' => 'sometimes|required|exists:constructions,id',
            'employeeId' => 'sometimes|required|exists:employees,id',
            'role' => 'sometimes|required|string|max:100',
            'startDate' => 'sometimes|required|date',
            'endDate' => 'nullable|date|after_or_equal:startDate',
        ]);

        $member->update($validated);
        $member->load(['construction', 'employee']);

        return response()->json($member);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $member = ConstructionMember::findOrFail($id);
        $member->delete();

        return response()->json([
            'message' => 'Construction member deleted successfully'
        ]);
    }
}
