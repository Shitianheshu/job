<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityLog;
use Illuminate\Http\Request;

class ActivityLogController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = ActivityLog::with(['user']);

        // フィルター
        if ($request->has('userId')) {
            $query->where('userId', $request->userId);
        }

        if ($request->has('action')) {
            $query->where('action', $request->action);
        }

        if ($request->has('entityType')) {
            $query->where('entityType', $request->entityType);
        }

        if ($request->has('entityId')) {
            $query->where('entityId', $request->entityId);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'created_at');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $logs = $query->paginate($perPage);

        return response()->json($logs);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'userId' => 'required|exists:users,id',
            'action' => 'required|string|max:100',
            'entityType' => 'nullable|string|max:50',
            'entityId' => 'nullable|string|max:25',
            'details' => 'nullable|string',
            'ipAddress' => 'nullable|ip',
            'userAgent' => 'nullable|string|max:500',
        ]);

        $log = ActivityLog::create($validated);
        $log->load(['user']);

        return response()->json($log, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $log = ActivityLog::with(['user'])->findOrFail($id);

        return response()->json($log);
    }
}
