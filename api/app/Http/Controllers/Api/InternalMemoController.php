<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\InternalMemo;
use Illuminate\Http\Request;

class InternalMemoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = InternalMemo::with(['construction', 'creator']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('content', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('constructionId')) {
            $query->where('constructionId', $request->constructionId);
        }

        if ($request->has('isPinned')) {
            $query->where('isPinned', $request->boolean('isPinned'));
        }

        if ($request->has('createdBy')) {
            $query->where('createdBy', $request->createdBy);
        }

        // ソート（ピン留めを優先）
        $query->orderBy('isPinned', 'desc');
        $sortBy = $request->get('sortBy', 'created_at');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 15);
        $memos = $query->paginate($perPage);

        return response()->json($memos);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'constructionId' => 'required|exists:constructions,id',
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'isPinned' => 'boolean',
        ]);

        // 現在のログインユーザーを作成者として設定
        $validated['createdBy'] = $request->user()->id;

        $memo = InternalMemo::create($validated);
        $memo->load(['construction', 'creator']);

        return response()->json($memo, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $memo = InternalMemo::with([
            'construction',
            'creator.employee',
        ])->findOrFail($id);

        return response()->json($memo);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $memo = InternalMemo::findOrFail($id);

        $validated = $request->validate([
            'constructionId' => 'sometimes|required|exists:constructions,id',
            'title' => 'sometimes|required|string|max:255',
            'content' => 'sometimes|required|string',
            'isPinned' => 'boolean',
        ]);

        $memo->update($validated);
        $memo->load(['construction', 'creator']);

        return response()->json($memo);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $memo = InternalMemo::findOrFail($id);
        $memo->delete();

        return response()->json([
            'message' => 'Internal memo deleted successfully'
        ]);
    }
}
