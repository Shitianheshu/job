<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\RolePermission;
use Illuminate\Http\Request;

class RolePermissionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = RolePermission::with(['role', 'permission']);

        // フィルター
        if ($request->has('roleId')) {
            $query->where('roleId', $request->roleId);
        }

        if ($request->has('permissionId')) {
            $query->where('permissionId', $request->permissionId);
        }

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $rolePermissions = $query->paginate($perPage);

        return response()->json($rolePermissions);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'roleId' => 'required|exists:roles,id',
            'permissionId' => 'required|exists:permissions,id',
        ]);

        // Check if the role-permission combination already exists
        $exists = RolePermission::where('roleId', $validated['roleId'])
            ->where('permissionId', $validated['permissionId'])
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'Role already has this permission'
            ], 409);
        }

        $rolePermission = RolePermission::create($validated);
        $rolePermission->load(['role', 'permission']);

        return response()->json($rolePermission, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $rolePermission = RolePermission::with(['role', 'permission'])->findOrFail($id);

        return response()->json($rolePermission);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $rolePermission = RolePermission::findOrFail($id);
        $rolePermission->delete();

        return response()->json([
            'message' => 'Role permission deleted successfully'
        ]);
    }
}
