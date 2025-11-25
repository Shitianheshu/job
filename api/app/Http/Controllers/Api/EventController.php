<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Event;
use Illuminate\Http\Request;

class EventController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Event::with(['customer']);

        // 検索
        if ($request->has('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%")
                  ->orWhere('location', 'like', "%{$search}%");
            });
        }

        // フィルター
        if ($request->has('customerId')) {
            $query->where('customerId', $request->customerId);
        }

        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        // 日付範囲フィルター
        if ($request->has('dateFrom')) {
            $query->where('eventDate', '>=', $request->dateFrom);
        }

        if ($request->has('dateTo')) {
            $query->where('eventDate', '<=', $request->dateTo);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'eventDate');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 20);
        $events = $query->paginate($perPage);

        return response()->json($events);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customerId' => 'required|exists:customers,id',
            'type' => 'required|in:INQUIRY,MEETING,VISIT,PHONE_CALL,EMAIL,ESTIMATE,CONTRACT,OTHER',
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'eventDate' => 'required|date',
            'location' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        $event = Event::create($validated);
        $event->load(['customer']);

        return response()->json($event, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $event = Event::with(['customer'])->findOrFail($id);

        return response()->json($event);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $event = Event::findOrFail($id);

        $validated = $request->validate([
            'customerId' => 'sometimes|required|exists:customers,id',
            'type' => 'sometimes|required|in:INQUIRY,MEETING,VISIT,PHONE_CALL,EMAIL,ESTIMATE,CONTRACT,OTHER',
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'eventDate' => 'sometimes|required|date',
            'location' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        $event->update($validated);
        $event->load(['customer']);

        return response()->json($event);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $event = Event::findOrFail($id);
        $event->delete();

        return response()->json([
            'message' => 'Event deleted successfully'
        ]);
    }
}
