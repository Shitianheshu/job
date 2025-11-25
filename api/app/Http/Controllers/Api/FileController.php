<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\File;
use Illuminate\Http\Request;

class FileController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = File::with(['uploader']);

        // フィルター
        if ($request->has('entityType')) {
            $query->where('entityType', $request->entityType);
        }

        if ($request->has('entityId')) {
            $query->where('entityId', $request->entityId);
        }

        if ($request->has('fileType')) {
            $query->where('fileType', $request->fileType);
        }

        if ($request->has('uploadedBy')) {
            $query->where('uploadedBy', $request->uploadedBy);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'created_at');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $files = $query->paginate($perPage);

        return response()->json($files);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'fileName' => 'required|string|max:255',
            'originalName' => 'required|string|max:255',
            'filePath' => 'required|string|max:500',
            'fileSize' => 'required|integer|min:0',
            'mimeType' => 'required|string|max:100',
            'fileType' => 'nullable|string|max:50',
            'entityType' => 'nullable|string|max:50',
            'entityId' => 'nullable|string|max:25',
            'uploadedBy' => 'nullable|exists:users,id',
        ]);

        // Auto-set uploadedBy if not provided
        if (!isset($validated['uploadedBy']) && $request->user()) {
            $validated['uploadedBy'] = $request->user()->id;
        }

        $file = File::create($validated);
        $file->load(['uploader']);

        return response()->json($file, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $file = File::with(['uploader'])->findOrFail($id);

        return response()->json($file);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $file = File::findOrFail($id);

        $validated = $request->validate([
            'fileName' => 'sometimes|required|string|max:255',
            'originalName' => 'sometimes|required|string|max:255',
            'filePath' => 'sometimes|required|string|max:500',
            'fileSize' => 'sometimes|required|integer|min:0',
            'mimeType' => 'sometimes|required|string|max:100',
            'fileType' => 'nullable|string|max:50',
            'entityType' => 'nullable|string|max:50',
            'entityId' => 'nullable|string|max:25',
        ]);

        $file->update($validated);
        $file->load(['uploader']);

        return response()->json($file);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $file = File::findOrFail($id);
        $file->delete();

        return response()->json([
            'message' => 'File deleted successfully'
        ]);
    }
}
