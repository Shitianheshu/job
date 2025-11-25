<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use Illuminate\Http\Request;

class EmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Employee::with(['department']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('kana', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('employeeCode', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('departmentId')) {
            $query->where('departmentId', $request->departmentId);
        }

        if ($request->has('isActive')) {
            $query->where('isActive', $request->boolean('isActive'));
        }

        // ソート
        $sortBy = $request->get('sortBy', 'created_at');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 15);
        $employees = $query->paginate($perPage);

        return response()->json($employees);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'employeeCode' => 'required|string|max:50|unique:employees,employeeCode',
            'name' => 'required|string|max:255',
            'kana' => 'nullable|string|max:255',
            'departmentId' => 'required|exists:departments,id',
            'email' => 'required|email|max:255|unique:employees,email',
            'phone' => 'nullable|string|max:20',
            'hireDate' => 'required|date',
            'retirementDate' => 'nullable|date|after_or_equal:hireDate',
            'isActive' => 'boolean',
            'notes' => 'nullable|string',
        ]);

        $employee = Employee::create($validated);
        $employee->load(['department']);

        return response()->json($employee, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $employee = Employee::with([
            'department',
            'managedDepartments',
            'managedConstructions',
            'salesCustomers',
        ])->findOrFail($id);

        return response()->json($employee);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $employee = Employee::findOrFail($id);

        $validated = $request->validate([
            'employeeCode' => 'sometimes|required|string|max:50|unique:employees,employeeCode,' . $id,
            'name' => 'sometimes|required|string|max:255',
            'kana' => 'nullable|string|max:255',
            'departmentId' => 'nullable|exists:departments,id',
            'email' => 'sometimes|required|email|max:255|unique:employees,email,' . $id,
            'phone' => 'nullable|string|max:20',
            'hireDate' => 'nullable|date',
            'retirementDate' => 'nullable|date|after_or_equal:hireDate',
            'isActive' => 'boolean',
            'notes' => 'nullable|string',
        ]);

        $employee->update($validated);
        $employee->load(['department']);

        return response()->json($employee);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $employee = Employee::findOrFail($id);
        $employee->delete();

        return response()->json([
            'message' => 'Employee deleted successfully'
        ]);
    }
}
