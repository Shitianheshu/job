# 10パターンデモ開発タスク

## 目的
**1社の顧客に対して10個の異なるUIバリエーションを見せて、どのアプローチが一番響くかを検証する**

## 戦略
- 同じ機能（顧客管理・見積・工事・ガントチャート）を10通りの見せ方で実装
- 各デモは独立したルート（/demo1 ~ /demo10）
- 共通データ・ロジックは使い回し
- UIデザインとUXフローを変える

---

## 10パターン概要

### Pattern 1: ダッシュボード重視型（経営者向け）
**ターゲット**: 経営者・管理職
**特徴**:
- 大きなKPIカード
- グラフ・チャート中心
- 売上・利益率を前面に
- ワイドスクリーン対応

**ルート**: `/demo1`

---

### Pattern 2: Excel風操作型（事務員向け）
**ターゲット**: 経理・事務担当
**特徴**:
- スプレッドシート風UI
- キーボードショートカット
- セル編集に特化
- 計算式表示

**ルート**: `/demo2`

---

### Pattern 3: ビジュアル重視型（若手向け）
**ターゲット**: 20-30代の若手社員
**特徴**:
- カード表示多用
- 大きな画像・アイコン
- カラフルな配色
- アニメーション効果

**ルート**: `/demo3`

---

### Pattern 4: データテーブル型（経理向け）
**ターゲット**: 経理部門
**特徴**:
- 密度の高いテーブル
- 詳細なフィルタ・ソート
- CSV出力ボタン目立たせ
- 数値の精度表示

**ルート**: `/demo4`

---

### Pattern 5: ガントチャート中心型（現場監督向け）
**ターゲット**: 工事現場監督
**特徴**:
- トップにガントチャート
- 工程管理を最優先
- 進捗率を大きく表示
- 遅延アラート目立たせ

**ルート**: `/demo5`

---

### Pattern 6: モバイルファースト型（営業・現場向け）
**ターゲット**: 外回り営業・現場作業員
**特徴**:
- スマホ画面サイズ
- 大きなタップボタン
- 縦スクロール中心
- カメラ連携UI

**ルート**: `/demo6`

---

### Pattern 7: ミニマリスト型（シンプル派）
**ターゲット**: シンプル好き
**特徴**:
- 白基調
- 余白多め
- 必要最小限の情報
- 迷わないナビゲーション

**ルート**: `/demo7`

---

### Pattern 8: リッチUI型（最新トレンド）
**ターゲット**: 先進的な企業
**特徴**:
- グラスモーフィズム
- グラデーション多用
- マイクロアニメーション
- ダークモード対応

**ルート**: `/demo8`

---

### Pattern 9: レガシー風型（保守的企業向け）
**ターゲット**: 従来システムに慣れた企業
**特徴**:
- 青×白の配色
- 従来型のテーブル
- メニューバー形式
- 馴染みのあるアイコン

**ルート**: `/demo9`

---

### Pattern 10: オールインワン型（全部入り）
**ターゲット**: 全機能見たい顧客
**特徴**:
- 上記9パターンの良いとこ取り
- タブ切替で複数ビュー
- カスタマイズ可能感を演出
- 「全ての機能が揃っている」印象

**ルート**: `/demo10`

---

## プロジェクト構造

```
/src/web/
├── app/
│   ├── layout.tsx              # 共通レイアウト
│   ├── page.tsx                # トップページ（10デモへのリンク）
│   │
│   ├── demo1/                  # ダッシュボード重視型
│   │   └── page.tsx
│   │
│   ├── demo2/                  # Excel風操作型
│   │   └── page.tsx
│   ├── demo3/                  # ビジュアル重視型
│   │   └── page.tsx
│   ├── demo4/                  # データテーブル型
│   │   └── page.tsx
│   ├── demo5/                  # ガントチャート中心型
│   │   └── page.tsx
│   ├── demo6/                  # モバイルファースト型
│   │   └── page.tsx
│   ├── demo7/                  # ミニマリスト型
│   │   └── page.tsx
│   ├── demo8/                  # リッチUI型
│   │   └── page.tsx
│   ├── demo9/                  # レガシー風型
│   │   └── page.tsx
│   └── demo10/                 # オールインワン型
│       └── page.tsx
│
└── lib/
    └── mock-data.ts            # 共通ダミーデータ
```

---

## 開発優先順位

### Phase 1: 基盤（30分）
- [ ] プロジェクトセットアップ
- [ ] 共通データ作成（mock-data.ts）
- [ ] トップページ（10デモへのリンク一覧）

### Phase 2: コアデモ3つ（2時間）
- [ ] Pattern 1: ダッシュボード重視型
- [ ] Pattern 2: Excel風操作型
- [ ] Pattern 5: ガントチャート中心型

### Phase 3: 残り7つ（2時間）
- [ ] Pattern 3: ビジュアル重視型
- [ ] Pattern 4: データテーブル型
- [ ] Pattern 6: モバイルファースト型
- [ ] Pattern 7: ミニマリスト型
- [ ] Pattern 8: リッチUI型
- [ ] Pattern 9: レガシー風型
- [ ] Pattern 10: オールインワン型

### Phase 4: 最終調整（30分）
- [ ] 各デモの動作確認
- [ ] デザイン微調整
- [ ] ローカル動作確認

---

## 各デモの実装内容

### 最小限の画面（各デモ共通）

1. **トップページ/ダッシュボード**
   - KPI表示（売上・工事数・進捗率など）
   - グラフ1-2個

2. **顧客一覧**
   - 5-10件の顧客リスト
   - 検索・フィルタ（フロントエンドのみ）

3. **見積作成/一覧**
   - 見積フォームまたはグリッド
   - 金額計算デモ

4. **工事一覧 or ガントチャート**
   - 進行中工事の表示
   - 工程表（簡易版でも可）

### 実装時間目安（1パターンあたり）

- **コアデモ（1, 2, 5）**: 40分/個
- **標準デモ（3, 4, 7, 9）**: 20分/個
- **特殊デモ（6, 8, 10）**: 30分/個

**合計**: 約4.5時間

---

## デモトップページ

**ファイル**: `app/page.tsx`

```typescript
export default function DemoIndexPage() {
  const demos = [
    {
      id: 1,
      title: "ダッシュボード重視型",
      description: "経営者向け・KPI中心",
      target: "経営者・管理職",
      color: "blue"
    },
    {
      id: 2,
      title: "Excel風操作型",
      description: "事務員向け・慣れた操作感",
      target: "経理・事務担当",
      color: "green"
    },
    // ... 残り8個
  ];

  return (
    <div className="grid grid-cols-2 gap-4 p-8">
      {demos.map(demo => (
        <Link href={`/demo${demo.id}`} key={demo.id}>
          <Card className={`p-6 hover:shadow-lg cursor-pointer border-${demo.color}-500`}>
            <h2 className="text-2xl font-bold mb-2">{demo.title}</h2>
            <p className="text-gray-600 mb-2">{demo.description}</p>
            <Badge>{demo.target}</Badge>
          </Card>
        </Link>
      ))}
    </div>
  );
}
```

---

## 共通データ

**ファイル**: `lib/mock-data.ts`

```typescript
export const mockCustomers = [
  { id: 1, name: "田中建設", phone: "03-1234-5678", email: "tanaka@example.com" },
  { id: 2, name: "佐藤工務店", phone: "03-2345-6789", email: "sato@example.com" },
  { id: 3, name: "鈴木リフォーム", phone: "03-3456-7890", email: "suzuki@example.com" },
  { id: 4, name: "高橋ハウス", phone: "03-4567-8901", email: "takahashi@example.com" },
  { id: 5, name: "伊藤建築", phone: "03-5678-9012", email: "ito@example.com" },
];

export const mockEstimates = [
  {
    id: 1,
    customerId: 1,
    customerName: "田中建設",
    title: "〇〇マンション新築工事",
    totalAmount: 50000000,
    status: "draft",
    items: [
      { name: "基礎工事", quantity: 1, unit: "式", unitPrice: 5000000, amount: 5000000 },
      { name: "鉄筋工事", quantity: 1, unit: "式", unitPrice: 8000000, amount: 8000000 },
      { name: "型枠工事", quantity: 1, unit: "式", unitPrice: 6000000, amount: 6000000 },
    ]
  },
  // ... 5-10件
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
    actualCost: 32000000
  },
  // ... 5-10件
];

export const mockTasks = [
  { id: 1, constructionId: 1, name: "基礎工事", start: "2025-08-01", end: "2025-08-31", progress: 100 },
  { id: 2, constructionId: 1, name: "鉄筋工事", start: "2025-09-01", end: "2025-09-30", progress: 100 },
  { id: 3, constructionId: 1, name: "型枠工事", start: "2025-10-01", end: "2025-10-31", progress: 50 },
  { id: 4, constructionId: 1, name: "コンクリート打設", start: "2025-11-01", end: "2025-11-15", progress: 0 },
  { id: 5, constructionId: 1, name: "内装工事", start: "2025-11-16", end: "2025-12-31", progress: 0 },
];
```

---

## YOLOモード実装ポイント

### ✅ 高速化テクニック

1. **コンポーネントコピペOK**
   - Pattern 1を作ったら、それをベースに他パターン作成
   - CSS変更だけで済むところは済ます

2. **ライブラリ活用**
   ```bash
   # ガントチャート
   npm install gantt-task-react

   # Excel風グリッド
   npm install react-data-grid

   # グラフ
   npm install recharts
   ```

3. **デザインテンプレート**
   - Shadcn/ui のサンプルコードをそのまま使う
   - TailwindCSSのサンプルをコピペ

4. **AI活用**
   - 「次のコンポーネントを作って」と指示
   - エラーが出たらそのままClaude Codeに貼り付け

### ❌ 避けるべきこと

1. 完璧なコード不要
2. TypeScriptエラー無視
3. テスト不要
4. パフォーマンス気にしない
5. リファクタリングしない

---

## ローカルで起動

```bash
# 開発サーバー起動
cd /src/web
npm run dev

# 各デモURL
http://localhost:3001
http://localhost:3001/demo1
http://localhost:3001/demo2
...
http://localhost:3001/demo10
```

---

## 明日のデモの流れ

1. **トップページを見せる**
   - 10パターンのカード一覧

2. **各パターンを順番に**
   - Pattern 1から順に操作デモ
   - 各パターン2-3分

3. **顧客の反応を観察**
   - どのパターンで目が輝くか
   - どのUIで質問が増えるか
   - 操作時の反応

4. **フィードバック収集**
   - 好きなパターンTop3
   - 嫌いなパターン
   - 追加してほしい機能

---

## 更新履歴
- 2025-10-09: 初版作成（10パターンデモ版）
