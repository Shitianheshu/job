<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Vendor;
use Illuminate\Http\Request;

class VendorController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Vendor::with(['materials']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('code', 'like', "%{$search}%")
                  ->orWhere('kana', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('vendorType')) {
            $query->where('vendorType', $request->vendorType);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'code');
        $sortOrder = $request->get('sortOrder', 'asc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 50);
        $vendors = $query->paginate($perPage);

        return response()->json($vendors);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|string|max:20|unique:vendors,code',
            'name' => 'required|string|max:255',
            'kana' => 'nullable|string|max:255',
            'vendorType' => 'required|in:SUPPLIER,SUBCONTRACTOR,MANUFACTURER,OTHER',
            'postalCode' => 'nullable|string|max:10',
            'address' => 'nullable|string|max:500',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'representative' => 'nullable|string|max:100',
            'contactPerson' => 'nullable|string|max:100',
            'creditLimit' => 'nullable|numeric|min:0',
            'paymentTerms' => 'nullable|string|max:255',
            'bankName' => 'nullable|string|max:100',
            'branchName' => 'nullable|string|max:100',
            'accountType' => 'nullable|in:ORDINARY,CURRENT,SAVINGS',
            'accountNumber' => 'nullable|string|max:20',
            'notes' => 'nullable|string',
        ]);

        $vendor = Vendor::create($validated);
        $vendor->load(['materials']);

        return response()->json($vendor, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $vendor = Vendor::with(['materials'])->findOrFail($id);

        return response()->json($vendor);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $vendor = Vendor::findOrFail($id);

        $validated = $request->validate([
            'code' => 'sometimes|required|string|max:20|unique:vendors,code,' . $id,
            'name' => 'sometimes|required|string|max:255',
            'kana' => 'nullable|string|max:255',
            'vendorType' => 'sometimes|required|in:SUPPLIER,SUBCONTRACTOR,MANUFACTURER,OTHER',
            'postalCode' => 'nullable|string|max:10',
            'address' => 'nullable|string|max:500',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'representative' => 'nullable|string|max:100',
            'contactPerson' => 'nullable|string|max:100',
            'creditLimit' => 'nullable|numeric|min:0',
            'paymentTerms' => 'nullable|string|max:255',
            'bankName' => 'nullable|string|max:100',
            'branchName' => 'nullable|string|max:100',
            'accountType' => 'nullable|in:ORDINARY,CURRENT,SAVINGS',
            'accountNumber' => 'nullable|string|max:20',
            'notes' => 'nullable|string',
        ]);

        $vendor->update($validated);
        $vendor->load(['materials']);

        return response()->json($vendor);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $vendor = Vendor::findOrFail($id);
        $vendor->delete();

        return response()->json([
            'message' => 'Vendor deleted successfully'
        ]);
    }
}
