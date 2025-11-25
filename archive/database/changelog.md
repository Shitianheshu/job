# データベース変更履歴

このファイルには、データベーススキーマの変更履歴を時系列で記録します。

---

## 2025-10-16: マスタテーブル追加（Phase 1完了）

### マイグレーション名
- `20251016224213_add_master_tables`

### 変更内容

#### 追加したテーブル（7テーブル）
1. **organizations** - 組織マスタ（本社・支店・営業所）
2. **departments** - 部署マスタ（階層構造対応）
3. **employees** - 従業員マスタ
4. **vendors** - 取引先マスタ（協力会社・資材仕入先）
5. **materials** - 資材マスタ
6. **construction_types** - 工事種別マスタ
7. **processes** - 工程マスタ

#### 追加したEnum型（2つ）
- `OrganizationType` (HEAD_OFFICE, BRANCH, SALES_OFFICE)
- `VendorType` (SUBCONTRACTOR, SUPPLIER, BOTH)

#### 既存テーブルの変更

**customers テーブル:**
- 追加: `salesRepId` (VARCHAR(191) NULL) - 営業担当者ID（employeesへの外部キー）

**constructions テーブル:**
- 削除: `manager` (VARCHAR(100)) - 文字列フィールド
- 追加: `managerId` (VARCHAR(191) NULL) - 現場監督ID（employeesへの外部キー）
- 追加: `constructionTypeId` (VARCHAR(191) NULL) - 工事種別ID

**purchases テーブル:**
- 削除: `vendor` (VARCHAR(255)) - 発注先文字列
- 削除: `item` (VARCHAR(255)) - 発注品目文字列
- 追加: `vendorId` (VARCHAR(191) NOT NULL) - 発注先ID（vendorsへの外部キー）
- 追加: `materialId` (VARCHAR(191) NOT NULL) - 資材ID（materialsへの外部キー）
- 追加: `quantity` (DECIMAL(15,3) NOT NULL) - 数量
- 追加: `unitPrice` (DECIMAL(15,2) NOT NULL) - 単価

#### 新しい外部キー制約（10個）
- `departments.organizationId` → `organizations.id`
- `departments.parentDepartmentId` → `departments.id` (自己参照、階層構造)
- `departments.managerEmployeeId` → `employees.id`
- `employees.departmentId` → `departments.id`
- `materials.preferredVendorId` → `vendors.id`
- `processes.constructionTypeId` → `construction_types.id`
- `customers.salesRepId` → `employees.id`
- `constructions.constructionTypeId` → `construction_types.id`
- `constructions.managerId` → `employees.id`
- `purchases.vendorId` → `vendors.id`
- `purchases.materialId` → `materials.id`

#### 新しいインデックス
- 組織種別、取引先種別でのインデックス
- 従業員コード、取引先コード、資材コードにUNIQUE制約
- 各テーブルのcreatedAtにインデックス
- 部署の階層構造用インデックス
- 工程の順序用インデックス

### 変更理由
DB設計分析の結果、以下の重大な設計不足が判明：
1. **文字列管理の問題**: 現場監督、発注先、資材が文字列で管理されており、表記ゆれ、履歴管理、分析が困難
2. **自社組織情報の欠如**: 従業員、部署、組織の情報が一切なく、業務管理が不可能
3. **取引先情報の欠如**: 協力会社や仕入先の詳細情報、与信管理ができない
4. **資材管理の欠如**: 資材の標準単価、単位、仕入先情報がない

これらを解決するため、Phase 1として必須マスタテーブルを追加。

### 影響範囲

**既存データへの影響:**
- ⚠️ `purchases`テーブルのデータが空だったため、NOT NULL制約の追加が可能
- ⚠️ `constructions.manager`（文字列）が削除され、`managerId`（外部キー）に変更
- ⚠️ 既存の工事データは現場監督が未設定状態になる（後でマスタ登録後に紐付け必要）

**アプリケーションコードへの影響:**
- 🔴 モックデータの構造変更が必要
- 🔴 発注画面で発注先・資材をプルダウン選択に変更必要
- 🔴 工事画面で現場監督をプルダウン選択に変更必要
- 🔴 顧客画面で営業担当をプルダウン選択に変更必要

**パフォーマンスへの影響:**
- ✅ 文字列検索からINDEX付き外部キー検索に変更されパフォーマンス向上
- ✅ JOIN可能になり複雑な分析クエリが高速化

### データモデルの改善点

**改善前（問題あり）:**
```typescript
// 文字列で管理（表記ゆれ、分析困難）
Construction {
  manager: "山本太郎"  // 文字列
}
Purchase {
  vendor: "山田鉄筋"   // 文字列、表記ゆれ発生
  item: "鉄筋D13"      // 文字列
}
```

**改善後（マスタ管理）:**
```typescript
// 正規化されたマスタ管理
Construction {
  managerId: "employee_xxx"  // 従業員マスタへの参照
  manager: Employee {
    employeeCode: "E001"
    name: "山本太郎"
    department: Department { name: "工事部" }
  }
}
Purchase {
  vendorId: "vendor_xxx"     // 取引先マスタへの参照
  materialId: "material_xxx" // 資材マスタへの参照
  quantity: 100.000
  unitPrice: 12000.00
}
```

### 技術仕様
- **階層構造**: Departmentは自己参照で階層構造を実現
- **在職管理**: Employeeに`isActive`フラグと`retirementDate`で退職者管理
- **コードの一意性**: 各マスタのcodeフィールドにUNIQUE制約
- **数量精度**: `quantity`はDECIMAL(15,3)で小数点3桁まで対応

### 次のステップ
1. マスタデータの初期登録（組織、部署、従業員、取引先、資材）
2. モックデータの構造変更
3. 画面UIの更新（プルダウン選択対応）
4. 既存工事データへの現場監督紐付け

### レビュアー
- （セルフレビュー完了）

### 備考
- 「その他検討すべきマスタ」（原価科目、単位、役職、権限）は今回対象外
- 将来的にはロールベースアクセス制御（RBAC）の実装も検討

---

## 2025-10-16: 初回マイグレーション完了

### マイグレーション名
- `20251016223036_init`

### 変更内容

#### 作成したテーブル
1. **customers** - 顧客マスタ
2. **properties** - 物件マスタ
3. **constructions** - 工事マスタ
4. **budget_categories** - 予算カテゴリ（4大原価）
5. **budget_items** - 予算明細
6. **purchases** - 発注
7. **billings** - 請求
8. **payments** - 入金

#### 作成したEnum型
- `CustomerType` (CORPORATE, INDIVIDUAL)
- `PropertyType` (OFFICE_BUILDING, HOUSE, APARTMENT)
- `ConstructionStatus` (PLANNING, IN_PROGRESS, COMPLETED, CANCELED)
- `PurchaseStatus` (ORDERED, DELIVERED, CANCELED)
- `BillingStatus` (DRAFT, ISSUED, PAID, OVERDUE, CANCELED)
- `BillingType` (INITIAL, INTERIM, FINAL, ADDITIONAL)
- `PaymentMethod` (BANK_TRANSFER, CASH, CHECK, CREDIT_CARD)
- `BudgetCategoryType` (MATERIALS, LABOR, SUBCONTRACT, EXPENSES)

#### 外部キー制約
- `properties.customerId` → `customers.id`
- `constructions.customerId` → `customers.id`
- `constructions.propertyId` → `properties.id`
- `budget_categories.constructionId` → `constructions.id` (CASCADE削除)
- `budget_items.categoryId` → `budget_categories.id` (CASCADE削除)
- `purchases.constructionId` → `constructions.id`
- `billings.constructionId` → `constructions.id`
- `payments.billingId` → `billings.id`

#### インデックス
- 顧客種別、物件種別、工事ステータスなどでのインデックス作成
- 日付フィールド（createdAt, startDate, issueDate等）へのインデックス作成
- 外部キーフィールドへのインデックス作成

### 変更理由
モックデータから本格的なデータベース管理への移行。以下の階層構造を実現：
- 顧客 → 物件 → 工事 → (予算/発注/請求/入金)

### 影響範囲
- **既存データ**: なし（空のデータベースから初回マイグレーション）
- **アプリケーションコード**: まだモックデータを使用中（今後Prisma Clientへ移行予定）
- **パフォーマンス**: 適切なインデックスを設定済み

### 技術仕様
- **文字コード**: utf8mb4_unicode_ci
- **金額フィールド**: DECIMAL(15,2) - 最大13桁、小数点2桁
- **ID**: cuid() - 衝突しにくいユニークID
- **タイムスタンプ**: createdAt, updatedAt自動管理

### レビュアー
- （セルフレビュー完了）

### 備考
- シャドウデータベースの権限問題を解決：`GRANT ALL PRIVILEGES ON prisma_migrate_shadow%.* TO 'dbuser'@'%';`
- Prisma Clientは `/src/web/lib/generated/prisma` に生成
- 次ステップ: モックデータからPrisma Clientへの移行

---

## 2025-10-16: プロジェクト開始

### 状態
- ~~Prismaセットアップ前~~ → **Prismaセットアップ完了**
- ~~モックデータのみで動作中~~ → **データベース構築完了**

### 現在のデータ構造（TypeScript型）

```typescript
// 顧客マスタ
interface Customer {
  id: string                    // 'C001'
  name: string                  // '山田建設株式会社'
  kana: string                  // 'ヤマダケンセツ'
  postalCode: string            // '150-0001'
  address: string               // '東京都渋谷区神宮前1-1-1'
  phone: string                 // '03-1234-5678'
  email: string                 // 'info@yamada-const.co.jp'
  representative: string        // '山田太郎'
  contactPerson: string         // '山田次郎'
  customerType: '法人' | '個人'
  businessStartDate: string     // '2020-04-01'
  creditLimit: number           // 50000000
  paymentTerms: string          // '月末締め翌月末払い'
  notes: string
}

// 物件マスタ
interface Property {
  id: string                    // 'B001'
  customerId: string            // 'C001'
  name: string                  // '山田ビル'
  postalCode: string            // '150-0001'
  address: string               // '東京都渋谷区1-2-3'
  propertyType: 'オフィスビル' | '戸建住宅' | 'マンション'
  structure: string             // 'SRC造'
  floors: number                // 8
  totalFloorArea: number        // 3500
  buildYear: number             // 1995
  owner: string                 // '山田建設株式会社'
  notes: string
}

// 工事マスタ
interface Construction {
  id: string                    // 'P001'
  customerId: string            // 'C001'
  propertyId: string            // 'B001'
  customerName: string          // '山田建設株式会社'
  name: string                  // 'オフィスビル改修工事'
  location: string              // '東京都渋谷区1-2-3'
  startDate: string             // '2025-08-01'
  endDate: string               // '2025-12-31'
  budget: number                // 22000000
  spent: number                 // 13200000
  progress: number              // 60
  status: 'in_progress'
  manager: string               // '山本太郎'
}

// 予算（4大原価）
interface Budget {
  constructionId: string        // 'P001'
  categories: BudgetCategory[]
}

interface BudgetCategory {
  category: '材料費' | '労務費' | '外注費' | '経費'
  budget: number                // 8800000
  actual: number                // 5280000
  items: BudgetItem[]
}

interface BudgetItem {
  name: string                  // '鉄筋'
  budget: number                // 2000000
  actual: number                // 1200000
}

// 発注
interface Purchase {
  id: string                    // 'PO-001'
  constructionId: string        // 'P001'
  vendor: string                // '山田鉄筋'
  item: string                  // '鉄筋D13'
  amount: number                // 1200000
  orderDate: string             // '2025-08-05'
  deliveryDate: string          // '2025-08-15'
  status: '納品済' | '発注済'
}

// 請求
interface Billing {
  id: string                    // 'INV-001'
  constructionId: string        // 'P001'
  amount: number                // 7000000
  issueDate: string             // '2025-09-30'
  dueDate: string               // '2025-10-31'
  status: '請求済' | '未請求'
  paidAmount: number            // 7000000
  paymentDate: string | null    // '2025-10-25'
  type: '着工金' | '中間金' | '完成金'
}

// 入金
interface Payment {
  id: string                    // 'PAY-001'
  billingId: string             // 'INV-001'
  amount: number                // 7000000
  paymentDate: string           // '2025-10-25'
  method: '銀行振込'
}
```

### 次のステップ
- Prisma Schemaの設計
- 初回マイグレーション作成
- モックデータからの移行

---

## テンプレート（今後の変更時に使用）

```markdown
## YYYY-MM-DD: 変更タイトル

### マイグレーション名
- `YYYYMMDDHHMMSS_description`

### 変更内容
- 追加したテーブル・カラム
- 削除したテーブル・カラム
- 変更したカラム定義
- 追加したインデックス

### 変更理由
なぜこの変更が必要だったのか

### 影響範囲
- 既存データへの影響
- アプリケーションコードへの影響
- パフォーマンスへの影響

### マイグレーションSQL（重要な部分のみ）
```sql
ALTER TABLE constructions ADD COLUMN new_field VARCHAR(255);
```

### レビュアー
- @username

### 備考
その他の注意事項
```

---

## 更新履歴

- 2025-10-16: 変更履歴ファイル作成
