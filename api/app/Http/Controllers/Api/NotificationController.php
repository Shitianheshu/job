<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Notification;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Notification::with(['user']);

        // フィルター - 現在のユーザーの通知のみ取得
        if ($request->has('userId')) {
            $query->where('userId', $request->userId);
        } else {
            // デフォルトは現在のログインユーザーの通知
            $query->where('userId', $request->user()->id);
        }

        if ($request->has('isRead')) {
            $query->where('isRead', $request->boolean('isRead'));
        }

        if ($request->has('type')) {
            $query->where('type', $request->type);
        }

        // ソート
        $sortBy = $request->get('sortBy', 'created_at');
        $sortOrder = $request->get('sortOrder', 'desc');
        $query->orderBy($sortBy, $sortOrder);

        // ページネーション
        $perPage = $request->get('perPage', 20);
        $notifications = $query->paginate($perPage);

        return response()->json($notifications);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'userId' => 'required|exists:users,id',
            'type' => 'required|in:INFO,WARNING,ERROR,SUCCESS',
            'title' => 'required|string|max:255',
            'message' => 'required|string',
            'link' => 'nullable|string|max:500',
        ]);

        $validated['isRead'] = false;

        $notification = Notification::create($validated);
        $notification->load(['user']);

        return response()->json($notification, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $notification = Notification::with(['user'])->findOrFail($id);

        return response()->json($notification);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $notification = Notification::findOrFail($id);

        $validated = $request->validate([
            'isRead' => 'sometimes|boolean',
            'title' => 'sometimes|required|string|max:255',
            'message' => 'sometimes|required|string',
            'link' => 'nullable|string|max:500',
        ]);

        // isReadをtrueにする場合、readAtを設定
        if (isset($validated['isRead']) && $validated['isRead'] && !$notification->isRead) {
            $validated['readAt'] = now();
        }

        $notification->update($validated);
        $notification->load(['user']);

        return response()->json($notification);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $notification = Notification::findOrFail($id);
        $notification->delete();

        return response()->json([
            'message' => 'Notification deleted successfully'
        ]);
    }

    /**
     * Mark notification as read
     */
    public function markAsRead(string $id)
    {
        $notification = Notification::findOrFail($id);

        $notification->update([
            'isRead' => true,
            'readAt' => now(),
        ]);

        return response()->json($notification);
    }

    /**
     * Mark all notifications as read for the current user
     */
    public function markAllAsRead(Request $request)
    {
        Notification::where('userId', $request->user()->id)
            ->where('isRead', false)
            ->update([
                'isRead' => true,
                'readAt' => now(),
            ]);

        return response()->json([
            'message' => 'All notifications marked as read'
        ]);
    }
}
