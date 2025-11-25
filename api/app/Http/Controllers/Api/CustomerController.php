<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Customer::with(['salesRep', 'properties', 'constructions']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('phone', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('customerType')) {
            $query->where('customerType', $request->customerType);
        }

        if ($request->has('salesRepId')) {
            $query->where('salesRepId', $request->salesRepId);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'created_at');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 15);
        $customers = $query->paginate($perPage);

        return response()->json($customers);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customerCode' => 'required|string|max:50|unique:customers,customerCode',
            'name' => 'required|string|max:255',
            'kana' => 'nullable|string|max:255',
            'postalCode' => 'nullable|string|max:10',
            'address' => 'nullable|string|max:500',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'representative' => 'nullable|string|max:100',
            'contactPerson' => 'nullable|string|max:100',
            'customerType' => 'required|in:CORPORATE,INDIVIDUAL',
            'businessStartDate' => 'nullable|date',
            'creditLimit' => 'nullable|numeric',
            'paymentTerms' => 'nullable|string|max:255',
            'salesRepId' => 'nullable|exists:employees,id',
            'notes' => 'nullable|string',
        ]);

        $customer = Customer::create($validated);
        $customer->load(['salesRep', 'properties', 'constructions']);

        return response()->json($customer, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $customer = Customer::with([
            'salesRep',
            'properties',
            'constructions.constructionType',
            'events',
        ])->findOrFail($id);

        return response()->json($customer);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $customer = Customer::findOrFail($id);

        $validated = $request->validate([
            'customerCode' => 'sometimes|required|string|max:50|unique:customers,customerCode,' . $id,
            'name' => 'sometimes|required|string|max:255',
            'kana' => 'nullable|string|max:255',
            'postalCode' => 'nullable|string|max:10',
            'address' => 'nullable|string|max:500',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'representative' => 'nullable|string|max:100',
            'contactPerson' => 'nullable|string|max:100',
            'customerType' => 'sometimes|required|in:CORPORATE,INDIVIDUAL',
            'businessStartDate' => 'nullable|date',
            'creditLimit' => 'nullable|numeric',
            'paymentTerms' => 'nullable|string|max:255',
            'salesRepId' => 'nullable|exists:employees,id',
            'notes' => 'nullable|string',
        ]);

        $customer->update($validated);
        $customer->load(['salesRep', 'properties', 'constructions']);

        return response()->json($customer);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $customer = Customer::findOrFail($id);
        $customer->delete();

        return response()->json([
            'message' => 'Customer deleted successfully'
        ]);
    }
}
