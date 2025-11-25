<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Department;
use Illuminate\Http\Request;

class DepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Department::with(['organization', 'parentDepartment', 'manager']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('code', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('organizationId')) {
            $query->where('organizationId', $request->organizationId);
        }

        if ($request->has('parentDepartmentId')) {
            if ($request->parentDepartmentId === 'null' || $request->parentDepartmentId === '') {
                $query->whereNull('parentDepartmentId');
            } else {
                $query->where('parentDepartmentId', $request->parentDepartmentId);
            }
        }

        // ソート
        $sortBy = $request->get('sortBy', 'code');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $departments = $query->paginate($perPage);

        return response()->json($departments);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'organizationId' => 'required|exists:organizations,id',
            'code' => 'required|string|max:20|unique:departments,code',
            'name' => 'required|string|max:255',
            'parentDepartmentId' => 'nullable|exists:departments,id',
            'managerEmployeeId' => 'nullable|exists:employees,id',
            'notes' => 'nullable|string',
        ]);

        $department = Department::create($validated);
        $department->load(['organization', 'parentDepartment', 'manager']);

        return response()->json($department, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $department = Department::with([
            'organization',
            'parentDepartment',
            'childDepartments',
            'employees',
            'manager',
        ])->findOrFail($id);

        return response()->json($department);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $department = Department::findOrFail($id);

        $validated = $request->validate([
            'organizationId' => 'sometimes|required|exists:organizations,id',
            'code' => 'sometimes|required|string|max:20|unique:departments,code,' . $id,
            'name' => 'sometimes|required|string|max:255',
            'parentDepartmentId' => 'nullable|exists:departments,id',
            'managerEmployeeId' => 'nullable|exists:employees,id',
            'notes' => 'nullable|string',
        ]);

        $department->update($validated);
        $department->load(['organization', 'parentDepartment', 'manager']);

        return response()->json($department);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $department = Department::findOrFail($id);
        $department->delete();

        return response()->json([
            'message' => 'Department deleted successfully'
        ]);
    }
}
