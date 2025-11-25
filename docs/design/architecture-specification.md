# アーキテクチャ仕様書

## ドキュメント情報

| 項目 | 内容 |
|------|------|
| システム名 | 建設業統合基幹システム |
| 作成日 | 2025-11-06 |
| 最終更新日 | 2025-11-24 |
| バージョン | 2.0.0 |

---

## 目次

1. [システム概要](#1-システム概要)
2. [システム構成](#2-システム構成)
3. [技術スタック](#3-技術スタック)
4. [環境構成](#4-環境構成)
5. [ディレクトリ構成](#5-ディレクトリ構成)
6. [データフロー](#6-データフロー)
7. [認証・認可](#7-認証認可)
8. [セキュリティ](#8-セキュリティ)
9. [パフォーマンス](#9-パフォーマンス)
10. [拡張性](#10-拡張性)

---

## 1. システム概要

### 1.1 システム名
**建設業統合基幹システム**

### 1.2 目的
ANDPAD（現場管理特化）とAnyONE（基幹業務特化）を統合した、建設業向けの統合基幹業務システムを構築する。

### 1.3 主要機能
- 顧客管理（法人・個人顧客の一元管理）
- 物件管理（建物・施工対象の管理）
- 工事管理（プロジェクト進捗・予算管理）
- スケジュール管理（ガントチャート、工程管理）
- 写真管理（現場写真、写真台帳PDF出力）
- 文書管理（契約書、図面等のファイル管理）
- レポート管理（日報・週報・月報）
- 営業管理（案件管理）
- ユーザー・権限管理

### 1.4 対象ユーザー
- 経営者・役員（ダッシュボード、KPI確認）
- 営業担当者（顧客・物件・案件管理）
- 工事担当者（工事進捗・予算管理）
- 現場監督（スケジュール・写真・日報管理）
- 経理担当者（予算・実績管理）
- システム管理者（ユーザー・権限管理）

---

## 2. システム構成

### 2.1 現在のアーキテクチャ（開発フェーズ）

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  Webブラウザ  │     │ iOS/Android  │     │ タブレット    │
└──────────────┘     └──────────────┘     └──────────────┘
       │ HTTPS              │ HTTPS              │ HTTPS
       └───────────┬────────┴────────┬───────────┘
                   ▼                 ▼
         ┌──────────────────────────────────┐
         │      Next.js Frontend            │
         │  - Server Components             │
         │  - Client Components             │
         │  - SSR/SSG/ISR                   │
         │  - Tailwind CSS                  │
         └──────────────────────────────────┘
                   │ REST API
                   ▼
         ┌──────────────────────────────────┐
         │    Laravel Backend API           │
         │  - RESTful API (JSON)            │
         │  - Laravel Sanctum (JWT認証)      │
         │  - Eloquent ORM                  │
         │  - Policy認可制御                 │
         │  - File Storage                  │
         └──────────────────────────────────┘
                   │ MySQL Protocol
                   ▼
         ┌──────────────────────────────────┐
         │         MySQL 8.0                │
         │  - データベース: tanizawa-pf1      │
         │  - 35テーブル                     │
         │  - Laravel Migrations            │
         └──────────────────────────────────┘
```

### 2.2 移行後のアーキテクチャ（本番フェーズ）

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│  Webブラウザ  │     │ iOS/Android  │     │ タブレット    │
└──────────────┘     └──────────────┘     └──────────────┘
       │ HTTPS              │ HTTPS              │ HTTPS
       └───────────┬────────┴────────┬───────────┘
                   ▼                 ▼
         ┌──────────────────────────────────┐
         │      Next.js Frontend            │
         │  - Server Components             │
         │  - Client Components             │
         │  - SSR/SSG/ISR                   │
         └──────────────────────────────────┘
                   │ REST API
                   ▼
         ┌──────────────────────────────────┐
         │    Laravel Backend API           │
         │  - RESTful API (JSON)            │
         │  - Laravel Sanctum (JWT認証)      │
         │  - Eloquent ORM                  │
         │  - Queue/Job処理                  │
         └──────────────────────────────────┘
                   │
        ┌──────────┼──────────┐
        ▼          ▼          ▼
   ┌────────┐ ┌────────┐ ┌────────┐
   │ MySQL  │ │ Redis  │ │ S3/    │
   │ 8.0    │ │(Cache) │ │MinIO   │
   └────────┘ └────────┘ └────────┘
```

### 2.3 モバイル対応（React Native）

```
┌──────────────────────────────────────┐
│     React Native Mobile App          │
│  ┌─────────────┐  ┌─────────────┐   │
│  │    iOS      │  │   Android   │   │
│  │   (Expo)    │  │   (Expo)    │   │
│  └─────────────┘  └─────────────┘   │
└──────────────────────────────────────┘
              │ REST API
              ▼
    ┌─────────────────────┐
    │  Laravel Backend    │
    │  - 同じAPIを使用      │
    └─────────────────────┘
```

---

## 3. 技術スタック

### 3.1 フロントエンド（現在）

| 技術 | バージョン | 用途 |
|------|-----------|------|
| **Next.js** | 15.5.5 | フルスタックフレームワーク |
| **React** | 19.0.0 | UIライブラリ |
| **TypeScript** | 5.9.3 | 型安全な開発 |
| **Tailwind CSS** | 3.4.18 | スタイリング |
| **TipTap** | 3.10.1 | リッチテキストエディタ |
| **Recharts** | 2.15.0 | グラフ描画 |
| **gantt-task-react** | 0.3.9 | ガントチャート |
| **TanStack React Table** | (予定) | テーブルコンポーネント |
| **date-fns** | 4.1.0 | 日付処理 |

### 3.2 バックエンド（現在）

| 技術 | バージョン | 用途 |
|------|-----------|------|
| **Laravel** | 12.x | PHPフレームワーク |
| **PHP** | 8.4 | プログラミング言語 |
| **Laravel Sanctum** | 4.x | API認証（JWT） |
| **Eloquent ORM** | - | データベースORM |
| **Laravel Policy** | - | 認可制御 |
| **Laravel Storage** | - | ファイルストレージ |

### 3.3 バックエンド（本番環境予定）

| 技術 | バージョン | 用途 |
|------|-----------|------|
| **Laravel Queue** | - | 非同期ジョブ処理 |
| **Laravel Horizon** | (予定) | Queueモニタリング |
| **Laravel Nova** | (予定) | 管理画面 |
| **Redis** | - | キャッシュ、Queue |

### 3.4 データベース

| 技術 | バージョン | 用途 |
|------|-----------|------|
| **MySQL** | 8.0 | メインデータベース |
| **Redis** | (予定) | キャッシュ、セッション、Queue |

### 3.5 インフラ

| 技術 | 用途 |
|------|------|
| **Docker** | コンテナ化 |
| **Docker Compose** | 開発環境構築 |
| **DevContainer** | VS Code開発環境 |
| **Nginx** | Webサーバー（本番） |
| **PM2** | Node.jsプロセス管理 |
| **AWS EC2** | 本番サーバー |
| **AWS S3** | ファイルストレージ（予定） |

### 3.6 開発ツール

| 技術 | 用途 |
|------|------|
| **Git** | バージョン管理 |
| **GitHub** | リモートリポジトリ |
| **ESLint** | コード品質チェック |
| **Prettier** | コードフォーマット |
| **Swagger/OpenAPI** | API仕様書 |

---

## 4. 環境構成

### 4.1 開発環境

```yaml
環境名: Development
目的: ローカル開発、デバッグ

構成:
  - DevContainer (Docker Compose)
    - PHP Service (Laravel開発用、現在未使用)
    - MySQL 8.0 (ポート: 53306)
    - Nginx (ポート: 8089)
    - MailHog (ポート: 58025)

  - Next.js開発サーバー
    - ポート: 3001
    - ホットリロード有効
    - TypeScript strict: false

  - データベース
    - ホスト: mysql (コンテナ内) / localhost:53306 (ホスト)
    - データベース名: tanizawa-pf1
    - ユーザー: dbuser / dbpassword
    - SSL: 無効
```

### 4.2 ステージング環境（予定）

```yaml
環境名: Staging
目的: 本番前の動作確認、テスト

構成:
  - AWS EC2 (t3.medium以上)
  - Node.js 20.x + PM2
  - Laravel 11
  - MySQL 8.0 (RDS推奨)
  - Redis (ElastiCache推奨)
  - Nginx (リバースプロキシ)

データ:
  - 本番データのスナップショット（匿名化）
  - テストデータ
```

### 4.3 本番環境（予定）

```yaml
環境名: Production
目的: 本番運用

構成:
  - AWS EC2 (t3.large以上、Auto Scaling)
  - Load Balancer (ALB)
  - Node.js 20.x + PM2
  - Laravel 11
  - MySQL 8.0 (RDS Multi-AZ)
  - Redis (ElastiCache)
  - S3 (ファイルストレージ)
  - CloudFront (CDN)
  - Route53 (DNS)

セキュリティ:
  - HTTPS必須 (ACM証明書)
  - VPC内プライベートサブネット
  - セキュリティグループ制限
  - WAF設定
```

### 4.4 環境変数

#### Next.js (.env)
```bash
# Database
DATABASE_URL="mysql://dbuser:dbpassword@localhost:53306/tanizawa-pf1"

# Prisma
SHADOW_DATABASE_URL=
PRISMA_CLI_QUERY_ENGINE_TYPE=binary

# Next.js
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

#### Laravel (.env - 将来)
```bash
# App
APP_ENV=production
APP_DEBUG=false
APP_URL=https://example.com

# Database
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=tanizawa-pf1
DB_USERNAME=dbuser
DB_PASSWORD=dbpassword

# Cache
CACHE_DRIVER=redis
QUEUE_CONNECTION=redis

# Mail
MAIL_MAILER=smtp
MAIL_HOST=
MAIL_PORT=

# S3
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_DEFAULT_REGION=ap-northeast-1
AWS_BUCKET=
```

---

## 5. ディレクトリ構成

### 5.1 現在のプロジェクト構造

```
/src/
├── web/                          # Next.jsアプリケーション
│   ├── app/                      # App Router
│   │   ├── page.tsx              # ランディングページ
│   │   ├── layout.tsx            # ルートレイアウト
│   │   ├── globals.css           # グローバルスタイル
│   │   ├── demo1/ ~ demo10/      # 10個のUIプロトタイプ
│   │   └── api/                  # API Routes
│   │       ├── auth/             # 認証API
│   │       ├── customers/        # 顧客API
│   │       ├── properties/       # 物件API
│   │       ├── constructions/    # 工事API
│   │       ├── schedules/        # スケジュールAPI
│   │       ├── photos/           # 写真API
│   │       ├── documents/        # 文書API
│   │       ├── users/            # ユーザーAPI
│   │       └── [その他40+エンドポイント]
│   │
│   ├── components/               # 再利用可能コンポーネント
│   │   ├── GanttChart.tsx        # ガントチャート
│   │   └── RichTextEditor.tsx    # リッチテキストエディタ
│   │
│   ├── lib/                      # ユーティリティ
│   │   ├── api/                  # API関連
│   │   │   ├── client.ts         # APIクライアント
│   │   │   ├── auth.ts           # 認証ヘルパー
│   │   │   ├── types.ts          # 型定義
│   │   │   └── services/         # APIサービス
│   │   ├── mock-data.ts          # モックデータ
│   │   └── utils/                # ユーティリティ関数
│   │
│   ├── public/                   # 静的ファイル
│   │   └── uploads/              # アップロードファイル
│   │       ├── photos/
│   │       └── documents/
│   │
│   ├── package.json              # 依存関係
│   ├── next.config.js            # Next.js設定
│   ├── tailwind.config.js        # Tailwind設定
│   ├── tsconfig.json             # TypeScript設定
│   └── .env                      # 環境変数
│
├── docs/                         # ドキュメント
│   ├── api-specification.yaml    # API仕様書（OpenAPI 3.0）
│   ├── screen-list.md            # 画面一覧
│   ├── screen-functions.md       # 画面別機能一覧
│   ├── database-tables.md        # テーブル定義書
│   └── architecture-specification.md # アーキテクチャ仕様書
│
├── archive/                      # アーカイブ
│   ├── 6-month-plan.md           # 6ヶ月計画
│   ├── architecture.md           # 旧アーキテクチャ
│   └── [その他旧ドキュメント]
│
├── manual/                       # セットアップマニュアル
│   ├── README.md
│   ├── setup-guide.md
│   └── quick-start.md
│
├── analyze-andpad/               # ANDPAD分析資料
├── analyze-anyone/               # AnyONE分析資料
│
├── .devcontainer/                # DevContainer設定
│   ├── devcontainer.json
│   ├── docker-compose.yml
│   ├── nginx/
│   ├── php/
│   └── mysql/
│
├── README.md                     # プロジェクト概要
├── QUICKSTART.md                 # クイックスタート
└── DEPLOYMENT.md                 # デプロイガイド
```

### 5.2 Laravel移行後の構造（予定）

```
/src/
├── web/                          # Next.jsフロントエンド
├── api/                          # Laravel API（新規）
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   └── Api/
│   │   │   │       ├── CustomerController.php
│   │   │   │       ├── ConstructionController.php
│   │   │   │       └── [その他コントローラー]
│   │   │   └── Middleware/
│   │   ├── Models/
│   │   │   ├── Customer.php
│   │   │   ├── Construction.php
│   │   │   └── [その他モデル]
│   │   └── Services/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   │   └── api.php
│   └── [その他Laravel標準ディレクトリ]
└── docs/                         # ドキュメント（共通）
```

---

## 6. データフロー

### 6.1 現在のデータフロー（Laravel）

```
ブラウザ
  │
  │ (1) HTTPリクエスト
  ▼
Next.js Frontend (Server/Client Component)
  │
  │ (2) fetch('https://api.example.com/api/v1/customers')
  ▼
Laravel API (CustomerController)
  │
  │ (3) Customer::with('salesRep')->get()
  ▼
Eloquent ORM
  │
  │ (4) SQL Query
  ▼
MySQL Database
  │
  │ (5) Result Set
  ▼
Eloquent ORM
  │
  │ (6) JSON Response
  ▼
Laravel API
  │
  │ (7) return response()->json()
  ▼
Next.js Frontend
  │
  │ (8) レンダリング
  ▼
ブラウザ
```

---

## 7. 認証・認可

### 7.1 現在の認証方式（Laravel Sanctum）

```
ログイン
  │
  │ (1) POST /api/v1/auth/login
  │     { email, password }
  ▼
Laravel AuthController
  │
  │ (2) Auth::attempt(['email' => $email, 'password' => $password])
  ▼
認証成功
  │
  │ (3) $token = $user->createToken('api-token')->plainTextToken
  │ (4) return response()->json(['token' => $token, 'user' => $user])
  ▼
ブラウザ
  │
  │ (5) トークンを保存（localStorage or Cookie）
  ▼
以降のリクエスト
  │
  │ (6) Authorization: Bearer {token}
  ▼
Laravel Middleware (Sanctum)
  │
  │ (7) トークン検証
  ▼
API処理
```

### 7.3 権限管理（RBAC）

#### ロール定義
- **管理者**: 全機能アクセス可能
- **経営者**: ダッシュボード、レポート閲覧
- **営業**: 顧客・物件・案件管理
- **工事管理**: 工事・スケジュール・写真・文書管理
- **現場監督**: 工事詳細・写真・日報管理
- **経理**: 予算・実績管理
- **一般**: 閲覧のみ

#### 権限テーブル
```
users ← user_roles → roles ← role_permissions → permissions
```

---

## 8. セキュリティ

### 8.1 認証・認可
- JWT Token認証（Laravel Sanctum）
- RBAC（Role-Based Access Control）
- パスワードハッシュ化（bcrypt）
- CSRF対策（Laravel標準）

### 8.2 データ保護
- HTTPS通信必須（本番）
- データベース暗号化（RDS暗号化）
- 個人情報マスキング（ログ出力時）
- SQL Injection対策（ORM使用）

### 8.3 ファイルアップロード
- ファイルタイプ検証
- ファイルサイズ制限
- ウイルススキャン（予定）
- S3プライベートバケット

### 8.4 アクセス制御
- IPアドレス制限（管理画面）
- ログイン試行回数制限
- セッションタイムアウト

---

## 9. パフォーマンス

### 9.1 フロントエンド最適化
- Server Side Rendering (SSR)
- Static Site Generation (SSG)
- Incremental Static Regeneration (ISR)
- 画像最適化（Next.js Image）
- コード分割（Dynamic Import）

### 9.2 バックエンド最適化
- Redisキャッシュ
- データベースインデックス（35テーブル全て最適化済み）
- N+1クエリ対策（Eager Loading）
- Queueによる非同期処理

### 9.3 データベース最適化
- インデックス設定（Prismaスキーマ定義済み）
- クエリ最適化
- コネクションプール
- スロークエリログ監視

---

## 10. 拡張性

### 10.1 水平スケーリング
- Load Balancer (ALB)
- Auto Scaling Group
- Read Replica（MySQL）

### 10.2 将来の拡張
- マイクロサービス化（サービス分離）
  - Core Service (Laravel)
  - File Storage Service (Node.js)
  - Notification Service
  - Reporting Service
- Kubernetes導入（コンテナオーケストレーション）
- Message Queue (Kafka)（予定）
- API Gateway（予定）

### 10.3 モバイル拡張
- React Native対応（同じREST APIを使用）
- Progressive Web App (PWA)
- オフライン対応（Service Worker）

---

## 更新履歴

| 日付 | バージョン | 更新者 | 変更内容 |
|------|-----------|--------|---------|
| 2025-11-06 | 1.0.0 | システム | 初版作成 |
| 2025-11-24 | 2.0.0 | システム | Laravel移行を反映（Prisma→Eloquent ORM、Laravel Sanctum認証実装、Policy認可実装） |
