<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DocumentFolder;
use Illuminate\Http\Request;

class DocumentFolderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = DocumentFolder::with(['construction', 'parent', 'children', 'documents']);

        // フィルター
        if ($request->has('constructionId')) {
            $query->where('constructionId', $request->constructionId);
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
        $folders = $query->paginate($perPage);

        return response()->json($folders);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'constructionId' => 'required|exists:constructions,id',
            'name' => 'required|string|max:255',
            'parentId' => 'nullable|exists:document_folders,id',
            'order' => 'nullable|integer|min:0',
        ]);

        $folder = DocumentFolder::create($validated);
        $folder->load(['construction', 'parent']);

        return response()->json($folder, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $folder = DocumentFolder::with(['construction', 'parent', 'children', 'documents'])->findOrFail($id);

        return response()->json($folder);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $folder = DocumentFolder::findOrFail($id);

        $validated = $request->validate([
            'constructionId' => 'sometimes|required|exists:constructions,id',
            'name' => 'sometimes|required|string|max:255',
            'parentId' => 'nullable|exists:document_folders,id',
            'order' => 'nullable|integer|min:0',
        ]);

        $folder->update($validated);
        $folder->load(['construction', 'parent']);

        return response()->json($folder);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $folder = DocumentFolder::findOrFail($id);
        $folder->delete();

        return response()->json([
            'message' => 'Document folder deleted successfully'
        ]);
    }
}
