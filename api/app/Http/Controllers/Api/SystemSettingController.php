<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SystemSetting;
use Illuminate\Http\Request;

class SystemSettingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = SystemSetting::query();

        // フィルター
        if ($request->has('category')) {
            $query->where('category', $request->category);
        }

        if ($request->has('key')) {
            $query->where('key', 'like', "%{$request->key}%");
        }

        // ソート
        $sortBy = $request->get('sortBy', 'category');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $settings = $query->paginate($perPage);

        return response()->json($settings);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'key' => 'required|string|max:100|unique:system_settings,key',
            'value' => 'nullable|string',
            'category' => 'nullable|string|max:100',
            'description' => 'nullable|string',
        ]);

        $setting = SystemSetting::create($validated);

        return response()->json($setting, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $setting = SystemSetting::findOrFail($id);

        return response()->json($setting);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $setting = SystemSetting::findOrFail($id);

        $validated = $request->validate([
            'key' => 'sometimes|required|string|max:100|unique:system_settings,key,' . $id,
            'value' => 'nullable|string',
            'category' => 'nullable|string|max:100',
            'description' => 'nullable|string',
        ]);

        $setting->update($validated);

        return response()->json($setting);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $setting = SystemSetting::findOrFail($id);
        $setting->delete();

        return response()->json([
            'message' => 'System setting deleted successfully'
        ]);
    }
}
