# データベース設計分析レポート

## 実施日
2025-10-16

## 分析対象
初回マイグレーション `20251016223036_init` 後のスキーマ

---

## 🔴 現在の設計の問題点

### 1. 文字列で管理されているべきマスタデータ

現在のスキーマでは、本来マスタテーブルで管理すべきデータが文字列フィールドになっています。

| テーブル | フィールド | 現在の型 | 問題点 |
|---------|-----------|---------|--------|
| `constructions` | `manager` | `String` | 現場監督が文字列。従業員マスタがない |
| `purchases` | `vendor` | `String` | 発注先が文字列。取引先マスタがない |
| `purchases` | `item` | `String` | 発注品目が文字列。資材マスタがない |
| `customers` | `contactPerson` | `String` | 顧客担当者が文字列 |

**具体的な影響:**
- ❌ 同じ発注先名でも表記ゆれで別扱いになる（例:「山田鉄筋」「㈱山田鉄筋」「株式会社山田鉄筋」）
- ❌ 従業員の異動・退職時の履歴管理ができない
- ❌ 資材の単価推移、仕入先別の比較ができない
- ❌ 取引先の与信管理、支払条件管理ができない
- ❌ 営業担当者別の売上分析ができない

---

## 📋 欠けている重要なマスタ

### A. 自社組織関連（必須）

#### 1. 組織マスタ (Organizations)
**目的**: 自社の会社情報、複数拠点対応

```typescript
interface Organization {
  id: string
  code: string           // 組織コード
  name: string           // 組織名
  type: '本社' | '支店' | '営業所'
  postalCode: string
  address: string
  phone: string
  representativeName: string
  establishedDate: Date
  notes: string
}
```

**必要な理由:**
- 複数拠点の建設会社に対応
- 拠点ごとの売上・原価管理
- 拠点間の人事異動管理

#### 2. 部署マスタ (Departments)
**目的**: 営業部、工事部、経理部などの部署管理

```typescript
interface Department {
  id: string
  organizationId: string  // 所属組織
  code: string            // 部署コード
  name: string            // 部署名（営業部、工事部など）
  parentDepartmentId?: string  // 親部署（階層構造）
  managerEmployeeId?: string   // 部署長
  notes: string
}
```

**必要な理由:**
- 部署別の業績管理
- 承認フローの実装
- 組織改編への対応

#### 3. 従業員マスタ (Employees)
**目的**: 社員情報、所属部署、役職の管理

```typescript
interface Employee {
  id: string
  employeeCode: string     // 社員番号
  name: string
  kana: string
  departmentId: string     // 所属部署
  positionId?: string      // 役職
  email: string
  phone: string
  hireDate: Date
  retirementDate?: Date
  isActive: boolean        // 在職中かどうか
  notes: string
}
```

**必要な理由:**
- 現場監督のアサイン (`constructions.manager` を外部キー化)
- 営業担当のアサイン (customerにemployeeIdを追加)
- 発注担当者の記録
- 退職者の履歴保持

### B. 取引先関連（必須）

#### 4. 取引先マスタ (Vendors)
**目的**: 協力会社、資材仕入先の管理

```typescript
interface Vendor {
  id: string
  code: string              // 取引先コード
  name: string
  kana: string
  vendorType: '協力会社' | '資材仕入先' | '両方'
  postalCode: string
  address: string
  phone: string
  email: string
  representative: string
  contactPerson: string
  creditLimit: Decimal      // 与信限度額
  paymentTerms: string      // 支払条件
  bankName: string
  branchName: string
  accountType: string
  accountNumber: string
  notes: string
}
```

**必要な理由:**
- `purchases.vendor` を文字列から外部キーへ変更（必須）
- 取引先別の発注金額集計
- 与信管理、支払条件管理
- 振込先情報の一元管理

### C. 資材・工事種別関連

#### 5. 資材マスタ (Materials)
**目的**: 鉄筋、コンクリート、塗料などの資材管理

```typescript
interface Material {
  id: string
  code: string              // 資材コード
  name: string              // 資材名
  categoryId?: string       // 資材カテゴリ
  unit: string              // 単位（m3, kg, 式など）
  standardPrice: Decimal    // 標準単価
  preferredVendorId?: string // 優先仕入先
  notes: string
}
```

**必要な理由:**
- `purchases.item` を文字列から外部キーへ変更
- 資材別の単価推移分析
- 発注時の単価チェック
- 在庫管理への拡張

#### 6. 工事種別マスタ (ConstructionTypes)
**目的**: 新築工事、改修工事、解体工事などの分類

```typescript
interface ConstructionType {
  id: string
  code: string
  name: string              // 新築工事、改修工事など
  standardDuration: number  // 標準工期（日数）
  notes: string
}
```

**必要な理由:**
- 工事種別ごとの分析
- 見積もり時の工期設定支援
- 工事種別別の原価率分析

#### 7. 工程マスタ (Processes)
**目的**: 基礎工事、躯体工事、仕上げ工事などのフェーズ管理

```typescript
interface Process {
  id: string
  constructionTypeId?: string  // 工事種別
  code: string
  name: string                 // 基礎工事、躯体工事など
  order: number                // 工程順序
  standardDuration: number     // 標準日数
  notes: string
}
```

**必要な理由:**
- 工程管理・スケジュール管理
- 工程ごとの原価管理
- 進捗管理の詳細化

---

## 🔧 その他検討すべきマスタ（優先度: 中〜低）

以下は今後必要に応じて追加を検討：

### 8. 原価科目マスタ
4大原価より詳細な分類が必要な場合

### 9. 単位マスタ
m3, kg, 式などを統一管理

### 10. 役職マスタ
部長、課長、主任などの役職定義

### 11. 権限マスタ
ロールベースアクセス制御（RBAC）用

---

## 📊 改善実装の優先順位

### Phase 1: 最優先（今すぐ実装）
1. **従業員マスタ** - `constructions.manager` を外部キー化
2. **取引先マスタ** - `purchases.vendor` を外部キー化
3. **資材マスタ** - `purchases.item` を外部キー化
4. **部署マスタ** - 従業員マスタの前提条件
5. **組織マスタ** - 部署マスタの前提条件

### Phase 2: 次に実装
6. **工事種別マスタ** - 工事分類の強化
7. **工程マスタ** - スケジュール管理の基盤

### Phase 3: 将来的に検討
- 原価科目マスタ
- 単位マスタ
- 役職マスタ
- 権限マスタ

---

## 🚀 次のアクション

1. Phase 1のマスタテーブルをPrisma Schemaに追加
2. 既存テーブルの文字列フィールドを外部キーに変更
3. マイグレーション作成・実行
4. changelog.md更新

---

## 更新履歴

- 2025-10-16: 初版作成（初回マイグレーション後の分析）
