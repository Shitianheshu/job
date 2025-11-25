<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BudgetItem;
use Illuminate\Http\Request;

class BudgetItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = BudgetItem::with(['category.construction']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where('name', 'like', "%{$search}%");
        }

        // フィルター
        if ($request->has('categoryId')) {
            $query->where('categoryId', $request->categoryId);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'name');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $items = $query->paginate($perPage);

        return response()->json($items);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'categoryId' => 'required|exists:budget_categories,id',
            'name' => 'required|string|max:255',
            'budget' => 'required|numeric|min:0',
            'actual' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        $item = BudgetItem::create($validated);
        $item->load(['category']);

        return response()->json($item, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $item = BudgetItem::with(['category.construction'])->findOrFail($id);

        return response()->json($item);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $item = BudgetItem::findOrFail($id);

        $validated = $request->validate([
            'categoryId' => 'sometimes|required|exists:budget_categories,id',
            'name' => 'sometimes|required|string|max:255',
            'budget' => 'sometimes|required|numeric|min:0',
            'actual' => 'nullable|numeric|min:0',
            'notes' => 'nullable|string',
        ]);

        $item->update($validated);
        $item->load(['category']);

        return response()->json($item);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $item = BudgetItem::findOrFail($id);
        $item->delete();

        return response()->json([
            'message' => 'Budget item deleted successfully'
        ]);
    }
}
