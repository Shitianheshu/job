# 🚨 次のセッション開始時に必ず読んでください

## 最初に伝えるプロンプト

```
/src/NEXT_SESSION_START_HERE.md を読んで、指示に従ってください。
```

---

## 現在の状況（重要）

### 前回セッションで実施したこと

1. ✅ **フロントエンド移行100%完了**（30ページすべて）
2. ✅ **docker-compose.ymlを新構成に切り替え**
3. ✅ **devcontainer.jsonを新構成に更新**

### 🚨 重大な問題が発覚

**Phase 2で「docker-compose切り替え完了」と記載されていたが、実際には切り替えられていなかった。**

- コード: 新構成（Laravel API）対応済み
- 環境: 旧構成のまま（frontendコンテナなし）

**そのため、前回セッション末尾でdocker-composeを切り替えました。**

---

## あなた（次のセッション）がやること

### ステップ1: コンテナリビルド完了の確認

リビルド直後なので、まず起動状況を確認：

```bash
docker-compose ps
```

**期待する結果:** 以下の5サービスがすべて起動

- `tanizawa-frontend` (Up)
- `tanizawa-backend` (Up)
- `tanizawa-nginx` (Up)
- `tanizawa-mysql` (Up)
- `tanizawa-mailhog` (Up)

### ステップ2: 各サービスの動作確認

#### 2-1. Laravel API確認

```bash
curl http://localhost:9009/api/health
```

または

```bash
curl http://localhost:8089/api/health
```

**期待する結果:** JSON応答（200 OK）

#### 2-2. フロントエンド確認

ホストマシンのブラウザで：

```
http://localhost:8089
```

**期待する結果:** ログイン画面表示

#### 2-3. ログインテスト

- Email: `test@example.com`
- Password: `password`

**期待する結果:** ダッシュボード表示

### ステップ3: 主要機能の動作確認

以下を順番にテスト：

1. ダッシュボードのデータ表示
2. 顧客一覧ページ（`/demo4/customers`）
3. 顧客作成・編集・削除
4. 工事一覧ページ（`/demo4/constructions`）
5. 工事詳細ページ
6. 工事サブページ（写真、メモ、報告書など）

### ステップ4: 問題があった場合

#### 問題A: コンテナが起動しない

```bash
# ログ確認
docker-compose logs [サービス名]

# 例
docker-compose logs frontend
docker-compose logs backend
```

**frontend起動失敗の場合:**
```bash
docker-compose exec frontend npm install
docker-compose restart frontend
```

**backend起動失敗の場合:**
```bash
docker-compose exec backend php artisan key:generate
docker-compose exec backend php artisan migrate --seed
docker-compose restart backend
```

#### 問題B: 502 Bad Gateway

```bash
# backend, frontendの起動を確認
docker-compose ps

# 起動していない場合は再起動
docker-compose restart backend frontend nginx
```

#### 問題C: データベース接続エラー

```bash
# mysqlが完全起動するまで待つ（30秒程度）
docker-compose logs mysql | grep "ready for connections"

# 表示されたら
docker-compose exec backend php artisan migrate --seed
```

#### 問題D: API 404エラー

Nginxのプロキシ設定を確認：
```bash
docker-compose exec nginx cat /etc/nginx/conf.d/default.conf
```

`/api/*` が `backend:8000` にプロキシされているか確認。

---

## 新構成の詳細

### アクセスURL

| サービス | URL | 説明 |
|---------|-----|------|
| **推奨アクセス** | http://localhost:8089 | Nginxリバースプロキシ |
| API | http://localhost:8089/api | Laravel API（プロキシ経由） |
| Laravel直接 | http://localhost:9009 | バックエンド直接 |
| Next.js直接 | http://localhost:3009 | フロントエンド直接 |
| MySQL | localhost:53306 | DB接続 |
| Mailhog | http://localhost:58025 | メールテスト |

### サービス構成

```
frontend (Next.js)
  - コンテナ: tanizawa-frontend
  - ポート: 3009:3000
  - ボリューム: /src/web:/app
  - コマンド: npm run dev

backend (Laravel)
  - コンテナ: tanizawa-backend
  - ポート: 9009:8000
  - ボリューム: /src/api:/var/www/html
  - コマンド: php artisan serve

nginx (リバースプロキシ)
  - コンテナ: tanizawa-nginx
  - ポート: 8089:80
  - プロキシ:
    - / → frontend:3000
    - /api/* → backend:8000

mysql
  - コンテナ: tanizawa-mysql
  - ポート: 53306:3306

mailhog
  - コンテナ: tanizawa-mailhog
  - ポート: 58025:8025
```

---

## 完了状態

**フロントエンド移行は100%完了しています。**

すべて正常に動作することを確認できれば、このプロジェクトの移行作業は完了です。

---

## 困ったら

1. このファイル（NEXT_SESSION_START_HERE.md）を再度読む
2. `/src/SESSION_2025_11_13.md` で詳細を確認
3. `/src/HANDOFF.md` のセクション16を参照
4. docker-compose.old.yml が旧構成のバックアップ

**幸運を祈ります！**
