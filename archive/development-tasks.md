# 開発タスク詳細（緊急プロトタイプ）

## 目標
明日10社へのデモ用プロトタイプを**今日中（4-6時間）**で完成させる。

## 重要: YOLOモード原則

```
✅ DO
- 見た目重視
- 動けばOK
- ハードコードOK
- コピペOK
- ChatGPT/Claude活用

❌ DON'T
- テスト書かない
- 型安全性気にしない
- パフォーマンス気にしない
- エラーハンドリング最小限
- リファクタリングしない
```

---

## タスク一覧（優先順位順）

### Task 0: プロジェクトセットアップ（30分）

#### 0-1. Next.jsプロジェクト作成

```bash
cd /workspace
npx create-next-app@latest web
# ✓ TypeScript: Yes
# ✓ ESLint: Yes
# ✓ Tailwind CSS: Yes
# ✓ App Router: Yes
# ✓ Import alias: Yes (@/*)

cd web
```

#### 0-2. Shadcn/ui セットアップ

```bash
npx shadcn-ui@latest init
# ✓ Style: Default
# ✓ Base color: Slate
# ✓ CSS variables: Yes

# 必要なコンポーネントをインストール
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
npx shadcn-ui@latest add table
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add select
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add dropdown-menu
```

#### 0-3. 追加ライブラリインストール

```bash
npm install recharts date-fns lucide-react
npm install @tanstack/react-table
npm install react-hot-toast
```

---

### Task 1: レイアウト・ナビゲーション（30分）

#### 1-1. サイドバーレイアウト作成

**ファイル: `app/layout.tsx`**

```typescript
// サイドバー付きレイアウト
// メニュー項目:
// - ダッシュボード
// - 顧客管理
// - 見積管理
// - 工事管理
// - 原価管理
// - 写真管理
```

**デザイン参考:**
- 左サイドバー（幅240px）
- トップバー（高さ64px）
- ユーザーアバター・ログアウトボタン（右上）

#### 1-2. ダミーデータ作成

**ファイル: `lib/mock-data.ts`**

```typescript
export const mockCustomers = [
  {
    id: 1,
    name: "田中建設株式会社",
    phone: "03-1234-5678",
    email: "tanaka@example.com",
    address: "東京都渋谷区...",
    status: "active"
  },
  // ... 20件程度
];

export const mockEstimates = [
  {
    id: 1,
    customerId: 1,
    customerName: "田中建設株式会社",
    totalAmount: 5000000,
    status: "draft",
    createdAt: "2025-10-01"
  },
  // ... 15件程度
];

export const mockConstructions = [
  {
    id: 1,
    name: "〇〇マンション新築工事",
    customerId: 1,
    status: "in_progress",
    progress: 65,
    startDate: "2025-08-01",
    endDate: "2025-12-31"
  },
  // ... 10件程度
];

export const mockSchedules = [
  {
    id: 1,
    constructionId: 1,
    taskName: "基礎工事",
    startDate: "2025-08-01",
    endDate: "2025-08-31",
    progress: 100
  },
  // ... 各工事に5-10タスク
];

export const mockCosts = [
  {
    id: 1,
    constructionId: 1,
    category: "材料費",
    budgetAmount: 2000000,
    actualAmount: 1800000
  },
  // ...
];

export const mockPhotos = [
  {
    id: 1,
    constructionId: 1,
    url: "/placeholder-photo.jpg",
    caption: "基礎工事完了",
    takenAt: "2025-08-31"
  },
  // ... 50件程度
];
```

---

### Task 2: ダッシュボード（40分）

**ファイル: `app/page.tsx`**

#### 実装内容

1. **KPIカード（4つ）**
   - 進行中工事: 10件
   - 今月売上: ¥25,000,000
   - 未回収金: ¥8,500,000
   - 今月見積: 15件

2. **売上推移グラフ**
   - Recharts で折れ線グラフ
   - 過去6ヶ月のダミーデータ

3. **工事進捗状況**
   - 進行中工事トップ5
   - プログレスバー表示

4. **最近の活動**
   - 見積作成、工事開始などのタイムライン

**使用コンポーネント:**
- Card (Shadcn/ui)
- LineChart (recharts)
- Badge (Shadcn/ui)

---

### Task 3: 顧客一覧（30分）

**ファイル: `app/customers/page.tsx`**

#### 実装内容

1. **検索バー**
   - 顧客名、電話番号で検索（フロントエンドフィルタ）

2. **顧客テーブル**
   - @tanstack/react-table 使用
   - カラム: ID, 顧客名, 電話番号, メール, ステータス, アクション
   - ソート機能
   - ページネーション（10件/ページ）

3. **新規登録ボタン**
   - クリックで簡易フォームダイアログ表示
   - 実際の登録処理は不要（閉じるだけでOK）

**使用コンポーネント:**
- Table (Shadcn/ui)
- Input (検索用)
- Button
- Dialog (新規登録用)

---

### Task 4: 見積作成画面（60分）

**ファイル: `app/estimates/new/page.tsx`**

#### 実装内容

**Excel風グリッドUI（最重要）**

```bash
npm install react-data-grid
# または
npm install handsontable @handsontable/react
```

1. **基本情報セクション**
   - 顧客選択（セレクトボックス）
   - 見積日、有効期限
   - 件名

2. **見積明細グリッド**
   - カラム: 項目名, 数量, 単位, 単価, 金額
   - セル編集可能
   - 行追加・削除ボタン
   - 自動計算（数量 × 単価 = 金額）
   - 小計・消費税・合計の自動計算

3. **アクション**
   - 保存ボタン（アラート表示のみ）
   - PDF出力ボタン（アラート表示のみ）

**ダミーデータ例:**
```typescript
const initialRows = [
  { id: 1, name: "基礎工事", quantity: 1, unit: "式", unitPrice: 2000000, amount: 2000000 },
  { id: 2, name: "鉄筋工事", quantity: 1, unit: "式", unitPrice: 1500000, amount: 1500000 },
  // ...
];
```

---

### Task 5: ガントチャート（60分）

**ファイル: `app/constructions/[id]/schedule/page.tsx`**

#### ライブラリ選定

```bash
# オプション1: dhtmlx-gantt (無料版)
npm install dhtmlx-gantt

# オプション2: react-gantt-chart (シンプル)
npm install gantt-task-react

# オプション3: 自作（CSS Grid）
# 時間がない場合は推奨しない
```

#### 実装内容

1. **ガントチャート表示**
   - タスク名、開始日、終了日、進捗率
   - バーチャート形式
   - 月・週単位の時間軸

2. **タスク一覧（左側）**
   - タスク名
   - 担当者
   - 進捗率（プログレスバー）

3. **インタラクション**
   - バーをホバーで詳細表示
   - クリックで編集ダイアログ（表示のみ、保存不要）

**ダミーデータ:**
```typescript
const tasks = [
  {
    id: 1,
    name: "基礎工事",
    start: new Date("2025-08-01"),
    end: new Date("2025-08-31"),
    progress: 100,
  },
  {
    id: 2,
    name: "鉄筋工事",
    start: new Date("2025-09-01"),
    end: new Date("2025-09-30"),
    progress: 80,
  },
  // ... 10-15タスク
];
```

---

### Task 6: 工事一覧（30分）

**ファイル: `app/constructions/page.tsx`**

#### 実装内容

1. **カード表示**
   - グリッドレイアウト（3カラム）
   - 各カード:
     - 工事名
     - 顧客名
     - 進捗率（プログレスバー）
     - ステータスバッジ
     - 期間

2. **フィルター**
   - ステータス別（進行中/完了/中断）
   - 簡易検索

3. **クリック**
   - 工事詳細ページ（簡易情報表示のみ）

---

### Task 7: 写真管理（30分）

**ファイル: `app/photos/page.tsx`**

#### 実装内容

1. **写真グリッド**
   - 3-4カラムのグリッドレイアウト
   - プレースホルダー画像使用
   - ホバーでキャプション表示

2. **アップロードボタン**
   - ファイル選択UI（実際のアップロードなし）
   - アラート表示のみ

3. **フィルター**
   - 工事別
   - 日付範囲

**プレースホルダー画像:**
```typescript
// Unsplash Placeholder使用
const photoUrl = `https://source.unsplash.com/400x300/?construction,${id}`;
```

---

## 完成チェックリスト

### 画面動作確認

- [ ] ダッシュボードが表示される
- [ ] サイドバーメニューで各画面に遷移できる
- [ ] 顧客一覧が表示され、検索・ソートができる
- [ ] 見積作成画面でグリッドが操作できる
- [ ] ガントチャートが表示される
- [ ] 工事一覧がカード表示される
- [ ] 写真一覧がグリッド表示される

### デザイン確認

- [ ] Shadcn/uiの統一感あるデザイン
- [ ] レスポンシブ不要（デスクトップのみでOK）
- [ ] 色使いが統一されている
- [ ] フォントサイズが適切

### デモ準備

- [ ] Vercelにデプロイ完了
- [ ] デモ用URLが取得できている
- [ ] 各画面が5秒以内に表示される
- [ ] エラーが表示されていない

---

## デプロイ手順

### Vercel デプロイ

```bash
# Vercel CLI インストール
npm install -g vercel

# デプロイ実行
cd /workspace/web
vercel

# 本番デプロイ
vercel --prod
```

### GitHub連携（オプション）

```bash
git add .
git commit -m "feat: 緊急プロトタイプ完成"
git push origin main

# VercelダッシュボードでGitHub連携
```

---

## トラブルシューティング

### ビルドエラー
```bash
# 型エラーは無視
# next.config.js に追加:
typescript: {
  ignoreBuildErrors: true,
}
```

### スタイルが反映されない
```bash
# Tailwind CSSキャッシュクリア
npm run build
```

### Vercelデプロイ失敗
```bash
# ローカルビルド確認
npm run build
# エラー箇所を修正してから再デプロイ
```

---

## 次のステップ（明日以降）

1. 顧客からのフィードバック収集
2. 本格開発の6ヶ月計画開始
3. バックエンドAPI実装
4. 認証実装
5. データベース構築

---

## 更新履歴
- 2025-10-09: 初版作成（緊急プロトタイプ開発用）
