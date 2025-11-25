<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PhotoAlbum;
use App\Models\Photo;
use Illuminate\Http\Request;
use Mpdf\Mpdf;

class PhotoAlbumController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = PhotoAlbum::with(['construction']);

        // フィルター
        if ($request->has('constructionId')) {
            $query->where('constructionId', $request->constructionId);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'created_at');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $albums = $query->paginate($perPage);

        return response()->json($albums);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'constructionId' => 'required|exists:constructions,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'layout' => 'nullable|string|max:50',
            'photoIds' => 'nullable|string',
            'coverText' => 'nullable|string',
            'headerText' => 'nullable|string',
            'footerText' => 'nullable|string',
            'photosPerPage' => 'nullable|integer|min:1',
            'columnsPerPage' => 'nullable|integer|min:1',
        ]);

        $album = PhotoAlbum::create($validated);
        $album->load(['construction']);

        return response()->json($album, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $album = PhotoAlbum::with(['construction'])->findOrFail($id);

        return response()->json($album);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $album = PhotoAlbum::findOrFail($id);

        $validated = $request->validate([
            'constructionId' => 'sometimes|required|exists:constructions,id',
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'layout' => 'nullable|string|max:50',
            'photoIds' => 'nullable|string',
            'coverText' => 'nullable|string',
            'headerText' => 'nullable|string',
            'footerText' => 'nullable|string',
            'photosPerPage' => 'nullable|integer|min:1',
            'columnsPerPage' => 'nullable|integer|min:1',
        ]);

        $album->update($validated);
        $album->load(['construction']);

        return response()->json($album);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $album = PhotoAlbum::findOrFail($id);
        $album->delete();

        return response()->json([
            'message' => 'Photo album deleted successfully'
        ]);
    }

    /**
     * Generate PDF for the photo album.
     */
    public function pdf(string $id)
    {
        $album = PhotoAlbum::with(['construction'])->findOrFail($id);

        // photoIds is stored as JSON array string
        $photoIds = $album->photoIds ? json_decode($album->photoIds, true) : [];

        // Fetch photos in the order specified by photoIds
        $photos = [];
        if (!empty($photoIds) && is_array($photoIds)) {
            foreach ($photoIds as $photoId) {
                $photo = Photo::find($photoId);
                if ($photo && $photo->filePath) {
                    // Set full file path for mPDF (it can read local files directly)
                    $photo->fullPath = storage_path('app/public/' . $photo->filePath);
                    $photos[] = $photo;
                }
            }
        }

        // Get layout settings or use defaults
        $columnsPerPage = $album->columnsPerPage ?? 2;
        $photosPerPage = $album->photosPerPage ?? 4;

        // Group photos into pages
        $photoPages = array_chunk($photos, $photosPerPage);

        $data = [
            'album' => $album,
            'photoPages' => $photoPages,
            'columnsPerPage' => $columnsPerPage,
            'totalPhotos' => count($photos),
        ];

        // Generate HTML from Blade template
        $html = view('pdf.photo-album', $data)->render();

        // Create mPDF instance with Japanese font support
        $mpdf = new Mpdf([
            'mode' => 'utf-8',
            'format' => 'A4',
            'orientation' => 'P',
            'margin_left' => 15,
            'margin_right' => 15,
            'margin_top' => 15,
            'margin_bottom' => 15,
            'default_font' => 'ipaexgothic',
            'fontDir' => [storage_path('fonts')],
            'fontdata' => [
                'ipaexgothic' => [
                    'R' => 'ipaexg.ttf',
                ]
            ],
            'default_font_size' => 10,
            'tempDir' => storage_path('app/temp'),
        ]);

        // Allow mPDF to access local image files
        $mpdf->showImageErrors = true;

        // Write HTML to PDF
        $mpdf->WriteHTML($html);

        $filename = sprintf('%s_%s.pdf',
            $album->construction->name ?? '工事',
            $album->name
        );

        // Output PDF as download
        return response()->streamDownload(function() use ($mpdf) {
            echo $mpdf->Output('', 'S');
        }, $filename, [
            'Content-Type' => 'application/pdf',
        ]);
    }
}
