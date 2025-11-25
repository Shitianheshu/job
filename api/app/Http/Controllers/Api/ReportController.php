<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Report;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Report::with(['construction', 'customer', 'property', 'creator']);

        // フィルター
        if ($request->has('constructionId')) {
            $query->where('constructionId', $request->constructionId);
        }

        if ($request->has('customerId')) {
            $query->where('customerId', $request->customerId);
        }

        if ($request->has('propertyId')) {
            $query->where('propertyId', $request->propertyId);
        }

        if ($request->has('reportType')) {
            $query->where('reportType', $request->reportType);
        }

        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        if ($request->has('createdBy')) {
            $query->where('createdBy', $request->createdBy);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'reportDate');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $reports = $query->paginate($perPage);

        return response()->json($reports);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'constructionId' => 'nullable|exists:constructions,id',
            'customerId' => 'nullable|exists:customers,id',
            'propertyId' => 'nullable|exists:properties,id',
            'reportType' => 'required|string|max:100',
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'reportDate' => 'required|date',
            'status' => 'nullable|in:DRAFT,SUBMITTED,APPROVED,REJECTED',
            'createdBy' => 'nullable|exists:users,id',
        ]);

        // Auto-set status if not provided
        if (!isset($validated['status'])) {
            $validated['status'] = 'DRAFT';
        }

        // Auto-set createdBy if not provided
        if (!isset($validated['createdBy']) && $request->user()) {
            $validated['createdBy'] = $request->user()->id;
        }

        $report = Report::create($validated);
        $report->load(['construction', 'customer', 'property', 'creator']);

        return response()->json($report, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $report = Report::with(['construction', 'customer', 'property', 'creator'])->findOrFail($id);

        return response()->json($report);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $report = Report::findOrFail($id);

        $validated = $request->validate([
            'constructionId' => 'nullable|exists:constructions,id',
            'customerId' => 'nullable|exists:customers,id',
            'propertyId' => 'nullable|exists:properties,id',
            'reportType' => 'sometimes|required|string|max:100',
            'title' => 'sometimes|required|string|max:255',
            'content' => 'nullable|string',
            'reportDate' => 'sometimes|required|date',
            'status' => 'sometimes|nullable|in:DRAFT,SUBMITTED,APPROVED,REJECTED',
        ]);

        $report->update($validated);
        $report->load(['construction', 'customer', 'property', 'creator']);

        return response()->json($report);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $report = Report::findOrFail($id);
        $report->delete();

        return response()->json([
            'message' => 'Report deleted successfully'
        ]);
    }
}
