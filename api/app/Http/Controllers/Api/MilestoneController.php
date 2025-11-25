<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Milestone;
use Illuminate\Http\Request;

class MilestoneController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Milestone::with(['construction']);

        // フィルター
        if ($request->has('constructionId')) {
            $query->where('constructionId', $request->constructionId);
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'order');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $milestones = $query->paginate($perPage);

        return response()->json($milestones);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'constructionId' => 'required|exists:constructions,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'targetDate' => 'required|date',
            'actualDate' => 'nullable|date',
            'status' => 'required|in:NOT_STARTED,IN_PROGRESS,COMPLETED,OVERDUE',
            'order' => 'nullable|integer',
        ]);

        $milestone = Milestone::create($validated);
        $milestone->load(['construction']);

        return response()->json($milestone, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $milestone = Milestone::with(['construction'])->findOrFail($id);

        return response()->json($milestone);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $milestone = Milestone::findOrFail($id);

        $validated = $request->validate([
            'constructionId' => 'sometimes|required|exists:constructions,id',
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'targetDate' => 'sometimes|required|date',
            'actualDate' => 'nullable|date',
            'status' => 'sometimes|required|in:NOT_STARTED,IN_PROGRESS,COMPLETED,OVERDUE',
            'order' => 'nullable|integer',
        ]);

        $milestone->update($validated);
        $milestone->load(['construction']);

        return response()->json($milestone);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $milestone = Milestone::findOrFail($id);
        $milestone->delete();

        return response()->json([
            'message' => 'Milestone deleted successfully'
        ]);
    }
}
