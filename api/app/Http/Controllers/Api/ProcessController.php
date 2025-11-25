<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Process;
use Illuminate\Http\Request;

class ProcessController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Process::with(['constructionType']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('code', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('constructionTypeId')) {
            $query->where('constructionTypeId', $request->constructionTypeId);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'order');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $processes = $query->paginate($perPage);

        return response()->json($processes);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'constructionTypeId' => 'required|exists:construction_types,id',
            'code' => 'required|string|max:20',
            'name' => 'required|string|max:255',
            'order' => 'nullable|integer|min:0',
            'standardDuration' => 'nullable|integer|min:0',
            'notes' => 'nullable|string',
        ]);

        $process = Process::create($validated);
        $process->load(['constructionType']);

        return response()->json($process, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $process = Process::with(['constructionType'])->findOrFail($id);

        return response()->json($process);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $process = Process::findOrFail($id);

        $validated = $request->validate([
            'constructionTypeId' => 'sometimes|required|exists:construction_types,id',
            'code' => 'sometimes|required|string|max:20',
            'name' => 'sometimes|required|string|max:255',
            'order' => 'nullable|integer|min:0',
            'standardDuration' => 'nullable|integer|min:0',
            'notes' => 'nullable|string',
        ]);

        $process->update($validated);
        $process->load(['constructionType']);

        return response()->json($process);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $process = Process::findOrFail($id);
        $process->delete();

        return response()->json([
            'message' => 'Process deleted successfully'
        ]);
    }
}
