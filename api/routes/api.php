<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\CustomerController;
use App\Http\Controllers\Api\PropertyController;
use App\Http\Controllers\Api\ConstructionController;
use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\Api\InternalMemoController;
use App\Http\Controllers\Api\ScheduleController;
use App\Http\Controllers\Api\MilestoneController;
use App\Http\Controllers\Api\DocumentController;
use App\Http\Controllers\Api\PhotoController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\NotificationController;
use App\Http\Controllers\Api\OrganizationController;
use App\Http\Controllers\Api\DepartmentController;
use App\Http\Controllers\Api\BudgetCategoryController;
use App\Http\Controllers\Api\BudgetItemController;
use App\Http\Controllers\Api\VendorController;
use App\Http\Controllers\Api\MaterialController;
use App\Http\Controllers\Api\ConstructionTypeController;
use App\Http\Controllers\Api\ProcessController;
use App\Http\Controllers\Api\RoleController;
use App\Http\Controllers\Api\PermissionController;
use App\Http\Controllers\Api\UserRoleController;
use App\Http\Controllers\Api\RolePermissionController;
use App\Http\Controllers\Api\ConstructionMemberController;
use App\Http\Controllers\Api\PhotoFolderController;
use App\Http\Controllers\Api\PhotoAlbumController;
use App\Http\Controllers\Api\DocumentFolderController;
use App\Http\Controllers\Api\FileController;
use App\Http\Controllers\Api\ReportController;
use App\Http\Controllers\Api\ActivityLogController;
use App\Http\Controllers\Api\SystemSettingController;
use App\Http\Controllers\Api\TemplateController;
use App\Http\Controllers\Api\PromotionController;
use App\Http\Controllers\Api\ScheduleDependencyController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// 認証不要なルート
Route::post('/auth/login', [AuthController::class, 'login']);
Route::post('/auth/register', [AuthController::class, 'register']);

// 認証が必要なルート
Route::middleware('auth:sanctum')->group(function () {
    // 認証関連
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);

    // ユーザー管理
    Route::apiResource('users', UserController::class);

    // 顧客管理
    Route::apiResource('customers', CustomerController::class);

    // 物件管理
    Route::apiResource('properties', PropertyController::class);

    // 工事管理
    Route::apiResource('constructions', ConstructionController::class);

    // 組織・部門管理
    Route::apiResource('organizations', OrganizationController::class);
    Route::apiResource('departments', DepartmentController::class);

    // 従業員管理
    Route::apiResource('employees', EmployeeController::class);

    // 社内メモ管理
    Route::apiResource('internal-memos', InternalMemoController::class);
    Route::apiResource('memos', InternalMemoController::class);  // Alias for internal-memos

    // 工程管理
    Route::apiResource('schedules', ScheduleController::class);
    Route::apiResource('milestones', MilestoneController::class);

    // ドキュメント・写真管理
    Route::apiResource('documents', DocumentController::class);
    Route::apiResource('photos', PhotoController::class);

    // イベント管理
    Route::apiResource('events', EventController::class);

    // 通知管理
    Route::apiResource('notifications', NotificationController::class);
    Route::post('notifications/{id}/read', [NotificationController::class, 'markAsRead']);
    Route::post('notifications/read-all', [NotificationController::class, 'markAllAsRead']);

    // 予算管理
    Route::apiResource('budget-categories', BudgetCategoryController::class);
    Route::apiResource('budget-items', BudgetItemController::class);

    // 業者・資材管理
    Route::apiResource('vendors', VendorController::class);
    Route::apiResource('materials', MaterialController::class);

    // 工事種別・工程管理
    Route::apiResource('construction-types', ConstructionTypeController::class);
    Route::apiResource('processes', ProcessController::class);

    // 権限管理
    Route::apiResource('roles', RoleController::class);
    Route::apiResource('permissions', PermissionController::class);
    Route::apiResource('user-roles', UserRoleController::class)->except(['update']);
    Route::apiResource('role-permissions', RolePermissionController::class)->except(['update']);

    // 工事メンバー管理
    Route::apiResource('construction-members', ConstructionMemberController::class);

    // フォルダ・アルバム管理
    Route::apiResource('photo-folders', PhotoFolderController::class);
    Route::apiResource('photo-albums', PhotoAlbumController::class);
    Route::get('photo-albums/{id}/pdf', [PhotoAlbumController::class, 'pdf']);
    Route::apiResource('document-folders', DocumentFolderController::class);

    // ファイル管理
    Route::apiResource('files', FileController::class);

    // レポート管理
    Route::apiResource('reports', ReportController::class);

    // ログ・設定管理
    Route::apiResource('activity-logs', ActivityLogController::class)->only(['index', 'store', 'show']);
    Route::apiResource('system-settings', SystemSettingController::class);

    // テンプレート・プロモーション管理
    Route::apiResource('templates', TemplateController::class);
    Route::apiResource('promotions', PromotionController::class);

    // スケジュール依存関係管理
    Route::apiResource('schedule-dependencies', ScheduleDependencyController::class);
});
