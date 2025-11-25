<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BudgetCategory;
use Illuminate\Http\Request;

class BudgetCategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = BudgetCategory::with(['construction', 'items']);

        // フィルター
        if ($request->has('constructionId')) {
            $query->where('constructionId', $request->constructionId);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'category');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $categories = $query->paginate($perPage);

        return response()->json($categories);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'constructionId' => 'required|exists:constructions,id',
            'category' => 'required|string|max:255',
            'budget' => 'required|numeric|min:0',
            'actual' => 'nullable|numeric|min:0',
        ]);

        $category = BudgetCategory::create($validated);
        $category->load(['construction', 'items']);

        return response()->json($category, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $category = BudgetCategory::with(['construction', 'items'])->findOrFail($id);

        return response()->json($category);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $category = BudgetCategory::findOrFail($id);

        $validated = $request->validate([
            'constructionId' => 'sometimes|required|exists:constructions,id',
            'category' => 'sometimes|required|string|max:255',
            'budget' => 'sometimes|required|numeric|min:0',
            'actual' => 'nullable|numeric|min:0',
        ]);

        $category->update($validated);
        $category->load(['construction', 'items']);

        return response()->json($category);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $category = BudgetCategory::findOrFail($id);
        $category->delete();

        return response()->json([
            'message' => 'Budget category deleted successfully'
        ]);
    }
}
