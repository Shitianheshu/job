# データベーステーブル定義書

## 概要

本ドキュメントは、施工管理システムのデータベーススキーマ定義を記載したものです。
Laravel Eloquent ORMを使用したMySQLデータベースを対象としています。

### スキーマ情報
- データベース: MySQL 8.0
- ORM: Laravel Eloquent ORM
- 総テーブル数: 35テーブル
- Enum定義数: 14種類
- 最終更新日: 2025-11-25

---

## テーブル一覧（カテゴリ別）

### 1. 組織・従業員マスタ
- `organizations` - 組織マスタ（本社・支店・営業所）
- `departments` - 部署マスタ
- `employees` - 従業員マスタ

### 2. 顧客・物件マスタ
- `customers` - 顧客マスタ
- `properties` - 物件マスタ

### 3. 工事管理
- `constructions` - 工事マスタ
- `construction_types` - 工事種別マスタ
- `construction_members` - 工事メンバー
- `processes` - 工程マスタ

### 4. 予算・原価管理
- `budget_categories` - 予算カテゴリ（4大原価）
- `budget_items` - 予算明細

### 5. スケジュール
- `schedules` - 工程
- `schedule_dependencies` - 工程依存関係
- `milestones` - マイルストーン

### 6. 写真管理
- `photos` - 写真
- `photo_folders` - 写真フォルダ
- `photo_albums` - 写真台帳

### 7. 文書管理
- `documents` - 資料
- `document_folders` - 資料フォルダ

### 8. レポート・メモ
- `reports` - 報告
- `internal_memos` - 社内メモ
- `templates` - テンプレート

### 9. ユーザー・権限
- `users` - ユーザー認証
- `roles` - ロール
- `permissions` - 権限
- `user_roles` - ユーザーロール中間テーブル
- `role_permissions` - ロール権限中間テーブル

### 10. 協力会社・資材
- `vendors` - 取引先マスタ（協力会社・仕入先）
- `materials` - 資材マスタ

### 11. その他
- `events` - 顧客イベント
- `promotions` - 販促情報
- `files` - 添付ファイル（汎用）
- `notifications` - 通知
- `system_settings` - システム設定
- `activity_logs` - アクティビティログ

---

## Enum定義

### CustomerType - 顧客種別
| 値 | 説明 |
|---|------|
| CORPORATE | 法人 |
| INDIVIDUAL | 個人 |

### PropertyType - 物件種別
| 値 | 説明 |
|---|------|
| OFFICE_BUILDING | オフィスビル |
| HOUSE | 戸建住宅 |
| APARTMENT | マンション |

### ConstructionStatus - 工事ステータス
| 値 | 説明 |
|---|------|
| PLANNING | 計画中 |
| IN_PROGRESS | 施工中 |
| COMPLETED | 完了 |
| ON_HOLD | 保留中 |
| CANCELLED | キャンセル |

### BudgetCategoryType - 予算カテゴリ
| 値 | 説明 |
|---|------|
| MATERIALS | 材料費 |
| LABOR | 労務費 |
| SUBCONTRACT | 外注費 |
| EXPENSES | 経費 |

### OrganizationType - 組織種別
| 値 | 説明 |
|---|------|
| HEAD_OFFICE | 本社 |
| BRANCH | 支店 |
| SALES_OFFICE | 営業所 |

### VendorType - 取引先種別
| 値 | 説明 |
|---|------|
| SUBCONTRACTOR | 協力会社（外注先） |
| SUPPLIER | 資材仕入先 |
| BOTH | 両方 |

### UserStatus - ユーザーステータス
| 値 | 説明 |
|---|------|
| ACTIVE | 有効 |
| INACTIVE | 無効 |
| SUSPENDED | 停止中 |

### NotificationType - 通知タイプ
| 値 | 説明 |
|---|------|
| INFO | 情報 |
| WARNING | 警告 |
| ERROR | エラー |
| SUCCESS | 成功 |

### FileType - ファイルタイプ
| 値 | 説明 |
|---|------|
| IMAGE | 画像 |
| DOCUMENT | ドキュメント |
| PDF | PDF |
| OTHER | その他 |

### EventType - イベントタイプ
| 値 | 説明 |
|---|------|
| MEETING | 打ち合わせ |
| PHONE_CALL | 電話 |
| EMAIL | メール |
| SITE_VISIT | 現場訪問 |
| OTHER | その他 |

### PromotionStatus - 販促情報ステータス
| 値 | 説明 |
|---|------|
| DRAFT | 下書き |
| ACTIVE | 有効 |
| INACTIVE | 無効 |
| EXPIRED | 期限切れ |

### MilestoneStatus - マイルストーンステータス
| 値 | 説明 |
|---|------|
| PENDING | 未着手 |
| IN_PROGRESS | 進行中 |
| COMPLETED | 完了 |
| DELAYED | 遅延 |

### ScheduleStatus - 工程ステータス
| 値 | 説明 |
|---|------|
| PLANNED | 計画中 |
| IN_PROGRESS | 進行中 |
| COMPLETED | 完了 |
| DELAYED | 遅延 |

### DependencyType - 工程依存関係タイプ
| 値 | 説明 |
|---|------|
| FINISH_TO_START | 完了→開始 |
| START_TO_START | 開始→開始 |
| FINISH_TO_FINISH | 完了→完了 |
| START_TO_FINISH | 開始→完了 |

### ReportStatus - 報告ステータス
| 値 | 説明 |
|---|------|
| DRAFT | 下書き |
| SUBMITTED | 提出済 |
| APPROVED | 承認済 |
| REJECTED | 却下 |

### ReportType - 報告種別
| 値 | 説明 |
|---|------|
| DAILY_REPORT | 日報 |
| PROGRESS_REPORT | 進捗報告 |
| SALES_REPORT | 営業報告 |
| OTHER | その他 |

### TemplateType - テンプレートタイプ
| 値 | 説明 |
|---|------|
| MEMBER | メンバー割当 |
| SCHEDULE | 工程 |
| BUDGET | 予算 |
| OTHER | その他 |

---

# カテゴリ別テーブル定義

## 1. 組織・従業員マスタ

### 1.1. 組織マスタ: `organizations`

#### 概要
本社・支店・営業所などの組織情報を管理するマスタテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| code | String(20) | NO | - | 組織コード（ユニーク） |
| name | String(255) | NO | - | 組織名 |
| type | OrganizationType | NO | - | 組織種別 |
| postalCode | String(10) | YES | - | 郵便番号 |
| address | String(500) | YES | - | 住所 |
| phone | String(20) | YES | - | 電話番号 |
| representativeName | String(100) | YES | - | 代表者名 |
| establishedDate | Date | YES | - | 設立日 |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| departments | 1:N | 所属部署 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | code | UNIQUE |
| - | type | INDEX |
| - | createdAt | INDEX |

---

### 1.2. 部署マスタ: `departments`

#### 概要
組織内の部署情報を管理するマスタテーブル。階層構造をサポート。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| organizationId | String | NO | - | 所属組織ID |
| code | String(20) | NO | - | 部署コード |
| name | String(255) | NO | - | 部署名 |
| parentDepartmentId | String | YES | - | 親部署ID（階層構造） |
| managerEmployeeId | String | YES | - | 部署長の従業員ID |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| organization | N:1 | 所属組織 |
| parentDepartment | N:1 | 親部署（自己参照） |
| childDepartments | 1:N | 子部署（自己参照） |
| employees | 1:N | 所属従業員 |
| manager | N:1 | 部署長（従業員） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | organizationId, code | UNIQUE |
| - | organizationId | INDEX |
| - | parentDepartmentId | INDEX |
| - | managerEmployeeId | INDEX |
| - | createdAt | INDEX |

---

### 1.3. 従業員マスタ: `employees`

#### 概要
従業員の基本情報を管理するマスタテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| employeeCode | String(20) | NO | - | 社員番号（ユニーク） |
| name | String(255) | NO | - | 氏名 |
| kana | String(255) | YES | - | フリガナ |
| departmentId | String | NO | - | 所属部署ID |
| email | String(255) | YES | - | メールアドレス |
| phone | String(20) | YES | - | 電話番号 |
| hireDate | Date | NO | - | 入社日 |
| retirementDate | Date | YES | - | 退職日 |
| isActive | Boolean | NO | true | 在職中フラグ |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| department | N:1 | 所属部署 |
| managedDepartments | 1:N | 管理部署（部署長として） |
| managedConstructions | 1:N | 管理工事（現場監督として） |
| salesCustomers | 1:N | 担当顧客（営業担当として） |
| user | 1:1 | ユーザーアカウント |
| assignedSchedules | 1:N | 担当工程 |
| constructionMembers | 1:N | 工事メンバー |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | employeeCode | UNIQUE |
| - | departmentId | INDEX |
| - | isActive | INDEX |
| - | hireDate | INDEX |
| - | createdAt | INDEX |

---

## 2. 顧客・物件マスタ

### 2.1. 顧客マスタ: `customers`

#### 概要
法人・個人の顧客情報を管理するマスタテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| salesRepId | String | YES | - | 営業担当者ID |
| name | String(255) | NO | - | 顧客名 |
| kana | String(255) | YES | - | フリガナ |
| postalCode | String(10) | YES | - | 郵便番号 |
| address | String(500) | YES | - | 住所 |
| phone | String(20) | YES | - | 電話番号 |
| email | String(255) | YES | - | メールアドレス |
| representative | String(100) | YES | - | 代表者名 |
| contactPerson | String(100) | YES | - | 担当者名 |
| customerType | CustomerType | NO | - | 顧客種別 |
| businessStartDate | Date | YES | - | 取引開始日 |
| creditLimit | Decimal(15,2) | YES | - | 与信限度額 |
| paymentTerms | String(255) | YES | - | 支払条件 |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| salesRep | N:1 | 営業担当者（従業員） |
| properties | 1:N | 所有物件 |
| constructions | 1:N | 工事 |
| events | 1:N | イベント |
| reports | 1:N | 報告 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | salesRepId | INDEX |
| - | customerType | INDEX |
| - | createdAt | INDEX |

---

### 2.2. 物件マスタ: `properties`

#### 概要
顧客が所有する物件情報を管理するマスタテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| customerId | String | NO | - | 顧客ID |
| name | String(255) | NO | - | 物件名 |
| postalCode | String(10) | YES | - | 郵便番号 |
| address | String(500) | YES | - | 住所 |
| propertyType | PropertyType | NO | - | 物件種別 |
| structure | String(100) | YES | - | 構造（SRC造など） |
| floors | Int | YES | - | 階数 |
| totalFloorArea | Decimal(10,2) | YES | - | 延床面積（㎡） |
| buildYear | Int | YES | - | 築年 |
| owner | String(255) | YES | - | 所有者 |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| customer | N:1 | 顧客 |
| constructions | 1:N | 工事 |
| reports | 1:N | 報告 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | customerId | INDEX |
| - | propertyType | INDEX |
| - | createdAt | INDEX |

---

## 3. 工事管理

### 3.1. 工事マスタ: `constructions`

#### 概要
工事案件の基本情報と進捗状況を管理する中核テーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| customerId | String | NO | - | 顧客ID |
| propertyId | String | NO | - | 物件ID |
| constructionTypeId | String | YES | - | 工事種別ID |
| managerId | String | YES | - | 現場監督ID |
| name | String(255) | NO | - | 工事名 |
| location | String(500) | YES | - | 施工場所 |
| startDate | Date | YES | - | 着工日 |
| endDate | Date | YES | - | 完了予定日 |
| actualEndDate | Date | YES | - | 実完了日 |
| budget | Decimal(15,2) | NO | - | 予算総額 |
| spent | Decimal(15,2) | NO | 0 | 実績総額 |
| progress | Int | NO | 0 | 進捗率（0-100） |
| status | ConstructionStatus | NO | PLANNING | ステータス |
| notes | Text | YES | - | 備考 |
| detailsRichText | Text | YES | - | 詳細情報（リッチテキスト） |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| customer | N:1 | 顧客 |
| property | N:1 | 物件 |
| constructionType | N:1 | 工事種別 |
| manager | N:1 | 現場監督（従業員） |
| budgetCategories | 1:N | 予算カテゴリ |
| milestones | 1:N | マイルストーン |
| schedules | 1:N | 工程 |
| members | 1:N | 工事メンバー |
| photos | 1:N | 写真 |
| photoFolders | 1:N | 写真フォルダ |
| photoAlbums | 1:N | 写真台帳 |
| documents | 1:N | 資料 |
| documentFolders | 1:N | 資料フォルダ |
| reports | 1:N | 報告 |
| internalMemos | 1:N | 社内メモ |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | customerId | INDEX |
| - | propertyId | INDEX |
| - | constructionTypeId | INDEX |
| - | managerId | INDEX |
| - | status | INDEX |
| - | startDate | INDEX |
| - | createdAt | INDEX |

---

### 3.2. 工事種別マスタ: `construction_types`

#### 概要
工事の種別（改修工事、新築工事など）を管理するマスタテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| code | String(20) | NO | - | 工事種別コード（ユニーク） |
| name | String(255) | NO | - | 工事種別名 |
| standardDuration | Int | YES | - | 標準工期（日数） |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| constructions | 1:N | 工事 |
| processes | 1:N | 工程マスタ |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | code | UNIQUE |
| - | createdAt | INDEX |

---

### 3.3. 工事メンバー: `construction_members`

#### 概要
工事に参加する従業員とその役割を管理する中間テーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | NO | - | 工事ID |
| employeeId | String | NO | - | 従業員ID |
| role | String(100) | NO | - | 役割 |
| startDate | Date | NO | - | 開始日 |
| endDate | Date | YES | - | 終了日 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事 |
| employee | N:1 | 従業員 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId, employeeId | UNIQUE |
| - | constructionId | INDEX |
| - | employeeId | INDEX |

---

### 3.4. 工程マスタ: `processes`

#### 概要
工事種別ごとの標準工程を管理するマスタテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionTypeId | String | YES | - | 工事種別ID |
| code | String(20) | NO | - | 工程コード |
| name | String(255) | NO | - | 工程名 |
| order | Int | NO | - | 工程順序 |
| standardDuration | Int | YES | - | 標準日数 |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| constructionType | N:1 | 工事種別 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionTypeId | INDEX |
| - | order | INDEX |
| - | createdAt | INDEX |

---

## 4. 予算・原価管理

### 4.1. 予算カテゴリ（4大原価）: `budget_categories`

#### 概要
工事ごとの4大原価（材料費、労務費、外注費、経費）を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | NO | - | 工事ID |
| category | BudgetCategoryType | NO | - | カテゴリ |
| budget | Decimal(15,2) | NO | - | 予算額 |
| actual | Decimal(15,2) | NO | 0 | 実績額 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事（削除時カスケード） |
| items | 1:N | 予算明細 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId, category | UNIQUE |
| - | constructionId | INDEX |

---

### 4.2. 予算明細: `budget_items`

#### 概要
予算カテゴリの詳細な項目ごとの予算・実績を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| categoryId | String | NO | - | カテゴリID |
| name | String(255) | NO | - | 項目名 |
| budget | Decimal(15,2) | NO | - | 予算額 |
| actual | Decimal(15,2) | NO | 0 | 実績額 |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| category | N:1 | 予算カテゴリ（削除時カスケード） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | categoryId | INDEX |

---

## 5. スケジュール

### 5.1. 工程: `schedules`

#### 概要
工事の個別工程スケジュールを管理するテーブル。階層構造をサポート。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | NO | - | 工事ID |
| name | String(255) | NO | - | 工程名 |
| description | Text | YES | - | 説明 |
| startDate | Date | NO | - | 開始日 |
| endDate | Date | NO | - | 終了日 |
| actualStartDate | Date | YES | - | 実開始日 |
| actualEndDate | Date | YES | - | 実終了日 |
| status | ScheduleStatus | NO | PLANNED | ステータス |
| progress | Int | NO | 0 | 進捗率（0-100） |
| assignedTo | String | YES | - | 担当者ID |
| parentId | String | YES | - | 親工程ID |
| order | Int | YES | - | 順序 |
| isDraft | Boolean | NO | false | 下書きフラグ |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事（削除時カスケード） |
| assignee | N:1 | 担当者（従業員） |
| parent | N:1 | 親工程（自己参照） |
| children | 1:N | 子工程（自己参照） |
| dependencies | 1:N | 依存元関係 |
| dependents | 1:N | 依存先関係 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId | INDEX |
| - | assignedTo | INDEX |
| - | parentId | INDEX |
| - | startDate | INDEX |
| - | status | INDEX |

---

### 5.2. 工程依存関係: `schedule_dependencies`

#### 概要
工程間の依存関係（前後関係）を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| fromId | String | NO | - | 依存元工程ID |
| toId | String | NO | - | 依存先工程ID |
| type | DependencyType | NO | FINISH_TO_START | 依存タイプ |
| lag | Int | NO | 0 | 遅延日数 |
| createdAt | DateTime | NO | now() | 作成日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| from | N:1 | 依存元工程（削除時カスケード） |
| to | N:1 | 依存先工程（削除時カスケード） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | fromId, toId | UNIQUE |
| - | fromId | INDEX |
| - | toId | INDEX |

---

### 5.3. マイルストーン: `milestones`

#### 概要
工事の重要な節目（着工、上棟、竣工など）を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | NO | - | 工事ID |
| name | String(255) | NO | - | マイルストーン名 |
| description | Text | YES | - | 説明 |
| targetDate | Date | NO | - | 目標日 |
| actualDate | Date | YES | - | 実績日 |
| status | MilestoneStatus | NO | PENDING | ステータス |
| order | Int | NO | - | 順序 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事（削除時カスケード） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId | INDEX |
| - | targetDate | INDEX |
| - | status | INDEX |

---

## 6. 写真管理

### 6.1. 写真: `photos`

#### 概要
工事現場の写真ファイルを管理するテーブル。GPS情報もサポート。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | NO | - | 工事ID |
| folderId | String | YES | - | フォルダID |
| fileName | String(255) | NO | - | ファイル名 |
| filePath | String(500) | NO | - | ファイルパス |
| fileSize | Int | NO | - | ファイルサイズ |
| mimeType | String(100) | NO | - | MIMEタイプ |
| title | String(255) | YES | - | タイトル |
| description | Text | YES | - | 説明 |
| takenAt | DateTime | YES | - | 撮影日時 |
| latitude | Decimal(10,8) | YES | - | 緯度 |
| longitude | Decimal(11,8) | YES | - | 経度 |
| uploadedBy | String | NO | - | アップロードユーザーID |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事（削除時カスケード） |
| folder | N:1 | 写真フォルダ |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId | INDEX |
| - | folderId | INDEX |
| - | uploadedBy | INDEX |
| - | takenAt | INDEX |

---

### 6.2. 写真フォルダ: `photo_folders`

#### 概要
写真を整理するためのフォルダ階層を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | NO | - | 工事ID |
| name | String(255) | NO | - | フォルダ名 |
| parentId | String | YES | - | 親フォルダID |
| order | Int | NO | 0 | 順序 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事（削除時カスケード） |
| parent | N:1 | 親フォルダ（自己参照） |
| children | 1:N | 子フォルダ（自己参照） |
| photos | 1:N | 写真 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId | INDEX |
| - | parentId | INDEX |

---

### 6.3. 写真台帳: `photo_albums`

#### 概要
写真を帳票形式で出力するための台帳設定を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | NO | - | 工事ID |
| name | String(255) | NO | - | 台帳名 |
| description | Text | YES | - | 説明 |
| layout | Text | YES | - | レイアウト情報（JSON） |
| photoIds | Text | YES | - | 写真ID配列（JSON） |
| coverText | Text | YES | - | 表紙テキスト |
| headerText | String(500) | YES | - | ヘッダーテキスト |
| footerText | String(500) | YES | - | フッターテキスト |
| photosPerPage | Int | NO | 6 | 1ページあたりの写真数 |
| columnsPerPage | Int | NO | 2 | 1ページあたりの列数 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事（削除時カスケード） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId | INDEX |

---

## 7. 文書管理

### 7.1. 資料: `documents`

#### 概要
工事関連の文書ファイルを管理するテーブル。バージョン管理をサポート。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | NO | - | 工事ID |
| folderId | String | YES | - | フォルダID |
| fileName | String(255) | NO | - | ファイル名 |
| filePath | String(500) | NO | - | ファイルパス |
| fileSize | Int | NO | - | ファイルサイズ |
| mimeType | String(100) | NO | - | MIMEタイプ |
| title | String(255) | NO | - | タイトル |
| description | Text | YES | - | 説明 |
| version | Int | NO | 1 | バージョン |
| isPublic | Boolean | NO | false | 公開フラグ |
| uploadedBy | String | NO | - | アップロードユーザーID |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事（削除時カスケード） |
| folder | N:1 | 資料フォルダ |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId | INDEX |
| - | folderId | INDEX |
| - | uploadedBy | INDEX |
| - | isPublic | INDEX |

---

### 7.2. 資料フォルダ: `document_folders`

#### 概要
資料を整理するためのフォルダ階層を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | NO | - | 工事ID |
| name | String(255) | NO | - | フォルダ名 |
| parentId | String | YES | - | 親フォルダID |
| order | Int | NO | 0 | 順序 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事（削除時カスケード） |
| parent | N:1 | 親フォルダ（自己参照） |
| children | 1:N | 子フォルダ（自己参照） |
| documents | 1:N | 資料 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId | INDEX |
| - | parentId | INDEX |

---

## 8. レポート・メモ

### 8.1. 報告: `reports`

#### 概要
日報、進捗報告、営業報告などの各種報告を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | YES | - | 工事ID（任意） |
| customerId | String | YES | - | 顧客ID（任意） |
| propertyId | String | YES | - | 物件ID（任意） |
| reportType | ReportType | NO | OTHER | 報告種別 |
| title | String(255) | NO | - | タイトル |
| content | Text | NO | - | 内容 |
| reportDate | Date | NO | - | 報告日 |
| status | ReportStatus | NO | DRAFT | ステータス |
| createdBy | String | NO | - | 作成者ID |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事 |
| customer | N:1 | 顧客 |
| property | N:1 | 物件 |
| creator | N:1 | 作成者（ユーザー） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId | INDEX |
| - | customerId | INDEX |
| - | propertyId | INDEX |
| - | reportType | INDEX |
| - | reportDate | INDEX |
| - | status | INDEX |
| - | createdBy | INDEX |

---

### 8.2. 社内メモ: `internal_memos`

#### 概要
工事に関する社内共有メモを管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| constructionId | String | NO | - | 工事ID |
| title | String(255) | NO | - | タイトル |
| content | Text | NO | - | 内容 |
| isPinned | Boolean | NO | false | ピン留めフラグ |
| createdBy | String | NO | - | 作成者ID |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| construction | N:1 | 工事（削除時カスケード） |
| creator | N:1 | 作成者（ユーザー） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | constructionId | INDEX |
| - | isPinned | INDEX |
| - | createdBy | INDEX |

---

### 8.3. テンプレート: `templates`

#### 概要
工程、予算、メンバー割当などの再利用可能なテンプレートを管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| type | TemplateType | NO | - | テンプレートタイプ |
| name | String(255) | NO | - | テンプレート名 |
| description | Text | YES | - | 説明 |
| content | Text | NO | - | 内容（JSON） |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| なし | - | - |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | type | INDEX |

---

## 9. ユーザー・権限

### 9.1. ユーザー認証: `users`

#### 概要
システムにログインするユーザーの認証情報を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| employeeId | String | NO | - | 従業員ID（ユニーク） |
| email | String(255) | NO | - | メールアドレス（ユニーク） |
| passwordHash | String(255) | NO | - | パスワードハッシュ |
| status | UserStatus | NO | ACTIVE | ステータス |
| lastLoginAt | DateTime | YES | - | 最終ログイン日時 |
| twoFactorEnabled | Boolean | NO | false | 二要素認証有効 |
| twoFactorSecret | String(255) | YES | - | 二要素認証シークレット |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| employee | 1:1 | 従業員 |
| roles | 1:N | ユーザーロール |
| notifications | 1:N | 通知 |
| createdFiles | 1:N | 作成ファイル |
| activityLogs | 1:N | アクティビティログ |
| createdReports | 1:N | 作成報告 |
| createdInternalMemos | 1:N | 作成メモ |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | employeeId | UNIQUE |
| - | email | UNIQUE |
| - | status | INDEX |
| - | lastLoginAt | INDEX |

---

### 9.2. ロール: `roles`

#### 概要
ユーザーに割り当てる役割（管理者、マネージャー、一般など）を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| name | String(100) | NO | - | ロール名（ユニーク） |
| description | Text | YES | - | 説明 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| users | 1:N | ユーザーロール |
| permissions | 1:N | ロール権限 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | name | UNIQUE |

---

### 9.3. 権限: `permissions`

#### 概要
システム内の各リソースに対するアクション権限を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| name | String(100) | NO | - | 権限名（ユニーク） |
| description | Text | YES | - | 説明 |
| resource | String(100) | NO | - | リソース名 |
| action | String(50) | NO | - | アクション名 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| roles | 1:N | ロール権限 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | name | UNIQUE |
| - | resource | INDEX |

---

### 9.4. ユーザーロール中間テーブル: `user_roles`

#### 概要
ユーザーとロールの多対多の関連を管理する中間テーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| userId | String | NO | - | ユーザーID |
| roleId | String | NO | - | ロールID |
| createdAt | DateTime | NO | now() | 作成日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| user | N:1 | ユーザー（削除時カスケード） |
| role | N:1 | ロール（削除時カスケード） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | userId, roleId | UNIQUE |
| - | userId | INDEX |
| - | roleId | INDEX |

---

### 9.5. ロール権限中間テーブル: `role_permissions`

#### 概要
ロールと権限の多対多の関連を管理する中間テーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| roleId | String | NO | - | ロールID |
| permissionId | String | NO | - | 権限ID |
| createdAt | DateTime | NO | now() | 作成日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| role | N:1 | ロール（削除時カスケード） |
| permission | N:1 | 権限（削除時カスケード） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | roleId, permissionId | UNIQUE |
| - | roleId | INDEX |
| - | permissionId | INDEX |

---

## 10. 協力会社・資材

### 10.1. 取引先マスタ（協力会社・仕入先）: `vendors`

#### 概要
協力会社や資材仕入先などの外部取引先情報を管理するマスタテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| code | String(20) | NO | - | 取引先コード（ユニーク） |
| name | String(255) | NO | - | 取引先名 |
| kana | String(255) | YES | - | フリガナ |
| vendorType | VendorType | NO | - | 取引先種別 |
| postalCode | String(10) | YES | - | 郵便番号 |
| address | String(500) | YES | - | 住所 |
| phone | String(20) | YES | - | 電話番号 |
| email | String(255) | YES | - | メールアドレス |
| representative | String(100) | YES | - | 代表者名 |
| contactPerson | String(100) | YES | - | 担当者名 |
| creditLimit | Decimal(15,2) | YES | - | 与信限度額 |
| paymentTerms | String(255) | YES | - | 支払条件 |
| bankName | String(100) | YES | - | 銀行名 |
| branchName | String(100) | YES | - | 支店名 |
| accountType | String(50) | YES | - | 口座種別 |
| accountNumber | String(20) | YES | - | 口座番号 |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| materials | 1:N | 優先仕入資材 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | code | UNIQUE |
| - | vendorType | INDEX |
| - | createdAt | INDEX |

---

### 10.2. 資材マスタ: `materials`

#### 概要
工事で使用する資材情報を管理するマスタテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| code | String(20) | NO | - | 資材コード（ユニーク） |
| name | String(255) | NO | - | 資材名 |
| unit | String(20) | NO | - | 単位（m3, kg, 式など） |
| standardPrice | Decimal(15,2) | YES | - | 標準単価 |
| preferredVendorId | String | YES | - | 優先仕入先ID |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| preferredVendor | N:1 | 優先仕入先 |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | code | UNIQUE |
| - | preferredVendorId | INDEX |
| - | createdAt | INDEX |

---

## 11. その他

### 11.1. 顧客イベント: `events`

#### 概要
顧客との打ち合わせ、電話、訪問などのイベント履歴を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| customerId | String | NO | - | 顧客ID |
| type | EventType | NO | - | イベントタイプ |
| title | String(255) | NO | - | タイトル |
| description | Text | YES | - | 説明 |
| eventDate | DateTime | NO | - | イベント日時 |
| location | String(500) | YES | - | 場所 |
| notes | Text | YES | - | 備考 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| customer | N:1 | 顧客（削除時カスケード） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | customerId | INDEX |
| - | eventDate | INDEX |
| - | type | INDEX |

---

### 11.2. 販促情報: `promotions`

#### 概要
顧客向けの販促キャンペーンやお知らせ情報を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| title | String(255) | NO | - | タイトル |
| description | Text | YES | - | 説明 |
| content | Text | NO | - | 内容 |
| status | PromotionStatus | NO | DRAFT | ステータス |
| startDate | Date | YES | - | 開始日 |
| endDate | Date | YES | - | 終了日 |
| targetCustomerIds | Text | YES | - | 対象顧客ID（JSON配列） |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| なし | - | - |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | status | INDEX |
| - | startDate | INDEX |
| - | endDate | INDEX |

---

### 11.3. 添付ファイル（汎用）: `files`

#### 概要
各種エンティティに関連する汎用的なファイル添付を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| fileName | String(255) | NO | - | ファイル名 |
| originalName | String(255) | NO | - | オリジナルファイル名 |
| filePath | String(500) | NO | - | ファイルパス |
| fileSize | Int | NO | - | ファイルサイズ（bytes） |
| mimeType | String(100) | NO | - | MIMEタイプ |
| fileType | FileType | NO | - | ファイルタイプ |
| entityType | String(100) | YES | - | 関連エンティティタイプ |
| entityId | String | YES | - | 関連エンティティID |
| uploadedBy | String | NO | - | アップロードユーザーID |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| uploader | N:1 | アップロードユーザー |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | entityType, entityId | INDEX |
| - | uploadedBy | INDEX |
| - | createdAt | INDEX |

---

### 11.4. 通知: `notifications`

#### 概要
ユーザーへのシステム通知を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| userId | String | NO | - | 通知先ユーザーID |
| type | NotificationType | NO | - | 通知タイプ |
| title | String(255) | NO | - | タイトル |
| message | Text | NO | - | メッセージ |
| isRead | Boolean | NO | false | 既読フラグ |
| link | String(500) | YES | - | リンクURL |
| createdAt | DateTime | NO | now() | 作成日時 |
| readAt | DateTime | YES | - | 既読日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| user | N:1 | ユーザー（削除時カスケード） |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | userId | INDEX |
| - | isRead | INDEX |
| - | createdAt | INDEX |

---

### 11.5. システム設定: `system_settings`

#### 概要
システム全体の各種設定値を管理するテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| key | String(100) | NO | - | 設定キー（ユニーク） |
| value | Text | NO | - | 設定値 |
| category | String(100) | NO | - | カテゴリ |
| description | Text | YES | - | 説明 |
| createdAt | DateTime | NO | now() | 作成日時 |
| updatedAt | DateTime | NO | - | 更新日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| なし | - | - |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | key | UNIQUE |
| - | category | INDEX |

---

### 11.6. アクティビティログ: `activity_logs`

#### 概要
ユーザーのシステム操作履歴を記録する監査ログテーブル。

#### カラム一覧

| カラム名 | 型 | NULL | デフォルト | 説明 |
|---------|-----|------|-----------|------|
| id | String | NO | cuid() | 主キー |
| userId | String | NO | - | ユーザーID |
| action | String(100) | NO | - | アクション |
| entityType | String(100) | NO | - | エンティティタイプ |
| entityId | String | YES | - | エンティティID |
| details | Text | YES | - | 詳細（JSON） |
| ipAddress | String(50) | YES | - | IPアドレス |
| userAgent | String(500) | YES | - | ユーザーエージェント |
| createdAt | DateTime | NO | now() | 作成日時 |

#### リレーション

| リレーション先 | 関係 | 説明 |
|-------------|------|------|
| user | N:1 | ユーザー |

#### インデックス

| インデックス名 | カラム | 種類 |
|-------------|--------|------|
| - | userId | INDEX |
| - | action | INDEX |
| - | entityType | INDEX |
| - | createdAt | INDEX |

---

## 付録: ER図参考情報

### 主要なリレーション構造

#### 組織構造
```
Organization (1:N) Department (1:N) Employee
```

#### 顧客・物件・工事
```
Customer (1:N) Property (1:N) Construction
Customer (1:N) Construction
Employee (営業担当) (1:N) Customer
Employee (現場監督) (1:N) Construction
```

#### 工事関連
```
Construction (1:N) BudgetCategory (1:N) BudgetItem
Construction (1:N) Schedule (1:N) ScheduleDependency
Construction (1:N) Milestone
Construction (1:N) ConstructionMember (N:1) Employee
Construction (1:N) Photo/Document/Report/InternalMemo
```

#### 認証・認可
```
Employee (1:1) User (N:M) Role (N:M) Permission
```

---

## 変更履歴

| 日付 | バージョン | 変更内容 |
|-----|----------|---------|
| 2025-11-06 | 1.0 | 初版作成 |
