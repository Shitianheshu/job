# AI開発エージェント用プロンプト

**以下の内容をDevContainer内のClaude Codeに貼り付けて開発開始してください**

---

# 🚀 緊急プロトタイプ開発ミッション

## 状況説明

**明日、1社の顧客に対して10種類の異なるUIデモを見せる必要があります。**

- 時間: 今日中（開始から4-6時間）
- 目的: 顧客に10パターンのUIを見せて、どれが一番響くか検証
- 成果物: ローカルで動くプロトタイプ

## あなたのミッション

**Next.js + Shadcn/ui を使って、10種類のUIバリエーションを持つプロトタイプを爆速で作成してください。**

### YOLOモード = 品質<速度

```
✅ DO
- 見た目重視
- 動けばOK
- ハードコードOK
- コピペOK
- AI全力活用

❌ DON'T
- テスト書かない
- 型安全性無視
- パフォーマンス無視
- エラーハンドリング最小限
- リファクタリング不要
```

---

## 技術スタック

```bash
- Next.js 14 (App Router)
- TypeScript (エラー無視OK)
- Shadcn/ui
- TailwindCSS
- Recharts (グラフ用)
- react-data-grid (Excel風グリッド用)
- gantt-task-react (ガントチャート用)
```

---

## プロジェクト構造

```
web/
├── app/
│   ├── page.tsx                # トップ: 10デモへのリンク一覧
│   ├── demo1/                  # Pattern 1: ダッシュボード重視型
│   ├── demo2/                  # Pattern 2: Excel風操作型
│   ├── demo3/                  # Pattern 3: ビジュアル重視型
│   ├── demo4/                  # Pattern 4: データテーブル型
│   ├── demo5/                  # Pattern 5: ガントチャート中心型
│   ├── demo6/                  # Pattern 6: モバイルファースト型
│   ├── demo7/                  # Pattern 7: ミニマリスト型
│   ├── demo8/                  # Pattern 8: リッチUI型
│   ├── demo9/                  # Pattern 9: レガシー風型
│   └── demo10/                 # Pattern 10: オールインワン型
├── components/
│   └── shared/                 # 共通コンポーネント
└── lib/
    └── mock-data.ts            # ダミーデータ（全デモ共通）
```

---

## 開発タスク（優先順位順）

### Task 0: プロジェクトセットアップ（30分）

```bash
# 1. Next.jsプロジェクト作成
cd /workspace
npx create-next-app@latest web
# TypeScript: Yes
# ESLint: Yes
# Tailwind CSS: Yes
# App Router: Yes
# Import alias: Yes (@/*)

cd web

# 2. Shadcn/ui セットアップ
npx shadcn-ui@latest init
# Style: Default
# Base color: Slate
# CSS variables: Yes

# 3. 必要なコンポーネントをインストール
npx shadcn-ui@latest add button card input table badge dialog select avatar dropdown-menu

# 4. 追加ライブラリインストール
npm install recharts date-fns lucide-react
npm install @tanstack/react-table
npm install react-hot-toast
npm install react-data-grid
npm install gantt-task-react
```

### Task 1: 共通データ作成（10分）

**ファイル: `lib/mock-data.ts`**

```typescript
export const mockCustomers = [
  { id: 1, name: "田中建設", phone: "03-1234-5678", email: "tanaka@example.com", address: "東京都渋谷区" },
  { id: 2, name: "佐藤工務店", phone: "03-2345-6789", email: "sato@example.com", address: "東京都新宿区" },
  { id: 3, name: "鈴木リフォーム", phone: "03-3456-7890", email: "suzuki@example.com", address: "東京都港区" },
  { id: 4, name: "高橋ハウス", phone: "03-4567-8901", email: "takahashi@example.com", address: "東京都品川区" },
  { id: 5, name: "伊藤建築", phone: "03-5678-9012", email: "ito@example.com", address: "東京都目黒区" },
];

export const mockEstimates = [
  {
    id: 1,
    customerId: 1,
    customerName: "田中建設",
    title: "〇〇マンション新築工事",
    totalAmount: 50000000,
    tax: 5000000,
    grandTotal: 55000000,
    status: "draft",
    createdAt: "2025-10-01",
    items: [
      { id: 1, name: "基礎工事", quantity: 1, unit: "式", unitPrice: 5000000, amount: 5000000 },
      { id: 2, name: "鉄筋工事", quantity: 1, unit: "式", unitPrice: 8000000, amount: 8000000 },
      { id: 3, name: "型枠工事", quantity: 1, unit: "式", unitPrice: 6000000, amount: 6000000 },
      { id: 4, name: "コンクリート打設", quantity: 1, unit: "式", unitPrice: 7000000, amount: 7000000 },
      { id: 5, name: "内装工事", quantity: 1, unit: "式", unitPrice: 15000000, amount: 15000000 },
    ]
  },
  // 同様に5-10件作成
];

export const mockConstructions = [
  {
    id: 1,
    name: "〇〇マンション新築工事",
    customerId: 1,
    customerName: "田中建設",
    status: "in_progress",
    progress: 65,
    startDate: "2025-08-01",
    endDate: "2025-12-31",
    budget: 50000000,
    actualCost: 32000000,
    address: "東京都渋谷区恵比寿1-1-1"
  },
  // 同様に5-10件作成
];

export const mockTasks = [
  { id: 1, constructionId: 1, name: "基礎工事", start: new Date("2025-08-01"), end: new Date("2025-08-31"), progress: 100 },
  { id: 2, constructionId: 1, name: "鉄筋工事", start: new Date("2025-09-01"), end: new Date("2025-09-30"), progress: 100 },
  { id: 3, constructionId: 1, name: "型枠工事", start: new Date("2025-10-01"), end: new Date("2025-10-31"), progress: 50 },
  { id: 4, constructionId: 1, name: "コンクリート打設", start: new Date("2025-11-01"), end: new Date("2025-11-15"), progress: 0 },
  { id: 5, constructionId: 1, name: "内装工事", start: new Date("2025-11-16"), end: new Date("2025-12-31"), progress: 0 },
];

export const mockKPIs = {
  totalProjects: 10,
  monthlySales: 25000000,
  uncollectedAmount: 8500000,
  monthlyEstimates: 15
};
```

### Task 2: トップページ（10デモへのリンク一覧）（20分）

**ファイル: `app/page.tsx`**

10個のデモパターンへのリンクカードを表示。各カードには：
- パターン名
- 説明
- ターゲットユーザー
- アイコン・色

### Task 3-12: 各デモパターンの実装（各20-40分）

#### 各デモで実装する最小限の画面

1. **ダッシュボード**
   - KPIカード（4つ）
   - 売上グラフ（折れ線）
   - 工事進捗リスト

2. **顧客一覧**
   - テーブルまたはカード表示
   - 簡易検索

3. **見積作成/一覧**
   - 見積フォームまたはグリッド
   - 金額計算表示

4. **工事管理**
   - 工事一覧またはガントチャート
   - 進捗表示

---

## 10パターンの特徴

### Demo 1: ダッシュボード重視型（経営者向け）
- **特徴**: 大きなKPIカード、グラフ中心、売上・利益率を前面に
- **配色**: 青系（信頼感）
- **レイアウト**: ワイド、2カラム

### Demo 2: Excel風操作型（事務員向け）
- **特徴**: スプレッドシート風UI、キーボード操作
- **ライブラリ**: react-data-grid
- **配色**: 緑系（Excel風）

### Demo 3: ビジュアル重視型（若手向け）
- **特徴**: カード大量、画像多用、カラフル
- **配色**: 明るいグラデーション
- **レイアウト**: グリッド、アニメーション

### Demo 4: データテーブル型（経理向け）
- **特徴**: 密度の高いテーブル、フィルタ・ソート多用
- **配色**: グレー系（シンプル）
- **レイアウト**: テーブル中心

### Demo 5: ガントチャート中心型（現場監督向け）
- **特徴**: トップにガントチャート、工程管理特化
- **ライブラリ**: gantt-task-react
- **配色**: オレンジ系（工事現場）

### Demo 6: モバイルファースト型（営業・現場向け）
- **特徴**: スマホサイズ、大きなボタン、縦スクロール
- **配色**: シンプル
- **レイアウト**: max-width: 480px

### Demo 7: ミニマリスト型（シンプル派）
- **特徴**: 白基調、余白多め、必要最小限
- **配色**: モノクロ+アクセントカラー1色
- **レイアウト**: 余白たっぷり

### Demo 8: リッチUI型（最新トレンド）
- **特徴**: グラスモーフィズム、グラデーション、アニメーション
- **配色**: 紫・ピンクのグラデーション
- **レイアウト**: カード重ね、backdrop-filter

### Demo 9: レガシー風型（保守的企業向け）
- **特徴**: 青×白、従来型テーブル、メニューバー
- **配色**: 青系（旧システム風）
- **レイアウト**: 左メニューバー、固定ヘッダー

### Demo 10: オールインワン型（全部入り）
- **特徴**: タブ切替で複数ビュー、全機能網羅
- **配色**: 1-9の良いとこ取り
- **レイアウト**: タブ+切替

---

## 開発の進め方

### Step 1: Demo 1を完成させる（60分）
まずPattern 1を完全に作り込む。これがベースになる。

### Step 2: Demo 1をコピーして他パターン作成（各10-20分）
- Demo 1のコードをコピー
- CSSとレイアウトだけ変更
- 内容（データ・ロジック）は同じ

### Step 3: 特殊パターン（Demo 2, 5, 6, 8）を作成（各30-40分）
- Demo 2: react-data-grid導入
- Demo 5: gantt-task-react導入
- Demo 6: モバイルサイズ対応
- Demo 8: アニメーション追加

---

## ローカルでの動作確認

```bash
# 開発サーバー起動
cd /workspace/web
npm run dev

# ブラウザで以下にアクセス
# http://localhost:3000
# http://localhost:3000/demo1
# http://localhost:3000/demo2
# ...
```

---

## 完成チェックリスト

- [ ] 10個のデモパターンが全て動作する
- [ ] トップページから各デモに遷移できる
- [ ] 各デモで顧客一覧・見積・工事管理が表示される
- [ ] ローカルで問題なく動作する
- [ ] デモ手順をメモ

---

## 重要な注意事項

### 時間配分（合計4.5時間）

1. セットアップ: 30分
2. 共通データ作成: 10分
3. トップページ: 20分
4. Demo 1: 60分
5. Demo 2-4: 各20分 = 60分
6. Demo 5-7: 各30分 = 90分
7. Demo 8-10: 各25分 = 75分
8. 最終調整: 15分

**合計: 270分 = 4.5時間**

### エラーが出たら

```bash
# TypeScriptエラーは無視
# next.config.js に追加:
module.exports = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
}
```

### 困ったら

1. Claude Codeに「次のコンポーネントを作って」と指示
2. エラーメッセージをそのまま貼り付け
3. ChatGPT/Claude で「このエラーの解決方法は?」と聞く

---

## 成功の鍵

1. **Demo 1に時間をかける**
   - これが全ての基礎になる
   - 見た目を綺麗に

2. **コピペを恐れない**
   - Demo 1のコードを他にコピー
   - CSSだけ変える

3. **完璧を求めない**
   - 動けばOK
   - 明日のデモで問題なければOK

4. **時間厳守**
   - 各タスクの時間を守る
   - 詰まったら次へ

---

## 開発開始コマンド

```bash
# DevContainerにログイン後、以下を実行
cd /workspace
npx create-next-app@latest web
cd web
npm install recharts date-fns lucide-react @tanstack/react-table react-hot-toast react-data-grid gantt-task-react
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card input table badge dialog select avatar dropdown-menu

# 開発サーバー起動
npm run dev

# ブラウザで http://localhost:3000 を開く
```

---

## 頑張ってください！

**明日のデモ成功を祈ります！🚀**

質問があれば遠慮なく Claude Code に聞いてください。
