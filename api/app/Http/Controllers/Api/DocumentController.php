<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Document;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class DocumentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Document::with(['construction', 'folder']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('fileName', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('constructionId')) {
            $query->where('constructionId', $request->constructionId);
        }

        if ($request->has('folderId')) {
            $query->where('folderId', $request->folderId);
        }

        if ($request->has('isPublic')) {
            $query->where('isPublic', $request->boolean('isPublic'));
        }

        if ($request->has('uploadedBy')) {
            $query->where('uploadedBy', $request->uploadedBy);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'created_at');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 20);
        $documents = $query->paginate($perPage);

        return response()->json($documents);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'constructionId' => 'required|exists:constructions,id',
            'folderId' => 'nullable|exists:document_folders,id',
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'version' => 'nullable|integer|min:1',
            'isPublic' => 'boolean',
            'file' => 'required|file|max:20480', // Max 20MB
        ]);

        // ファイルのアップロード処理
        $file = $request->file('file');
        $fileName = time() . '_' . $file->getClientOriginalName();
        $filePath = $file->storeAs('documents', $fileName, 'public');

        // ファイル情報を設定
        $validated['fileName'] = $fileName;
        $validated['filePath'] = $filePath;
        $validated['fileSize'] = $file->getSize();
        $validated['mimeType'] = $file->getMimeType();

        // バージョンのデフォルト値
        if (!isset($validated['version'])) {
            $validated['version'] = 1;
        }

        // 現在のログインユーザーをuploadedByに設定
        $validated['uploadedBy'] = $request->user()->id;

        // fileキーを削除（DBに保存しない）
        unset($validated['file']);

        $document = Document::create($validated);
        $document->load(['construction', 'folder']);

        return response()->json($document, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $document = Document::with(['construction', 'folder'])->findOrFail($id);

        return response()->json($document);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $document = Document::findOrFail($id);

        $validated = $request->validate([
            'constructionId' => 'sometimes|required|exists:constructions,id',
            'folderId' => 'nullable|exists:document_folders,id',
            'fileName' => 'sometimes|required|string|max:255',
            'filePath' => 'sometimes|required|string|max:500',
            'fileSize' => 'sometimes|required|integer|min:0',
            'mimeType' => 'sometimes|required|string|max:100',
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'version' => 'nullable|integer|min:1',
            'isPublic' => 'boolean',
        ]);

        $document->update($validated);
        $document->load(['construction', 'folder']);

        return response()->json($document);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $document = Document::findOrFail($id);

        // Delete the physical file from storage
        if ($document->filePath && Storage::disk('public')->exists($document->filePath)) {
            Storage::disk('public')->delete($document->filePath);
        }

        $document->delete();

        return response()->json([
            'message' => 'Document deleted successfully'
        ]);
    }
}
