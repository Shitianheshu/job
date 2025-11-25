<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Schedule;
use Illuminate\Http\Request;

class ScheduleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Schedule::with(['construction', 'assignee', 'parent']);

        // フィルター
        if ($request->has('constructionId')) {
            $query->where('constructionId', $request->constructionId);
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('assignedTo')) {
            $query->where('assignedTo', $request->assignedTo);
        }

        if ($request->has('parentId')) {
            if ($request->parentId === 'null' || $request->parentId === '') {
                $query->whereNull('parentId');
            } else {
                $query->where('parentId', $request->parentId);
            }
        }

        // ソート
        $sortBy = $request->get('sortBy', 'order');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $schedules = $query->paginate($perPage);

        return response()->json($schedules);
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
            'startDate' => 'required|date',
            'endDate' => 'required|date|after_or_equal:startDate',
            'actualStartDate' => 'nullable|date',
            'actualEndDate' => 'nullable|date',
            'status' => 'required|in:PLANNED,IN_PROGRESS,COMPLETED,DELAYED',
            'progress' => 'nullable|integer|min:0|max:100',
            'assignedTo' => 'nullable|exists:employees,id',
            'parentId' => 'nullable|exists:schedules,id',
            'order' => 'nullable|integer',
            'isDraft' => 'boolean',
        ]);

        $schedule = Schedule::create($validated);
        $schedule->load(['construction', 'assignee', 'parent']);

        return response()->json($schedule, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $schedule = Schedule::with([
            'construction',
            'assignee',
            'parent',
            'children',
            'dependencies.to',
            'dependents.from',
        ])->findOrFail($id);

        return response()->json($schedule);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $schedule = Schedule::findOrFail($id);

        $validated = $request->validate([
            'constructionId' => 'sometimes|required|exists:constructions,id',
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'startDate' => 'sometimes|required|date',
            'endDate' => 'sometimes|required|date|after_or_equal:startDate',
            'actualStartDate' => 'nullable|date',
            'actualEndDate' => 'nullable|date',
            'status' => 'sometimes|required|in:PLANNED,IN_PROGRESS,COMPLETED,DELAYED',
            'progress' => 'nullable|integer|min:0|max:100',
            'assignedTo' => 'nullable|exists:employees,id',
            'parentId' => 'nullable|exists:schedules,id',
            'order' => 'nullable|integer',
            'isDraft' => 'boolean',
        ]);

        $schedule->update($validated);
        $schedule->load(['construction', 'assignee', 'parent']);

        return response()->json($schedule);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $schedule = Schedule::findOrFail($id);
        $schedule->delete();

        return response()->json([
            'message' => 'Schedule deleted successfully'
        ]);
    }
}
