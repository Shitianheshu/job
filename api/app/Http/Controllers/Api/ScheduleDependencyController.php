<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ScheduleDependency;
use Illuminate\Http\Request;

class ScheduleDependencyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = ScheduleDependency::with(['from', 'to']);

        // フィルター
        if ($request->has('fromId')) {
            $query->where('fromId', $request->fromId);
        }

        if ($request->has('toId')) {
            $query->where('toId', $request->toId);
        }

        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $dependencies = $query->paginate($perPage);

        return response()->json($dependencies);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'fromId' => 'required|exists:schedules,id',
            'toId' => 'required|exists:schedules,id|different:fromId',
            'type' => 'required|in:FINISH_TO_START,START_TO_START,FINISH_TO_FINISH,START_TO_FINISH',
            'lag' => 'nullable|integer',
        ]);

        $dependency = ScheduleDependency::create($validated);
        $dependency->load(['from', 'to']);

        return response()->json($dependency, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $dependency = ScheduleDependency::with(['from', 'to'])->findOrFail($id);

        return response()->json($dependency);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $dependency = ScheduleDependency::findOrFail($id);

        $validated = $request->validate([
            'fromId' => 'sometimes|required|exists:schedules,id',
            'toId' => 'sometimes|required|exists:schedules,id|different:fromId',
            'type' => 'sometimes|required|in:FINISH_TO_START,START_TO_START,FINISH_TO_FINISH,START_TO_FINISH',
            'lag' => 'nullable|integer',
        ]);

        $dependency->update($validated);
        $dependency->load(['from', 'to']);

        return response()->json($dependency);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $dependency = ScheduleDependency::findOrFail($id);
        $dependency->delete();

        return response()->json([
            'message' => 'Schedule dependency deleted successfully'
        ]);
    }
}
