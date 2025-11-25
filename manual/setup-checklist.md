# セットアップチェックリスト

別環境でシステムをセットアップする際のチェックリストです。各項目を順番に確認しながら進めてください。

## 事前準備

- [ ] Node.js 18.x以上がインストールされている（`node --version` で確認）
- [ ] npm がインストールされている（`npm --version` で確認）
- [ ] MySQL 5.7以上がインストールされている（`mysql --version` で確認）
- [ ] MySQL が起動している（`sudo systemctl status mysql` で確認）
- [ ] Git がインストールされている（`git --version` で確認）
- [ ] 新しいデータベースを作成済み、またはデータベース名を決定済み

## Linux環境の場合のみ

- [ ] Puppeteer用のシステムパッケージをインストール済み
  - Ubuntu/Debian: `sudo apt-get install -y fonts-noto-cjk libgbm1 libnss3 libatk-bridge2.0-0`
  - CentOS/RHEL: `sudo yum install -y ipa-gothic-fonts nss atk at-spi2-atk`

## セットアップ手順

### ステップ1: ソースコード

- [ ] リポジトリをクローンまたは `git pull` を実行
- [ ] `web` ディレクトリに移動

```bash
cd tanizawa-pf2
git pull origin main
cd web
```

### ステップ2: 依存関係

- [ ] `npm install --legacy-peer-deps` を実行
- [ ] エラーなく完了
- [ ] `node_modules` フォルダが作成された

```bash
npm install --legacy-peer-deps
```

**注意:** `--legacy-peer-deps` オプションを忘れずに付けてください

### ステップ3: 環境変数

- [ ] `web` ディレクトリに `.env` ファイルを作成
- [ ] `DATABASE_URL` を設定（実際の接続情報に置き換え）
- [ ] `SHADOW_DATABASE_URL=` を設定（空でOK）
- [ ] `PRISMA_CLI_QUERY_ENGINE_TYPE=binary` を設定

```env
DATABASE_URL="mysql://ユーザー名:パスワード@localhost:3306/データベース名"
SHADOW_DATABASE_URL=
PRISMA_CLI_QUERY_ENGINE_TYPE=binary
```

**確認項目:**
- [ ] ユーザー名が正しい
- [ ] パスワードが正しい
- [ ] ホスト名が正しい（localhost、127.0.0.1など）
- [ ] ポート番号が正しい（デフォルト: 3306）
- [ ] データベース名が正しい

### ステップ4: データベース

- [ ] MySQLにログイン
- [ ] データベースを作成（未作成の場合）
- [ ] 文字コードを `utf8mb4` に設定

```sql
CREATE DATABASE データベース名 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### ステップ5: Prismaセットアップ

- [ ] `npx prisma generate` を実行
- [ ] "✔ Generated Prisma Client" のメッセージを確認
- [ ] `lib/generated/prisma` フォルダが作成された

```bash
npx prisma generate
```

- [ ] `npx prisma db push` を実行
- [ ] エラーなく完了
- [ ] "Your database is now in sync" のメッセージを確認

```bash
npx prisma db push
```

- [ ] `npx prisma db seed` を実行
- [ ] "The seed command has been executed" のメッセージを確認
- [ ] エラーなく完了

```bash
npx prisma db seed
```

### ステップ6: 開発サーバー起動

- [ ] `npm run dev` を実行
- [ ] "✓ Ready" のメッセージを確認
- [ ] ポート3001で起動したことを確認

```bash
npm run dev
```

### ステップ7: 動作確認

- [ ] ブラウザで `http://localhost:3001/demo4` にアクセス
- [ ] ダッシュボードが表示される
- [ ] サイドバーのメニューが表示される
- [ ] KPIカードにデータが表示される
- [ ] 工事一覧にデータが表示される

**確認するページ:**
- [ ] ダッシュボード: `/demo4`
- [ ] 工事一覧: `/demo4/constructions`
- [ ] 顧客一覧: `/demo4/customers`
- [ ] 物件一覧: `/demo4/properties`
- [ ] 報告一覧: `/demo4/reports`

**確認する機能:**
- [ ] 工事詳細ページが開ける
- [ ] 報告の新規作成ができる
- [ ] PDF生成が動作する（見積書・請求書など）
- [ ] データ一覧のPDF出力が動作する

## トラブルシューティング

問題が発生した場合は、該当する項目をチェックしてください。

### npm install でエラー

- [ ] `--legacy-peer-deps` オプションを付けたか確認（最重要）
- [ ] Node.jsのバージョンが18.x以上か確認
- [ ] `node_modules` と `package-lock.json` を削除して再実行
- [ ] ネットワーク接続を確認

```bash
# 依存関係の競合エラーの場合
npm install --legacy-peer-deps
```

### Prisma関連のエラー

- [ ] `DATABASE_URL` の形式が正しいか確認
- [ ] MySQLが起動しているか確認（`sudo systemctl status mysql`）
- [ ] データベースが存在するか確認（MySQLにログインして `SHOW DATABASES;`）
- [ ] ユーザーに権限があるか確認（`SHOW GRANTS FOR 'ユーザー名'@'localhost';`）
- [ ] Prisma Clientを再生成（`npx prisma generate`）

### 開発サーバー起動エラー

- [ ] ポート3001が使用中でないか確認（`lsof -i :3001`）
- [ ] 使用中の場合はプロセスを終了（`kill -9 <PID>`）
- [ ] または別のポートで起動（`npm run dev -- -p 3002`）

### PDF生成エラー（Linux環境）

- [ ] Puppeteer用のシステムパッケージがインストールされているか確認
- [ ] 日本語フォントがインストールされているか確認（`fc-list | grep -i noto`）

### ページにデータが表示されない

- [ ] `npx prisma db seed` を実行したか確認
- [ ] エラーなく完了したか確認
- [ ] ブラウザのコンソールでエラーがないか確認
- [ ] サーバーのログでエラーがないか確認

## 完了確認

すべてのチェック項目にチェックが入り、以下の条件を満たしていれば完了です。

- [ ] 開発サーバーが起動している
- [ ] ダッシュボードにアクセスできる
- [ ] データが正しく表示される
- [ ] エラーが発生していない
- [ ] 基本的な機能（閲覧、作成、編集）が動作する
- [ ] PDF生成が動作する

---

**セットアップ完了！**

さらに詳しい情報やトラブルシューティングは、以下のドキュメントを参照してください：

- 詳細手順: `manual/setup-guide.md`
- クイックスタート: `manual/quick-start.md`

セットアップ実施日: ____________

実施者: ____________

確認者: ____________
