<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Photo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PhotoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Photo::with(['construction', 'folder']);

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

        if ($request->has('uploadedBy')) {
            $query->where('uploadedBy', $request->uploadedBy);
        }

        // 日付範囲フィルター
        if ($request->has('takenFrom')) {
            $query->where('takenAt', '>=', $request->takenFrom);
        }

        if ($request->has('takenTo')) {
            $query->where('takenAt', '<=', $request->takenTo);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'takenAt');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 30);
        $photos = $query->paginate($perPage);

        return response()->json($photos);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'constructionId' => 'required|exists:constructions,id',
            'folderId' => 'nullable|exists:photo_folders,id',
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'takenAt' => 'nullable|date',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
            'file' => 'required|file|image|max:10240', // Max 10MB
        ]);

        // ファイルのアップロード処理
        $file = $request->file('file');
        $fileName = time() . '_' . $file->getClientOriginalName();
        $filePath = $file->storeAs('photos', $fileName, 'public');

        // ファイル情報を設定
        $validated['fileName'] = $fileName;
        $validated['filePath'] = $filePath;
        $validated['fileSize'] = $file->getSize();
        $validated['mimeType'] = $file->getMimeType();

        // 現在のログインユーザーをuploadedByに設定
        $validated['uploadedBy'] = $request->user()->id;

        // fileキーを削除（DBに保存しない）
        unset($validated['file']);

        $photo = Photo::create($validated);
        $photo->load(['construction', 'folder']);

        return response()->json($photo, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $photo = Photo::with(['construction', 'folder'])->findOrFail($id);

        return response()->json($photo);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $photo = Photo::findOrFail($id);

        $validated = $request->validate([
            'constructionId' => 'sometimes|required|exists:constructions,id',
            'folderId' => 'nullable|exists:photo_folders,id',
            'fileName' => 'sometimes|required|string|max:255',
            'filePath' => 'sometimes|required|string|max:500',
            'fileSize' => 'sometimes|required|integer|min:0',
            'mimeType' => 'sometimes|required|string|max:100',
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'takenAt' => 'nullable|date',
            'latitude' => 'nullable|numeric|between:-90,90',
            'longitude' => 'nullable|numeric|between:-180,180',
        ]);

        $photo->update($validated);
        $photo->load(['construction', 'folder']);

        return response()->json($photo);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $photo = Photo::findOrFail($id);

        // Delete the physical file from storage
        if ($photo->filePath && Storage::disk('public')->exists($photo->filePath)) {
            Storage::disk('public')->delete($photo->filePath);
        }

        $photo->delete();

        return response()->json([
            'message' => 'Photo deleted successfully'
        ]);
    }
}
