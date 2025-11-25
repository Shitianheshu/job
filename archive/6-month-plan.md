# 6ヶ月開発計画

## プロジェクト概要

**プロジェクト名**: 建設業統合基幹システム
**開発期間**: 6ヶ月（Phase 1: 0-3ヶ月、Phase 2: 3-6ヶ月）
**目標**: ANDPAD（施工管理特化）とAnyONE（基幹業務特化）を統合した新サービス

## 基本方針

- **完璧主義を捨てる**: 60%の品質で素早くリリース
- **段階的サービス分離**: 最初はモノリス+独立サービス2-3個
- **MVP機能に絞る**: コア機能のみ実装
- **並行開発体制**: バックエンド・フロントエンド・モバイルの3チーム並行

---

## Phase 1: 基盤構築 + MVP（0-3ヶ月）

### 目標
最低限動くシステムを作る。1つの案件が営業→工事→完成まで流れることを実証。

### アーキテクチャ構成

```
┌─────────────────────────────────────────┐
│   API Gateway (Traefik)                 │
└─────────────────────────────────────────┘
              │
    ┌─────────┼─────────┐
    │         │         │
┌───▼────┐ ┌──▼──────┐ ┌▼────────┐
│ Core   │ │ File    │ │ Auth    │
│Service │ │Storage  │ │Service  │
│(Laravel│ │(Node.js)│ │(Laravel)│
│Monolith│ │         │ │         │
└────────┘ └─────────┘ └─────────┘
```

### Week 1-4: インフラ構築 + 認証基盤

#### Week 1-2: 開発環境セットアップ
- [ ] Dockerコンテナ構成作成
- [ ] モノレポ構造構築
- [ ] CI/CDパイプライン（GitHub Actions）
- [ ] 開発用DBセットアップ

**成果物:**
- `docker-compose.yml`
- `.github/workflows/`

#### Week 3-4: 認証サービス構築
- [ ] Laravel Passport セットアップ
- [ ] ユーザー登録・ログインAPI
- [ ] JWT トークン発行
- [ ] 権限管理（Role: 営業/現場/経理/経営者）

**API エンドポイント:**
```
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/logout
GET  /api/v1/auth/me
```

### Week 5-8: Coreサービス（モノリス）開発

#### データモデル（簡略版）
```
customers (顧客)
estimates (見積)
estimate_items (見積明細)
constructions (工事)
schedules (工程)
costs (原価)
billings (請求)
```

#### 実装機能（MVP）

**Week 5-6: 顧客・見積管理**
- [ ] 顧客CRUD
- [ ] 見積作成（シンプルなフォーム）
- [ ] 見積PDF出力（基本テンプレート1種のみ）

**Week 7-8: 工事・原価管理**
- [ ] 工事CRUD
- [ ] 工程表（シンプルなリスト形式）
- [ ] 原価入力・集計
- [ ] 予実対比（基本的な計算のみ）

#### スコープアウト（Phase 2送り）
- ❌ Excel風の見積入力UI → シンプルなフォーム
- ❌ ガントチャート → リスト表示のみ
- ❌ 複雑な承認フロー → 簡易承認機能
- ❌ 帳票テンプレート100種 → 基本1種のみ

### Week 9-10: ファイルストレージサービス

**実装内容:**
- [ ] 写真アップロード
- [ ] 自動リサイズ（元画像、サムネイル）
- [ ] S3/R2へのアップロード
- [ ] 署名付きURL発行

**API:**
```
POST   /api/v1/files/upload
GET    /api/v1/files/:id
DELETE /api/v1/files/:id
```

### Week 11-12: Webフロントエンド（Next.js）

#### 実装画面（MVP）
- [ ] ログイン画面
- [ ] ダッシュボード（数値サマリーのみ）
- [ ] 顧客一覧・登録・詳細
- [ ] 見積作成・一覧
- [ ] 工事一覧・詳細
- [ ] 原価入力・予実表示

**技術スタック:**
- Next.js 14 (App Router)
- Shadcn/ui + TailwindCSS
- React Hook Form
- TanStack Query
- next-auth v5

**優先実装:**
- 📱 レスポンシブ対応は後回し（デスクトップファースト）
- 🎨 デザインはShadcn/uiのデフォルトスタイル活用
- ⚡ パフォーマンスチューニングは後回し

### Week 13: Phase 1 統合テスト

- [ ] E2Eテストシナリオ実行
  - 顧客登録 → 見積作成 → 受注 → 工事開始 → 完成
- [ ] API Gateway経由での疎通確認
- [ ] 認証フロー全体テスト
- [ ] ファイルアップロード・ダウンロード確認

---

## Phase 2: 機能拡張 + サービス分離（3-6ヶ月）

### 目標
実用レベルに機能拡充。重要機能のマイクロサービス化開始。

### アーキテクチャ構成

```
┌─────────────────────────────────────────┐
│        API Gateway (Traefik)            │
└─────────────────────────────────────────┘
              │
    ┌─────────┼─────────┬─────────┬────────┐
    │         │         │         │        │
┌───▼────┐ ┌──▼──────┐┌▼───────┐┌▼──────┐┌▼────────┐
│ Core   │ │ File    ││ Auth   ││Notify ││ Field   │
│Service │ │ Storage ││Service ││Service││ Service │
│(Laravel│ │(Node.js)││(Laravel││(Node) ││(Laravel)│
│Monolith│ │         ││        ││       ││         │
└────────┘ └─────────┘└────────┘└───────┘└─────────┘
```

### Week 14-16: UI/UX強化

#### Week 14-15: Excel風見積入力
- [ ] セル編集可能なグリッドUI
- [ ] コピー&ペースト対応
- [ ] 階層構造（親子行）
- [ ] 自動計算（小計・合計）

**ライブラリ候補:**
- react-spreadsheet
- handsontable

#### Week 16: ガントチャート実装
- [ ] 工程表のガント表示
- [ ] ドラッグ&ドロップで期間変更
- [ ] 依存関係表示

**ライブラリ候補:**
- @bryntum/gantt (商用)
- dhtmlx-gantt (GPL)

### Week 17-19: モバイルアプリ（React Native）

#### 現場アプリ（最優先）
- [ ] ログイン
- [ ] 本日の工程確認
- [ ] 写真撮影・アップロード
- [ ] 簡易日報入力

**技術:**
- React Native + Expo
- Expo Router
- expo-camera
- オフライン機能は基本のみ（完全オフラインは次フェーズ）

### Week 20-21: Notification Service 分離

**実装内容:**
- [ ] メール送信（見積送付、請求書発行）
- [ ] リマインダー（点検時期通知）
- [ ] アラート（工程遅延通知）
- [ ] プッシュ通知（モバイルアプリ連携）

**技術:**
- Node.js + BullMQ + Redis

**イベント駆動アーキテクチャ:**
```typescript
// Core Serviceからイベント発行
event('estimate.created', { estimateId, customerId });

// Notification Serviceが購読して処理
NotificationService.on('estimate.created', async (data) => {
  await sendEmail({
    to: customer.email,
    subject: '御見積書のご送付',
    template: 'estimate-created'
  });
});
```

### Week 22-23: Field Service 分離

**実装内容:**
- [ ] 写真管理（工事紐付け、検索）
- [ ] 図面管理
- [ ] チャット機能（リアルタイム）
- [ ] 日報管理

**技術:**
- Laravel + WebSocket (Soketi)

**分離理由:**
- 写真データの容量が大きい（専用最適化）
- リアルタイム通信が必要（WebSocket）
- 現場アプリから高頻度アクセス

### Week 24: Phase 2 統合・本番リリース準備

- [ ] 全サービス統合テスト
- [ ] 負荷テスト（想定100同時接続）
- [ ] セキュリティ監査
- [ ] 本番環境構築
- [ ] データ移行ツール作成

---

## 技術スタック

### Backend Services

| サービス | 技術 | 理由 |
|---------|------|------|
| Core Service | Laravel 11 | PHP得意な開発者確保しやすい、業務系に強い |
| Auth Service | Laravel Passport | Core Serviceと統一、JWT発行 |
| File Storage | Node.js + Express | 非同期I/O、画像処理ライブラリ豊富 |
| Notification | Node.js + BullMQ | 非同期ジョブ処理に最適 |
| Field Service | Laravel 11 | 統一言語で開発効率化 |

### Frontend

| クライアント | 技術 | 理由 |
|------------|------|------|
| Web | Next.js 14 (App Router) + TypeScript | SSR、SEO、React Native とコード共有 |
| UI Library | Shadcn/ui + TailwindCSS | 高速開発、カスタマイズ容易 |
| Mobile | React Native + Expo | Web と型・ロジック共有、開発速度重視 |

### Infrastructure

```yaml
Container: Docker + Docker Compose (開発) / Kubernetes (本番)
API Gateway: Traefik (軽量、Dockerネイティブ)
Database:
  - MySQL 8.0 (Core Service)
  - PostgreSQL 15 (Field Service - JSONB活用)
Cache/Queue: Redis 7.0
Object Storage: AWS S3 or Cloudflare R2
CI/CD: GitHub Actions
Monitoring:
  - Sentry (エラー追跡)
  - Prometheus + Grafana (Phase 2で導入)
```

---

## 開発体制

### 推奨チーム構成（最小構成: 5.5-6名）

```
技術リーダー/アーキテクト × 1名
  - 全体設計、技術選定、コードレビュー

バックエンドエンジニア × 2名
  - Laravel開発（Core, Auth, Field Service）
  - Node.js開発（File Storage, Notification）

フロントエンドエンジニア × 2名
  - Next.js開発（Web UI）
  - React Native開発（モバイル）
  ※ 1名は両方できる人材が理想

インフラエンジニア × 0.5名（兼務可）
  - Docker/Kubernetes構築
  - CI/CD整備、本番運用

デザイナー × 0.5名（外注可）
  - UI/UXデザイン
  - Shadcn/uiカスタマイズ
```

### アジャイル開発体制

```
スプリント: 2週間
デイリースタンドアップ: 毎朝15分
レトロスペクティブ: スプリント終了時
デモ: 2週間ごとにステークホルダーへ
```

---

## リスクと対策

| リスク | 発生確率 | 影響度 | 対策 |
|-------|---------|--------|------|
| スケジュール遅延 | 高 | 高 | スコープ削減、MVP機能に徹底的に絞る |
| 技術的負債の蓄積 | 高 | 中 | Phase 2でリファクタリング期間確保 |
| マイクロサービス間の調整コスト | 中 | 中 | 最初はモノリス、段階的分離 |
| 人材不足 | 中 | 高 | 外部パートナー活用、スキルセット重視採用 |
| インフラコスト超過 | 低 | 中 | 開発環境はDocker Compose、本番はスモールスタート |

---

## 成功の鍵

### ✅ DO（やるべきこと）

1. **MVPに徹底的に絞る** - 完璧を求めない
2. **早期フィードバック** - 2週間ごとにデモ
3. **自動化** - CI/CD、テスト自動化に投資
4. **ドキュメント** - API仕様、アーキテクチャ図を常に更新
5. **コミュニケーション** - デイリースタンドアップ、Slack常時接続

### ❌ DON'T（避けるべきこと）

1. **過剰な抽象化** - YAGNI原則（You Aren't Gonna Need It）
2. **完璧主義** - 動くものを優先、リファクタは後で
3. **技術的野心** - 新技術の実験は避ける（実績ある技術で）
4. **ドキュメント不足** - 口頭だけで済ませない
5. **テスト軽視** - 最低限のE2Eテストは必須

---

## Week 0 アクションアイテム（開発開始前）

### 1. リポジトリ作成

```bash
mkdir tanizawa-pf-proto1
cd tanizawa-pf-proto1
git init
gh repo create
```

### 2. プロジェクト構造構築

```bash
mkdir -p services/{core-service,auth-service,file-storage-service}
mkdir -p clients/{web,mobile}
mkdir -p infrastructure/{docker,kubernetes}
mkdir -p shared/{types,api-client}
mkdir -p docs
```

### 3. Docker環境構築

- [ ] `docker-compose.yml` 作成（全サービス起動）
- [ ] 各サービスの `Dockerfile` 作成

### 4. CI/CD パイプライン

- [ ] `.github/workflows/` 配下にワークフロー作成
- [ ] 自動テスト・ビルド・デプロイ設定

### 5. ドキュメント整備

- [ ] `docs/architecture.md` - アーキテクチャ設計
- [ ] `docs/api-specification.md` - API仕様（OpenAPI）
- [ ] `docs/development-guide.md` - 開発ガイド
- [ ] `docs/6-month-plan.md` - 本計画書

---

## マイルストーン

| マイルストーン | 時期 | 成果物 |
|-------------|------|--------|
| M1: 開発環境構築完了 | Week 2 | Docker環境、CI/CD |
| M2: 認証基盤完成 | Week 4 | Auth Service稼働 |
| M3: Core Service MVP | Week 8 | 顧客・見積・工事の基本機能 |
| M4: Phase 1 完了 | Week 13 | 最低限動くシステム |
| M5: UI/UX強化完了 | Week 16 | Excel風UI、ガントチャート |
| M6: モバイルアプリ完成 | Week 19 | 現場アプリリリース |
| M7: Phase 2 完了 | Week 24 | 本番リリース準備完了 |

---

## 更新履歴

- 2025-10-09: 初版作成
