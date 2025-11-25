<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserRole;
use Illuminate\Http\Request;

class UserRoleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = UserRole::with(['user', 'role']);

        // フィルター
        if ($request->has('userId')) {
            $query->where('userId', $request->userId);
        }

        if ($request->has('roleId')) {
            $query->where('roleId', $request->roleId);
        }

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $userRoles = $query->paginate($perPage);

        return response()->json($userRoles);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'userId' => 'required|exists:users,id',
            'roleId' => 'required|exists:roles,id',
        ]);

        // Check if the user-role combination already exists
        $exists = UserRole::where('userId', $validated['userId'])
            ->where('roleId', $validated['roleId'])
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'User already has this role'
            ], 409);
        }

        $userRole = UserRole::create($validated);
        $userRole->load(['user', 'role']);

        return response()->json($userRole, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $userRole = UserRole::with(['user', 'role'])->findOrFail($id);

        return response()->json($userRole);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $userRole = UserRole::findOrFail($id);
        $userRole->delete();

        return response()->json([
            'message' => 'User role deleted successfully'
        ]);
    }
}
