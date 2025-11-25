# 工事管理システム セットアップガイド

## 目次
1. [前提条件](#前提条件)
2. [セットアップ手順](#セットアップ手順)
3. [トラブルシューティング](#トラブルシューティング)
4. [補足情報](#補足情報)

---

## 前提条件

別環境でこのシステムを動かすために、以下のソフトウェアがインストールされている必要があります。

### 必須ソフトウェア

1. **Node.js**
   - バージョン: 18.x 以上推奨（20.x または 22.x を推奨）
   - 確認方法: `node --version`

2. **npm**
   - Node.jsに同梱されています
   - 確認方法: `npm --version`

3. **MySQL データベース**
   - バージョン: 5.7 以上または 8.0 以上
   - 新しいデータベースを作成しておく必要があります
   - 確認方法: `mysql --version`

4. **Git**
   - ソースコードの取得に必要
   - 確認方法: `git --version`

### Linux環境の場合の追加要件

PDF生成機能（Puppeteer）を使用するため、以下のシステムパッケージが必要です。

**Ubuntu/Debian系:**
```bash
sudo apt-get update
sudo apt-get install -y \
  ca-certificates \
  fonts-liberation \
  libasound2 \
  libatk-bridge2.0-0 \
  libatk1.0-0 \
  libc6 \
  libcairo2 \
  libcups2 \
  libdbus-1-3 \
  libexpat1 \
  libfontconfig1 \
  libgbm1 \
  libgcc1 \
  libglib2.0-0 \
  libgtk-3-0 \
  libnspr4 \
  libnss3 \
  libpango-1.0-0 \
  libpangocairo-1.0-0 \
  libstdc++6 \
  libx11-6 \
  libx11-xcb1 \
  libxcb1 \
  libxcomposite1 \
  libxcursor1 \
  libxdamage1 \
  libxext6 \
  libxfixes3 \
  libxi6 \
  libxrandr2 \
  libxrender1 \
  libxss1 \
  libxtst6 \
  lsb-release \
  wget \
  xdg-utils \
  fonts-noto-cjk
```

**CentOS/RHEL系:**
```bash
sudo yum install -y \
  alsa-lib \
  atk \
  cups-libs \
  gtk3 \
  ipa-gothic-fonts \
  libXcomposite \
  libXcursor \
  libXdamage \
  libXext \
  libXi \
  libXrandr \
  libXScrnSaver \
  libXtst \
  pango \
  xorg-x11-fonts-100dpi \
  xorg-x11-fonts-75dpi \
  xorg-x11-fonts-cyrillic \
  xorg-x11-fonts-misc \
  xorg-x11-fonts-Type1 \
  xorg-x11-utils
```

---

## セットアップ手順

### ステップ1: ソースコードの取得

既存のリポジトリから最新のコードを取得します。

```bash
# リポジトリのクローン（初回のみ）
git clone <リポジトリURL> tanizawa-pf2
cd tanizawa-pf2

# または、既存のリポジトリを更新
cd tanizawa-pf2
git pull origin main
```

### ステップ2: webディレクトリへ移動

プロジェクトのメインディレクトリに移動します。

```bash
cd web
```

### ステップ3: Node.js依存関係のインストール

必要なnpmパッケージをすべてインストールします。

```bash
npm install --legacy-peer-deps
```

**重要:** `--legacy-peer-deps` オプションが必要です。これは、一部のパッケージ（gantt-task-react）がReact 19に完全対応していないための対処です。

**所要時間:** 環境により異なりますが、通常3〜10分程度かかります。

**確認ポイント:**
- エラーなく完了すること
- `node_modules` フォルダが作成されること

**注意:** 以下のようなエラーが出る場合は `--legacy-peer-deps` を付けてください：
```
npm error ERESOLVE could not resolve
npm error Could not resolve dependency: peer react@"^18.0.0" from gantt-task-react
```

### ステップ4: 環境変数の設定

データベース接続情報などの環境変数を設定します。

#### 4-1. .envファイルの作成

`web` ディレクトリ内に `.env` ファイルを作成します。

```bash
# webディレクトリで実行
touch .env
```

#### 4-2. 環境変数の設定

`.env` ファイルを編集し、以下の内容を記述します。

```env
# データベース接続URL
# 形式: mysql://ユーザー名:パスワード@ホスト:ポート/データベース名
DATABASE_URL="mysql://root:password@localhost:3306/tanizawa_construction"

# Shadow Database（開発環境では空でOK）
SHADOW_DATABASE_URL=

# Prisma設定
PRISMA_CLI_QUERY_ENGINE_TYPE=binary
```

**重要な設定項目:**

- `DATABASE_URL`: 実際のMySQLデータベースの接続情報に置き換えてください
  - `ユーザー名`: MySQLユーザー名（例: root, dbuser）
  - `パスワード`: MySQLパスワード
  - `ホスト`: データベースサーバーのホスト（例: localhost, 127.0.0.1）
  - `ポート`: MySQLポート（デフォルト: 3306）
  - `データベース名`: 事前に作成したデータベース名

**データベースの作成例:**

```sql
-- MySQLにログイン後、以下を実行
CREATE DATABASE tanizawa_construction CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### ステップ5: Prismaのセットアップ

データベーススキーマの適用とクライアントの生成を行います。

#### 5-1. Prisma Clientの生成

```bash
npx prisma generate
```

**実行内容:**
- Prismaスキーマファイルからクライアントコードを生成
- `lib/generated/prisma` ディレクトリにクライアントが出力されます

**確認ポイント:**
- "✔ Generated Prisma Client" のメッセージが表示されること

#### 5-2. データベーススキーマの適用

```bash
npx prisma db push
```

**実行内容:**
- Prismaスキーマに基づいてデータベースにテーブルを作成
- 既存のテーブルがある場合は更新

**代替方法（マイグレーションを使う場合）:**
```bash
# 開発環境でマイグレーションを作成・適用
npx prisma migrate dev --name init
```

**確認ポイント:**
- エラーなく完了すること
- "🚀 Your database is now in sync with your Prisma schema." のようなメッセージが表示されること

#### 5-3. シードデータの投入

初期データをデータベースに投入します。

```bash
npx prisma db seed
```

**実行内容:**
- `prisma/seed.ts` で定義されたサンプルデータを投入
- ユーザー、顧客、物件、工事などのデモデータが作成されます

**確認ポイント:**
- "🌱 The seed command has been executed." のメッセージが表示されること
- エラーなく完了すること

**注意事項:**
- シードを複数回実行すると重複データが作成される場合があります
- 必要に応じて `npx prisma migrate reset` でデータベースをリセットできます

### ステップ6: 開発サーバーの起動

すべてのセットアップが完了したら、開発サーバーを起動します。

```bash
npm run dev
```

**実行内容:**
- Next.jsの開発サーバーがポート3001で起動します

**確認ポイント:**
- "✓ Ready in Xs" のメッセージが表示されること
- "○ Local: http://localhost:3001" が表示されること

### ステップ7: 動作確認

ブラウザで以下のURLにアクセスして動作を確認します。

```
http://localhost:3001/demo4
```

**確認項目:**
- ダッシュボードが正しく表示されること
- 工事一覧、顧客一覧、物件一覧が表示されること
- データが表示されていること（シードデータ）

---

## トラブルシューティング

### 1. npm installでエラーが発生する

**症状1: 依存関係の競合**
```
npm error ERESOLVE could not resolve
npm error Could not resolve dependency: peer react@"^18.0.0" from gantt-task-react
```

**解決方法:**
```bash
# --legacy-peer-depsオプションを付けてインストール
npm install --legacy-peer-deps
```

**症状2: その他のエラー**
```
npm ERR! code ELIFECYCLE
```

**解決方法:**
```bash
# node_modulesとpackage-lock.jsonを削除して再インストール
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### 2. Prisma Clientの生成でエラーが発生する

**症状:**
```
Error: Generator "client" failed
```

**解決方法:**
```bash
# Prismaをクリーンインストール
npm uninstall @prisma/client prisma
npm install @prisma/client@6.17.1 prisma@6.17.1
npx prisma generate
```

### 3. データベース接続エラー

**症状:**
```
Error: P1001: Can't reach database server
```

**解決方法:**
- DATABASE_URLの設定を確認
- MySQLが起動しているか確認: `sudo systemctl status mysql`
- ファイアウォールの設定を確認
- ホスト名、ポート番号が正しいか確認

### 4. データベース認証エラー

**症状:**
```
Error: P1000: Authentication failed
```

**解決方法:**
- ユーザー名とパスワードが正しいか確認
- MySQLでユーザーの権限を確認:
  ```sql
  SHOW GRANTS FOR 'ユーザー名'@'localhost';
  ```

### 5. Puppeteerの起動エラー（Linux環境）

**症状:**
```
Error: Failed to launch the browser process
```

**解決方法:**
- 前提条件のシステムパッケージをインストール（前述）
- または、環境変数を設定してサンドボックスを無効化:
  ```bash
  export PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=false
  npm install
  ```

### 6. ポート3001が既に使用されている

**症状:**
```
Error: listen EADDRINUSE: address already in use :::3001
```

**解決方法:**
```bash
# ポートを使用しているプロセスを確認
lsof -i :3001

# プロセスを終了
kill -9 <PID>

# または、別のポートで起動
npm run dev -- -p 3002
```

### 7. Prisma Clientが古いままでエラーが出る

**症状:**
```
Error: Unknown argument `customerId`
```

**解決方法:**
```bash
# Prisma Clientを再生成
npx prisma generate

# それでも解決しない場合は、開発サーバーを完全に再起動
# Ctrl+C で停止
npm run dev
```

### 8. シードデータの投入でエラーが発生する

**症状:**
```
Error: Unique constraint failed
```

**解決方法:**
```bash
# データベースをリセットして再度セットアップ
npx prisma migrate reset
# または
npx prisma db push --force-reset
npx prisma db seed
```

---

## 補足情報

### 推奨環境

- **OS:** Ubuntu 22.04 LTS / macOS / Windows 10/11（WSL2推奨）
- **Node.js:** 20.x LTS
- **MySQL:** 8.0.x
- **メモリ:** 4GB以上
- **ストレージ:** 2GB以上の空き容量

### ポート使用状況

- **3001:** Next.js開発サーバー（フロントエンド）
- **3306:** MySQL（または設定したポート）

### 本番環境へのデプロイ

本番環境へのデプロイを行う場合は、以下の追加手順が必要です。

1. **環境変数の設定**
   - 本番用のDATABASE_URLを設定
   - NODE_ENV=productionを設定

2. **ビルドの実行**
   ```bash
   npm run build
   ```

3. **本番サーバーの起動**
   ```bash
   npm run start
   ```

4. **Prisma Migrateの実行（推奨）**
   ```bash
   npx prisma migrate deploy
   ```

### 開発時の便利なコマンド

```bash
# Prisma Studio（データベースGUI）を起動
npx prisma studio

# データベースの状態を確認
npx prisma db pull

# マイグレーションの状態を確認
npx prisma migrate status

# 型チェック
npm run build
```

### プロジェクト構造

```
tanizawa-pf2/
├── web/                    # メインアプリケーション
│   ├── app/               # Next.js App Router
│   │   ├── api/          # APIルート
│   │   └── demo4/        # フロントエンドページ
│   ├── lib/              # ユーティリティ
│   │   └── generated/    # Prisma Client出力先
│   ├── prisma/           # Prismaスキーマとマイグレーション
│   │   ├── schema.prisma # データベーススキーマ定義
│   │   └── seed.ts       # シードデータ
│   ├── public/           # 静的ファイル
│   ├── .env              # 環境変数（要作成）
│   ├── package.json      # 依存関係定義
│   └── tsconfig.json     # TypeScript設定
├── docs/                 # ドキュメント
└── manual/              # セットアップガイド（このファイル）
```

### サポートとお問い合わせ

問題が解決しない場合は、以下の情報を収集して開発チームに連絡してください。

- OS・環境情報
- Node.jsバージョン（`node --version`）
- npm バージョン（`npm --version`）
- エラーメッセージの全文
- 実行したコマンドの履歴

---

最終更新日: 2025-10-31
バージョン: 1.0.0
