# システムアーキテクチャ設計書

**プロジェクト名**: 建設業統合基幹システム
**バージョン**: 2.1（フロント/バック分離版）
**更新日**: 2025年11月16日
**ステータス**: DevContainer環境修正完了・本番デプロイ可能

---

## 1. システム概要

### 1.1 アーキテクチャパターン
**マイクロフロントエンド + API バックエンド**
- フロントエンド: Next.js 15.5.5 (React 19.2.0)
- バックエンド: Laravel 12.0 (PHP 8.2)
- 完全分離型アーキテクチャ

### 1.2 技術スタック

| レイヤー | 技術 | バージョン | 用途 |
|---------|------|-----------|------|
| **Frontend** | Next.js | 15.5.5 | SSR/SSG対応Reactフレームワーク |
| | React | 19.2.0 | UIライブラリ |
| | TypeScript | 5.9.3 | 型安全性 |
| | TailwindCSS | 3.4.18 | CSSフレームワーク |
| | Prisma Client | 6.17.1 | ORM（フロント用） |
| **Backend** | Laravel | 12.0 | PHPフレームワーク |
| | PHP | 8.2 | サーバーサイド言語 |
| | Laravel Sanctum | 4.2 | API認証 |
| **Database** | MySQL | 8.0 | RDBMS |
| **Infrastructure** | Docker | Latest | コンテナ化 |
| | Docker Compose | Latest | マルチコンテナ管理 |
| | Nginx | 1.x | リバースプロキシ |
| **Dev Tools** | Xdebug | 3.x | PHPデバッガ |
| | MailHog | Latest | メールテスト |

---

## 2. システム構成図

### 2.1 開発環境アーキテクチャ

```
┌─────────────────────────────────────────────────────────┐
│                  開発者PC (Windows/Mac/Linux)            │
│  ┌────────────────────────────────────────────────────┐ │
│  │            ブラウザ (Chrome/Firefox等)              │ │
│  └────────┬───────────────────────┬───────────────────┘ │
└───────────┼───────────────────────┼──────────────────────┘
            │                       │
     localhost:3009           localhost:9009
     (Frontend Direct)        (Backend Direct)
            │                       │
            ▼                       ▼
┌───────────────────────────────────────────────────────────┐
│                    Docker Host                             │
│  ┌──────────────────────────────────────────────────────┐ │
│  │          tanizawa-pf1-network (Bridge)                │ │
│  │                                                        │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌──────────────┐ │ │
│  │  │  Frontend   │  │  Backend    │  │  Nginx       │ │ │
│  │  │  Container  │  │  Container  │  │  Proxy       │ │ │
│  │  │             │  │             │  │              │ │ │
│  │  │  Next.js    │  │  Laravel    │  │  Port:8089   │ │ │
│  │  │  Port:3000  │  │  Port:8000  │  │  (統合UI)    │ │ │
│  │  │             │  │             │  │              │ │ │
│  │  │  ホスト:3009│  │  ホスト:9009│  │              │ │ │
│  │  └──────┬──────┘  └──────┬──────┘  └──────┬───────┘ │ │
│  │         │                │                │          │ │
│  │         │                └────────┬───────┘          │ │
│  │         │                         │                  │ │
│  │         │                         ▼                  │ │
│  │         │              ┌─────────────────┐           │ │
│  │         │              │  MySQL          │           │ │
│  │         │              │  Container      │           │ │
│  │         │              │  Port:3306      │           │ │
│  │         │              │  ホスト:53306   │           │ │
│  │         │              └─────────────────┘           │ │
│  │         │                                             │ │
│  │         └──────────────────────┐                     │ │
│  │                                │                     │ │
│  │                      ┌─────────▼────────┐            │ │
│  │                      │  MailHog         │            │ │
│  │                      │  Port:1025(SMTP) │            │ │
│  │                      │  Port:8025(UI)   │            │ │
│  │                      └──────────────────┘            │ │
│  └──────────────────────────────────────────────────────┘ │
└───────────────────────────────────────────────────────────┘
```

### 2.2 本番環境アーキテクチャ

```
┌──────────────────────────────────────────────────────┐
│                 インターネット                        │
└────────────┬──────────────────┬──────────────────────┘
             │                  │
     HTTPS (443)           HTTPS (443)
     example.com       api.example.com
             │                  │
             ▼                  ▼
┌───────────────────────────────────────────────────────┐
│              AWS EC2 (Amazon Linux 2023)              │
│  ┌─────────────────────────────────────────────────┐  │
│  │            Nginx (SSL Termination)               │  │
│  │  - Let's Encrypt SSL証明書                       │  │
│  │  - リバースプロキシ                              │  │
│  └─────┬────────────────────────┬──────────────────┘  │
│        │                        │                      │
│   example.com              api.example.com            │
│        │                        │                      │
│        ▼                        ▼                      │
│  ┌─────────────┐        ┌─────────────┐              │
│  │  Frontend   │        │  Backend    │              │
│  │  Container  │        │  Container  │              │
│  │  Next.js    │        │  Laravel    │              │
│  │  Port:3000  │        │  Port:8000  │              │
│  └─────────────┘        └──────┬──────┘              │
│                                │                       │
│                                ▼                       │
│                       ┌─────────────────┐             │
│                       │  MySQL          │             │
│                       │  Port:3306      │             │
│                       └─────────────────┘             │
└───────────────────────────────────────────────────────┘
```

---

## 3. API設計

### 3.1 RESTful API構成

**ベースURL**:
- 開発環境: `http://localhost:9009/api`
- 本番環境: `https://api.example.com/api`

### 3.2 認証方式

**Laravel Sanctum トークンベース認証**

#### 認証フロー
```
1. ログイン
   POST /api/auth/login
   Body: { email, password }
   Response: { user, token }

2. トークン保存
   localStorage.setItem('auth_token', token)

3. API リクエスト
   Headers: { Authorization: 'Bearer {token}' }

4. ログアウト
   POST /api/auth/logout
   Headers: { Authorization: 'Bearer {token}' }
```

### 3.3 APIエンドポイント一覧

| カテゴリ | エンドポイント | メソッド | 認証 | 説明 |
|---------|--------------|---------|------|------|
| **認証** | /auth/login | POST | 不要 | ログイン |
| | /auth/register | POST | 不要 | ユーザー登録 |
| | /auth/logout | POST | 必要 | ログアウト |
| | /auth/me | GET | 必要 | 現在のユーザー情報 |
| **顧客** | /customers | GET, POST | 必要 | 顧客一覧・登録 |
| | /customers/{id} | GET, PUT, DELETE | 必要 | 顧客詳細・更新・削除 |
| **工事** | /constructions | GET, POST | 必要 | 工事一覧・登録 |
| | /constructions/{id} | GET, PUT, DELETE | 必要 | 工事詳細・更新・削除 |
| **従業員** | /employees | GET, POST | 必要 | 従業員一覧・登録 |
| | /employees/{id} | GET, PUT, DELETE | 必要 | 従業員詳細・更新・削除 |
| **スケジュール** | /schedules | GET, POST | 必要 | スケジュール一覧・登録 |
| | /schedules/{id} | GET, PUT, DELETE | 必要 | スケジュール詳細・更新・削除 |
| **予算** | /budget-categories | GET, POST | 必要 | 予算カテゴリ一覧・登録 |
| | /budget-items | GET, POST | 必要 | 予算項目一覧・登録 |
| **ドキュメント** | /documents | GET, POST | 必要 | ドキュメント一覧・登録 |
| | /photos | GET, POST | 必要 | 写真一覧・登録 |
| **その他** | 他24エンドポイント | - | 必要 | 詳細はAPI仕様書参照 |

**合計**: 37リソース、86エンドポイント

---

## 4. セキュリティ設計

### 4.1 CORS設定

**実装場所**: `api/config/cors.php` + `api/bootstrap/app.php`

```php
// config/cors.php
'allowed_origins' => explode(',', env('CORS_ALLOWED_ORIGINS', 'http://localhost:3009')),
'supports_credentials' => true,
```

**環境別設定**:
- 開発環境: `http://localhost:3009,http://localhost:3000,http://127.0.0.1:3009,http://localhost:8089`
  - `localhost:3009`: フロントエンド直接アクセス
  - `localhost:9009`: バックエンド直接アクセス
  - `localhost:8089`: Nginx統合エントリーポイント
- 本番環境: `https://example.com,https://www.example.com`

**重要**: 本番環境では別ドメイン構成（`example.com` と `api.example.com`）のため、CORS設定が必須です。

### 4.2 認証トークン管理

| 項目 | 設定値 | 説明 |
|------|--------|------|
| トークン有効期限 | 1440分（24時間） | `SANCTUM_TOKEN_EXPIRATION` |
| トークンプレフィックス | なし | GitHub Secret Scanning非対応 |
| 保存場所 | localStorage | `auth_token` キー |
| ヘッダー | Authorization | `Bearer {token}` 形式 |

### 4.3 セッション管理

| 項目 | 開発環境 | 本番環境 |
|------|---------|---------|
| SESSION_DRIVER | database | database |
| SESSION_LIFETIME | 120分 | 120分 |
| SESSION_DOMAIN | null | .example.com |
| SESSION_ENCRYPT | false | false |

### 4.4 セキュリティ対策

✅ **実装済み**:
- CSRF保護（Laravel標準）
- SQL Injection対策（Eloquent ORM）
- XSS対策（React自動エスケープ）
- パスワードハッシュ化（bcrypt）
- HTTPS対応準備（SSL証明書取得手順あり）
- Bearer Token認証

⚠️ **今後の改善**:
- トークンのリフレッシュ機構
- レート制限（API throttling）
- 2要素認証（2FA）

---

## 5. データベース設計

### 5.1 接続設定

```env
DB_CONNECTION=mysql
DB_HOST=mysql  # Dockerコンテナ名
DB_PORT=3306
DB_DATABASE=tanizawa-pf1
DB_USERNAME=dbuser
DB_PASSWORD=dbpassword
```

### 5.2 マイグレーション管理

- 総マイグレーション数: **39ファイル**
- 場所: `database/migrations/`

主要テーブル：
- users - ユーザー
- employees - 従業員
- customers - 顧客
- properties - 物件
- constructions - 工事
- schedules - スケジュール
- milestones - マイルストーン
- budget_categories, budget_items - 予算
- documents, photos - ドキュメント・写真
- 他26テーブル

### 5.3 文字コード・タイムゾーン

| 項目 | 設定値 |
|------|--------|
| 文字セット | utf8mb4 |
| 照合順序 | utf8mb4_unicode_ci |
| タイムゾーン | Asia/Tokyo（推奨）|

---

## 6. デプロイ設計

### 6.1 環境別設定

| 環境変数 | 開発環境 | 本番環境 |
|---------|---------|---------|
| APP_ENV | local | production |
| APP_DEBUG | true | false |
| APP_URL | http://localhost | https://api.example.com |
| FRONTEND_URL | http://localhost:3009 | https://example.com |
| CORS_ALLOWED_ORIGINS | localhost:3009 | example.com,www.example.com |
| SANCTUM_STATEFUL_DOMAINS | localhost:3009 | example.com,api.example.com |
| LOG_LEVEL | debug | warning |

### 6.2 Docker Compose構成

#### 開発環境（`.devcontainer/docker-compose.yml`）

```yaml
services:
  frontend:  # Next.js
    ports: ["3009:3000"]

  backend:   # Laravel
    ports: ["9009:8000"]
    command: php artisan serve --host=0.0.0.0 --port=8000

  nginx:     # リバースプロキシ（統合UI用）
    ports: ["8089:80"]

  mysql:
    ports: ["53306:3306"]

  mailhog:
    ports: ["58025:8025", "51025:1025"]
```

#### 本番環境（別途作成推奨）

```yaml
services:
  frontend:
    environment:
      NODE_ENV: production
      NEXT_PUBLIC_API_URL: https://api.example.com/api

  backend:
    environment:
      APP_ENV: production
      APP_DEBUG: false
```

### 6.3 デプロイ手順

詳細は **DEPLOY_GUIDE.md** 参照（50ページ相当の完全ガイド）

---

## 7. 監視・運用設計

### 7.1 ログ管理

| ログ種別 | 保存場所 | ローテーション |
|---------|---------|--------------|
| Laravel | storage/logs/laravel.log | daily（14日保持） |
| Nginx | /var/log/nginx/ | daily |
| MySQL | /var/log/mysql/ | daily |

### 7.2 バックアップ戦略

| 対象 | 頻度 | 保持期間 | 方法 |
|------|------|---------|------|
| データベース | 毎日 | 30日 | mysqldump |
| ファイル（storage） | 毎日 | 7日 | rsync |
| 設定ファイル | Git管理 | 無期限 | GitHub |

### 7.3 監視項目

✅ **推奨監視項目**:
- APIレスポンスタイム
- データベース接続数
- ディスク使用率
- メモリ使用率
- エラーログ件数

---

## 8. パフォーマンス設計

### 8.1 最適化戦略

| レイヤー | 最適化手法 |
|---------|-----------|
| **Frontend** | SSR/SSG、Code Splitting、Image Optimization |
| **Backend** | クエリ最適化、Eager Loading、キャッシュ |
| **Database** | インデックス、クエリチューニング |
| **Infrastructure** | CDN、ロードバランサ（将来） |

### 8.2 キャッシュ戦略

| 対象 | キャッシュ方式 | TTL |
|------|--------------|-----|
| データベースクエリ | database | 60分 |
| APIレスポンス | 未実装（将来対応） | - |
| 静的アセット | Nginx | 1年 |

---

## 9. スケーラビリティ設計

### 9.1 水平スケーリング対応

現在のアーキテクチャは水平スケーリングに対応可能：

```
                     ┌────────────────┐
                     │  Load Balancer │
                     └────────┬───────┘
                              │
           ┌──────────────────┼──────────────────┐
           │                  │                  │
           ▼                  ▼                  ▼
    ┌────────────┐     ┌────────────┐    ┌────────────┐
    │ Frontend 1 │     │ Frontend 2 │    │ Frontend N │
    └────────────┘     └────────────┘    └────────────┘
           │                  │                  │
           └──────────────────┼──────────────────┘
                              │
                              ▼
                     ┌────────────────┐
                     │   Backend API  │
                     │   (Stateless)  │
                     └────────┬───────┘
                              │
                              ▼
                      ┌───────────────┐
                      │  MySQL Master │
                      │  + Read Replica│
                      └───────────────┘
```

### 9.2 将来の拡張計画

- [ ] Redisキャッシュ導入
- [ ] CDN連携（CloudFront等）
- [ ] データベースレプリケーション
- [ ] コンテナオーケストレーション（Kubernetes）
- [ ] マイクロサービス化（段階的）

---

## 10. 変更履歴

| バージョン | 日付 | 変更内容 | 担当 |
|-----------|------|---------|------|
| 1.0 | 2025-10-09 | 初版作成 | Jun Kobayashi |
| 1.5 | 2025-11-06 | 開発環境再構築 | Jun Kobayashi |
| 2.0 | 2025-11-15 | フロント/バック分離完了、Phase 1修正完了 | Claude |
| 2.1 | 2025-11-16 | DevContainer環境修正、CORS設定明確化、nginx Dockerfile修正 | Claude |

---

**承認**: _________________
**日付**: 2025年11月16日
**次回レビュー**: Phase 2完了後
