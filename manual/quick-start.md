# クイックスタートガイド

このガイドは、すでに必要な環境（Node.js、MySQL）が整っている場合の最短セットアップ手順です。

## 前提条件

- Node.js 18.x 以上
- MySQL 5.7 以上
- Git

## セットアップ手順（最短版）

### 1. ソースコードの取得

```bash
cd tanizawa-pf2
git pull origin main
cd web
```

### 2. 依存関係のインストール

```bash
npm install --legacy-peer-deps
```

**重要:** `--legacy-peer-deps` オプションが必要です（React 19とgantt-task-reactの互換性のため）

### 3. 環境変数の設定

`web/.env` ファイルを作成し、以下を記述:

```env
DATABASE_URL="mysql://ユーザー名:パスワード@localhost:3306/データベース名"
SHADOW_DATABASE_URL=
PRISMA_CLI_QUERY_ENGINE_TYPE=binary
```

**重要:** `DATABASE_URL` は実際のMySQLの接続情報に置き換えてください。

### 4. データベースのセットアップ

```bash
# データベースの作成（MySQLで実行）
mysql -u root -p
> CREATE DATABASE データベース名 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
> exit;
```

### 5. Prismaのセットアップ

```bash
# Prisma Clientの生成
npx prisma generate

# データベーススキーマの適用
npx prisma db push

# シードデータの投入
npx prisma db seed
```

### 6. 開発サーバーの起動

```bash
npm run dev
```

### 7. 動作確認

ブラウザで以下にアクセス:

```
http://localhost:3001/demo4
```

## Linux環境の追加手順

PDF生成機能を使用するため、以下のコマンドを実行してください:

**Ubuntu/Debian:**
```bash
sudo apt-get update
sudo apt-get install -y fonts-noto-cjk libgbm1 libnss3 libatk-bridge2.0-0
```

**CentOS/RHEL:**
```bash
sudo yum install -y ipa-gothic-fonts nss atk at-spi2-atk
```

## トラブルシューティング

問題が発生した場合は、`manual/setup-guide.md` の詳細ガイドを参照してください。

### よくあるエラーと対処法

**1. npm installでエラー（依存関係の競合）**
```bash
# 必ず --legacy-peer-deps を付ける
npm install --legacy-peer-deps
```

**2. データベース接続エラー**
```bash
# DATABASE_URLを確認
# MySQLが起動しているか確認
sudo systemctl status mysql
```

**3. Prisma Clientが古い**
```bash
npx prisma generate
# 開発サーバーを再起動
```

**4. ポートが使用中**
```bash
# 別のポートで起動
npm run dev -- -p 3002
```

## コマンド一覧

```bash
# 開発サーバー起動
npm run dev

# ビルド
npm run build

# 本番サーバー起動
npm run start

# Prisma Studio（データベースGUI）
npx prisma studio

# データベースリセット
npx prisma migrate reset
```

---

詳細なトラブルシューティングや環境別の設定については、`manual/setup-guide.md` を参照してください。
