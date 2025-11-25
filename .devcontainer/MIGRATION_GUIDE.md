# Docker Compose 移行ガイド

## 概要

フロントエンド（Next.js）とバックエンド（Laravel）を分離した新しいDocker Compose構成への移行手順です。

---

## 🎯 新構成の特徴

### Before（現在）
```
Next.js (ホスト上で npm run dev)
   ↓
MySQL (Docker)
```

### After（新構成）
```
Nginx (統一エントリーポイント :8080)
   ├→ Next.js (Docker :3000)
   └→ Laravel API (Docker :9000)
        ↓
      MySQL (Docker :3306)
      Redis (Docker :6379)
```

---

## 📦 新しいサービス構成

| サービス | 役割 | ポート | 説明 |
|---------|------|--------|------|
| **nginx** | リバースプロキシ | 8080 | フロント/バックエンドへのルーティング |
| **frontend** | Next.js | 3001 (直接), 3000 (内部) | Reactフロントエンド |
| **backend** | Laravel API | 9000 | RESTful API |
| **mysql** | データベース | 53306 | MySQL 8.0 |
| **redis** | キャッシュ/Queue | 6379 | セッション、キャッシュ |
| **mailhog** | メールテスト | 58025 | メール送信テスト |
| **phpmyadmin** | DB管理 | 58080 | データベース管理画面 |

---

## 🚀 移行手順

### Step 1: Laravel プロジェクト作成

```bash
# /src/api ディレクトリを作成
cd /src
composer create-project laravel/laravel api

# または既存プロジェクトがあれば
mkdir -p /src/api
```

### Step 2: 既存コンテナ停止

```bash
cd /src/.devcontainer
docker compose down -v  # -v で volume も削除（オプション）
```

### Step 3: 新しい設定ファイルを適用

```bash
# 新しい設定を本番用に切り替え
mv docker-compose.yml docker-compose.old.yml
mv docker-compose.new.yml docker-compose.yml

mv devcontainer.json devcontainer.old.json
mv devcontainer.new.json devcontainer.json
```

### Step 4: 必要なディレクトリ作成

```bash
cd /src/.devcontainer

# Nginx用ログディレクトリ
mkdir -p nginx-proxy/logs
mkdir -p nginx-proxy/conf.d

# MySQL初期化スクリプト用
mkdir -p mysql/init
```

### Step 5: Laravel環境設定

```bash
# /src/api/.env を作成
cd /src/api
cp .env.example .env

# .envを編集
# DB_HOST=mysql
# DB_PORT=3306
# DB_DATABASE=tanizawa-pf1
# DB_USERNAME=dbuser
# DB_PASSWORD=dbpassword
#
# REDIS_HOST=redis
# REDIS_PORT=6379
#
# MAIL_HOST=mailhog
# MAIL_PORT=1025
```

### Step 6: Prisma → Laravel移行（オプション）

PrismaスキーマをLaravel migrationsに変換する必要があります。

```bash
# 既存のPrismaスキーマを参考にLaravelマイグレーション作成
cd /src/api

# モデル作成例
php artisan make:model Customer -m
php artisan make:model Property -m
php artisan make:model Construction -m
# ... 他35モデル
```

### Step 7: Docker Compose起動

```bash
cd /src/.devcontainer
docker compose up -d --build
```

### Step 8: 動作確認

```bash
# コンテナ起動確認
docker compose ps

# ログ確認
docker compose logs -f

# アクセステスト
curl http://localhost:8080/health  # Nginx
curl http://localhost:3001         # Next.js
curl http://localhost:9000         # Laravel
```

---

## 🌐 アクセスURL一覧

| URL | サービス | 説明 |
|-----|---------|------|
| http://localhost:8080 | Nginx → Next.js | フロントエンド（推奨） |
| http://localhost:8080/api/v1/* | Nginx → Laravel | API（推奨） |
| http://localhost:3001 | Next.js直接 | デバッグ用 |
| http://localhost:9000 | Laravel直接 | デバッグ用 |
| http://localhost:58025 | MailHog | メール確認 |
| http://localhost:58080 | phpMyAdmin | DB管理 |

---

## 🔧 開発ワークフロー

### 1. DevContainer起動

VS Codeで "Reopen in Container" を選択

### 2. フロントエンド開発

```bash
# Next.jsコンテナ内で（自動起動）
# または手動で
docker compose exec frontend sh
npm run dev
```

### 3. バックエンド開発

```bash
# Laravelコンテナ内で
docker compose exec backend bash

# マイグレーション実行
php artisan migrate

# シーディング
php artisan db:seed

# Tinker（REPL）
php artisan tinker
```

### 4. データベース操作

```bash
# MySQL接続（コンテナ内から）
mysql -h mysql -u dbuser -pdbpassword --ssl=0 tanizawa-pf1

# または phpMyAdmin
# http://localhost:58080
```

### 5. ログ確認

```bash
# 全サービスのログ
docker compose logs -f

# 特定サービスのログ
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f nginx
```

---

## 📝 Next.js 設定変更

### `/src/web/.env`

```bash
# Before
DATABASE_URL="mysql://dbuser:dbpassword@localhost:53306/tanizawa-pf1"

# After（コンテナ内）
DATABASE_URL="mysql://dbuser:dbpassword@mysql:3306/tanizawa-pf1"

# API URL（フロントエンドから叩く）
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
```

### API呼び出し変更

```typescript
// Before: Next.js API Routes
const res = await fetch('/api/customers')

// After: Laravel API
const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/customers`)
```

---

## 🐛 トラブルシューティング

### 問題: コンテナが起動しない

```bash
# ログ確認
docker compose logs

# 強制再ビルド
docker compose down
docker compose build --no-cache
docker compose up -d
```

### 問題: Next.jsでホットリロードが効かない

```bash
# docker-compose.ymlで以下を確認
# volumes:
#   - ../web:/app
#   - /app/node_modules  # これが重要
```

### 問題: Laravel artisanコマンドが動かない

```bash
# コンテナ内で権限確認
docker compose exec backend bash
chown -R www-data:www-data /var/www/html
chmod -R 775 storage bootstrap/cache
```

### 問題: MySQLに接続できない

```bash
# ヘルスチェック確認
docker compose ps

# MySQL起動待ち
docker compose exec mysql mysqladmin ping -h localhost -u root -prootpassword
```

---

## 🔄 ロールバック手順

新構成で問題が発生した場合：

```bash
cd /src/.devcontainer

# 停止
docker compose down

# 旧設定に戻す
mv docker-compose.yml docker-compose.new.yml
mv docker-compose.old.yml docker-compose.yml

mv devcontainer.json devcontainer.new.json
mv devcontainer.old.json devcontainer.json

# 旧構成で起動
docker compose up -d
```

---

## ✅ 移行チェックリスト

- [ ] Laravelプロジェクト作成 (`/src/api`)
- [ ] 既存コンテナ停止
- [ ] 設定ファイル切り替え
- [ ] ディレクトリ作成
- [ ] Laravel `.env` 設定
- [ ] Docker Compose起動
- [ ] 全コンテナ起動確認
- [ ] Nginx経由でフロントエンドアクセス確認
- [ ] Nginx経由でAPIアクセス確認
- [ ] データベース接続確認
- [ ] Redis接続確認
- [ ] MailHog動作確認

---

## 📚 参考資料

- [Docker Compose公式ドキュメント](https://docs.docker.com/compose/)
- [Laravel公式ドキュメント](https://laravel.com/docs)
- [Next.js Docker設定](https://nextjs.org/docs/deployment#docker-image)
- [Nginx Reverse Proxy設定](https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/)
