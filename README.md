# 建設業統合基幹システム プロトタイプ

## プロジェクト概要

ANDPAD（施工管理特化）とAnyONE（基幹業務特化）を統合した新サービスのプロトタイプ開発。

**緊急ミッション**: 明日、1社の顧客に対して10種類のUIバリエーションを見せて、どのアプローチが一番響くかを検証する。

---

## 📁 ディレクトリ構成

```
tanizawa-pf2/
├── .devcontainer/           # DevContainer設定
│   ├── devcontainer.json
│   └── docker-compose.yml
│
├── analyze-andpad/          # ANDPAD分析ドキュメント
├── analyze-anyone/          # AnyONE分析ドキュメント
│
├── docs/                    # プロジェクトドキュメント
│   ├── 6-month-plan.md                  # 6ヶ月開発計画
│   ├── architecture.md                   # アーキテクチャ設計書
│   ├── devcontainer-setup.md            # DevContainer セットアップガイド
│   ├── development-tasks-10demos.md     # 10パターンデモ開発タスク
│   └── ai-agent-prompt.md               # AI開発エージェント用プロンプト
│
└── web/                     # Next.jsプロトタイプ（これから作成）
```

---

## 🚀 クイックスタート

### 前提条件

- Docker Desktop がインストール済み
- VS Code + Dev Containers 拡張機能
- Git

### セットアップ手順

#### 1. リポジトリクローン（既に完了している場合はスキップ）

```bash
git clone <repository-url>
cd tanizawa-pf2
```

#### 2. DevContainer起動

```bash
# VS Codeで開く
code .

# コマンドパレット (Ctrl+Shift+P / Cmd+Shift+P)
# "Dev Containers: Reopen in Container" を選択

# 初回は3-5分かかります
```

#### 3. 開発開始

DevContainerが起動したら、以下のドキュメントを順番に読んでください：

1. **`docs/devcontainer-setup.md`**
   - DevContainer環境の確認方法
   - トラブルシューティング

2. **`docs/development-tasks-10demos.md`**
   - 10パターンデモの詳細仕様
   - 各デモの特徴と実装内容

3. **`docs/ai-agent-prompt.md`**
   - このファイルの内容をClaude Code（DevContainer内）にコピペ
   - AI開発エージェントが開発を開始します

---

## 📋 10パターンのデモ概要

| # | パターン名 | ターゲット | 特徴 |
|---|-----------|-----------|------|
| 1 | ダッシュボード重視型 | 経営者 | KPI・グラフ中心 |
| 2 | Excel風操作型 | 事務員 | スプレッドシート風UI |
| 3 | ビジュアル重視型 | 若手 | カード・画像多用、カラフル |
| 4 | データテーブル型 | 経理 | 密度の高いテーブル |
| 5 | ガントチャート中心型 | 現場監督 | 工程管理特化 |
| 6 | モバイルファースト型 | 営業・現場 | スマホサイズ、大きなボタン |
| 7 | ミニマリスト型 | シンプル派 | 白基調、余白多め |
| 8 | リッチUI型 | 先進的企業 | グラデーション、アニメーション |
| 9 | レガシー風型 | 保守的企業 | 従来システム風 |
| 10 | オールインワン型 | 全機能見たい顧客 | 全パターンの良いとこ取り |

---

## 🎯 開発目標

### 今日中（4-6時間）
- [ ] Next.jsプロジェクトセットアップ
- [ ] 10パターンのデモ完成
- [ ] ローカルで動作確認完了

### 明日
- [ ] 顧客デモ実施
- [ ] フィードバック収集
- [ ] 次のステップ決定

---

## 🛠 技術スタック

### フロントエンド（プロトタイプ）
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **UI**: Shadcn/ui + TailwindCSS
- **Charts**: Recharts
- **Tables**: @tanstack/react-table
- **Grid**: react-data-grid
- **Gantt**: gantt-task-react

### 将来の本格開発（6ヶ月計画）
- **Backend**: Laravel 11（マイクロサービス）
- **Database**: MySQL 8.0 / PostgreSQL 15
- **Mobile**: React Native + Expo
- **Infrastructure**: Kubernetes / Docker

詳細は `docs/6-month-plan.md` を参照。

---

## 📖 ドキュメント一覧

### 開発計画
- **[6ヶ月開発計画](docs/6-month-plan.md)**
  - Phase 1（0-3ヶ月）: 基盤構築 + MVP
  - Phase 2（3-6ヶ月）: 機能拡張 + サービス分離

### アーキテクチャ
- **[アーキテクチャ設計書](docs/architecture.md)**
  - システム構成図
  - サービス分割戦略
  - データベース設計
  - API設計

### 開発ガイド
- **[DevContainerセットアップ](docs/devcontainer-setup.md)**
  - 環境構築手順
  - トラブルシューティング

- **[10パターンデモ開発タスク](docs/development-tasks-10demos.md)**
  - 各デモの詳細仕様
  - 実装手順

- **[AI開発エージェント用プロンプト](docs/ai-agent-prompt.md)**
  - Claude Code への指示内容
  - DevContainer内でコピペして使用

---

## 🔄 開発フロー

### YOLOモード（今日のプロトタイプ開発）

```
目標: 見た目が動くプロトタイプ
優先: 速度 > 品質
手段: コピペ、AI活用、ハードコード
```

### 本格開発モード（6ヶ月計画）

```
目標: 本番運用可能なシステム
優先: 品質 = 速度
手段: テスト、設計、リファクタリング
```

---

## 🚢 ローカル起動

### 開発サーバー起動（プロトタイプ）

```bash
cd web
npm run dev
```

デモURL:
- トップ: http://localhost:3000
- Demo 1: http://localhost:3000/demo1
- Demo 2: http://localhost:3000/demo2
- ... （Demo 10まで）

---

## 🎓 学習リソース

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)

### Shadcn/ui
- [Shadcn/ui Documentation](https://ui.shadcn.com/)
- [Components](https://ui.shadcn.com/docs/components)

### TailwindCSS
- [Tailwind Documentation](https://tailwindcss.com/docs)

---

## 🤝 貢献

### コーディング規約（本格開発時）

- ESLint + Prettier
- Conventional Commits
- Pull Request ベース

### 現在（プロトタイプ）

完璧主義は不要。動けばOK。

---

## 📝 更新履歴

### 2025-10-09
- プロジェクト初期セットアップ
- 6ヶ月開発計画作成
- アーキテクチャ設計書作成
- 10パターンデモ開発タスク作成
- AI開発エージェント用プロンプト作成

---

## 📞 サポート

質問・問題があれば：
1. `docs/` フォルダ内のドキュメントを確認
2. Claude Code に質問
3. プロジェクトリーダーに連絡

---

## ⚠️ 重要な注意事項

### 今日のプロトタイプについて

- **バックエンドなし**: 全てフロントエンドのみ
- **ダミーデータ**: 全てハードコード
- **認証なし**: デモ用なので不要
- **テストなし**: 時間優先
- **エラーハンドリング最小限**: 動けばOK

### 本番環境に向けて

上記の制約は全て本格開発（6ヶ月計画）で解消します。

---

## 🎉 成功の鍵

1. **時間厳守**: 各タスクの時間を守る
2. **完璧を求めない**: 60%の品質で十分
3. **AI活用**: Claude Code をフル活用
4. **コピペOK**: 再利用を恐れない
5. **質問する**: 詰まったらすぐ聞く

---

**頑張ってください！明日のデモ成功を祈ります！🚀**
