<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * ログイン
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->passwordHash)) {
            throw ValidationException::withMessages([
                'email' => ['The provided credentials are incorrect.'],
            ]);
        }

        // トークン生成
        $token = $user->createToken('auth-token')->plainTextToken;

        // 最終ログイン日時を更新
        $user->update(['lastLoginAt' => now()]);

        return response()->json([
            'user' => $user->load('employee'),
            'token' => $token,
        ]);
    }

    /**
     * ユーザー登録
     */
    public function register(Request $request)
    {
        $request->validate([
            'employeeId' => 'required|exists:employees,id|unique:users,employeeId',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|min:8',
        ]);

        $user = User::create([
            'employeeId' => $request->employeeId,
            'email' => $request->email,
            'passwordHash' => Hash::make($request->password),
            'status' => 'ACTIVE',
        ]);

        $token = $user->createToken('auth-token')->plainTextToken;

        return response()->json([
            'user' => $user->load('employee'),
            'token' => $token,
        ], 201);
    }

    /**
     * ログアウト
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully',
        ]);
    }

    /**
     * 現在のユーザー情報取得
     */
    public function me(Request $request)
    {
        return response()->json([
            'user' => $request->user()->load(['employee.department', 'roles.role']),
        ]);
    }
}
