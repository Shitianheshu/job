# デモサーバー デプロイ手順書

## 対象環境
- **ドメイン**:
  - フロントエンド: `dock.kenzo.tech`
  - バックエンドAPI: `api.dock.kenzo.tech`
- **OS**: Amazon Linux 2023 / RHEL系
- **構成**: EC2単体、Dockerなし
- **HTTPS**: Let's Encrypt
- **ベーシック認証**: フロントエンドのみ

---

## 前提条件

### サーバー要件
- **インスタンスタイプ**: t3.medium 以上推奨
- **セキュリティグループ**:
  - インバウンド: 80 (HTTP), 443 (HTTPS), 22 (SSH)
  - アウトバウンド: ALL

### 事前準備
- [x] コードを `/var/www/tanizawa-pf-proto1` に配置済み
- [x] DNSレコード設定済み
  - `dock.kenzo.tech` → EC2のElastic IP
  - `api.dock.kenzo.tech` → EC2のElastic IP

---

## 1. ミドルウェアのインストール

### 1.1 システム更新
```bash
sudo dnf update -y
```

### 1.2 PHP 8.4インストール

```bash
# PHP 8.4インストール（Amazon Linuxデフォルトリポジトリ）
sudo dnf install -y \
  php8.4 \
  php8.4-cli \
  php8.4-fpm \
  php8.4-mysqlnd \
  php8.4-pdo \
  php8.4-intl \
  php8.4-mbstring \
  php8.4-opcache \
  php8.4-zip \
  php8.4-gd \
  php8.4-xml \
  php8.4-bcmath

# バージョン確認
php -v
# PHP 8.4.x が表示されることを確認
```

### 1.3 Composerインストール
```bash
curl -sS https://getcomposer.org/installer | sudo php -- \
  --install-dir=/usr/local/bin \
  --filename=composer

# 確認
composer --version
```

### 1.4 PDFライブラリと日本語フォントのインストール

PDF生成（写真台帳等）で日本語を表示するために必要です。

#### 1.4.1 mPDFのインストール

**使用ライブラリ**: mPDF v8.2.6（日本語完全対応）

```bash
cd /var/www/tanizawa-pf-proto1/api

# mPDFをComposerでインストール
composer require mpdf/mpdf

# 確認
composer show mpdf/mpdf
# mpdf/mpdf v8.2.6 が表示されることを確認
```

**注意**: DomPDFは使用しません。mPDFのみで動作します。

#### 1.4.2 日本語フォントのインストール

```bash
# Debian/Ubuntu系の場合
sudo apt-get update
sudo apt-get install -y fonts-ipaexfont-gothic fonts-noto-cjk

# RHEL/Amazon Linux系の場合
sudo dnf install -y ipa-gothic-fonts google-noto-sans-cjk-jp-fonts
```

#### 1.4.3 フォントとディレクトリの設定

```bash
cd /var/www/tanizawa-pf-proto1/api

# フォントディレクトリ作成
mkdir -p storage/fonts

# Debian/Ubuntu系の場合
cp /usr/share/fonts/opentype/ipaexfont-gothic/ipaexg.ttf storage/fonts/

# RHEL/Amazon Linux系の場合
cp /usr/share/fonts/ipa-gothic/ipag.ttf storage/fonts/ipaexg.ttf

# mPDF用の一時ディレクトリ作成
mkdir -p storage/app/temp

# 権限設定
chown -R nginx:nginx storage/fonts storage/app/temp
chmod -R 775 storage/fonts storage/app/temp
```

#### ライセンス情報
- **mPDF**: LGPL v2.1（商用利用可能）
- **IPA Gothic**: IPA Font License（商用利用可能）
- **Noto Sans CJK**: SIL Open Font License（商用利用可能）

### 1.5 Node.js 20.19.5インストール（開発環境と同じバージョン）
```bash
# nvmインストール
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.0/install.sh | bash

# nvm有効化
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Node.js 20.19.5インストール
nvm install 20.19.5
nvm use 20.19.5
nvm alias default 20.19.5

# 確認
node -v  # v20.19.5 と表示されることを確認
npm -v

# .bashrcに自動読み込み設定追加
echo 'export NVM_DIR="$HOME/.nvm"' >> ~/.bashrc
echo '[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"' >> ~/.bashrc
```

### 1.5 PM2インストール
```bash
# nvmでインストールしたnpmを使用（sudoなし）
npm install -g pm2

# 確認
pm2 -v
```

### 1.6 MySQLインストール
```bash
# MySQL公式リポジトリ追加
sudo dnf install -y https://dev.mysql.com/get/mysql80-community-release-el9-1.noarch.rpm

# MySQL 8.0インストール（GPGチェック無効化）
sudo dnf install -y --nogpgcheck mysql-community-server

# 起動
sudo systemctl start mysqld
sudo systemctl enable mysqld

# 確認
sudo systemctl status mysqld
```

### 1.7 Nginxインストール
```bash
sudo dnf install -y nginx
sudo systemctl enable nginx

# 確認
nginx -v
```

### 1.8 Certbot（Let's Encrypt）インストール
```bash
sudo dnf install -y certbot python3-certbot-nginx

# 確認
certbot --version
```

### 1.9 htpasswd（ベーシック認証用）インストール
```bash
sudo dnf install -y httpd-tools

# 確認
htpasswd -h
```

---

## 2. データベースセットアップ

### 2.1 MySQLセキュア設定（オプション）
```bash
sudo mysql_secure_installation
# rootパスワード設定など、必要に応じて実施
```

### 2.2 データベース作成
```bash
# MySQLにログイン
sudo mysql

# データベース作成
CREATE DATABASE `tanizawa_pf1` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'tanizawa_user'@'localhost' IDENTIFIED BY 'TanizawaApp2025!';
GRANT ALL PRIVILEGES ON `tanizawa_pf1`.* TO 'tanizawa_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

---

## 3. Laravelセットアップ

### 3.1 環境変数ファイル作成
```bash
cd /var/www/tanizawa-pf-proto1/api

# .envファイルがなければコピー
cp .env.example .env

# .envを編集
vim .env
```

### 3.2 .env 設定内容
```env
APP_NAME="Tanizawa PF Demo"
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=https://api.dock.kenzo.tech

APP_LOCALE=ja
APP_FALLBACK_LOCALE=ja
APP_FAKER_LOCALE=ja_JP

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=tanizawa_pf1
DB_USERNAME=tanizawa_user
DB_PASSWORD=TanizawaApp2025!

# CORS設定（重要）
CORS_ALLOWED_ORIGINS=https://dock.kenzo.tech,http://dock.kenzo.tech
SANCTUM_STATEFUL_DOMAINS=dock.kenzo.tech,api.dock.kenzo.tech

# フロントエンドURL
FRONTEND_URL=https://dock.kenzo.tech

# メール設定（デモなのでログのみ）
MAIL_MAILER=log

# セッション・キャッシュ
SESSION_DRIVER=database
CACHE_STORE=database
QUEUE_CONNECTION=database
```

### 3.3 依存関係インストール
```bash
cd /var/www/tanizawa-pf-proto1/api

# Composer依存関係インストール（本番用）
composer install --no-dev --optimize-autoloader
```

### 3.4 アプリケーションキー生成
```bash
php artisan key:generate
```

### 3.5 マイグレーション実行
```bash
php artisan migrate --force

# 初期データがある場合
php artisan db:seed --force
```

### 3.6 ストレージ権限設定
```bash
sudo chmod -R 775 storage bootstrap/cache
sudo chown -R ec2-user:nginx storage bootstrap/cache
```

### 3.7 キャッシュ最適化
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

---

## 4. Next.jsセットアップ

### 4.1 環境変数ファイル作成
```bash
cd /var/www/tanizawa-pf-proto1/web

# .envファイル作成
cat > .env <<'EOF'
# API URL（HTTPS）
NEXT_PUBLIC_API_URL=https://api.dock.kenzo.tech/api
EOF
```

### 4.2 依存関係インストール
```bash
cd /var/www/tanizawa-pf-proto1/web

# gantt-task-reactがReact 19未対応のため--legacy-peer-depsが必要
npm install --legacy-peer-deps
```

### 4.3 本番ビルド
```bash
npm run build
```

---

## 5. PM2でアプリ起動

### 5.1 Laravel起動
```bash
cd /var/www/tanizawa-pf-proto1/api

pm2 start "php artisan serve --host=127.0.0.1 --port=8000" \
  --name laravel-api
```

### 5.2 Next.js起動
```bash
cd /var/www/tanizawa-pf-proto1/web

pm2 start npm \
  --name nextjs-frontend \
  -- start
```

### 5.3 自動起動設定
```bash
# PM2のスタートアップスクリプト生成
pm2 startup

# 上記コマンドの出力に表示されるコマンドを実行（例）
# sudo env PATH=$PATH:/usr/bin /usr/lib/node_modules/pm2/bin/pm2 startup systemd -u ec2-user --hp /home/ec2-user

# 現在のプロセスリストを保存
pm2 save
```

### 5.4 状態確認
```bash
pm2 list
pm2 logs

# 個別確認
pm2 logs laravel-api
pm2 logs nextjs-frontend
```

---

## 6. Nginxベーシック認証の設定

### 6.1 パスワードファイル作成
```bash
# ベーシック認証用パスワードファイル作成
sudo htpasswd -c /etc/nginx/.htpasswd demo

# パスワード入力プロンプトが表示される
# 例: demo2025
```

### 6.2 権限設定
```bash
sudo chmod 644 /etc/nginx/.htpasswd
sudo chown nginx:nginx /etc/nginx/.htpasswd
```

---

## 7. Nginx設定

### 7.1 フロントエンド設定（dock.kenzo.tech）

```bash
sudo tee /etc/nginx/conf.d/frontend.conf > /dev/null <<'EOF'
upstream nextjs_app {
    server 127.0.0.1:3000;
}

# HTTP → HTTPS リダイレクト
server {
    listen 80;
    server_name dock.kenzo.tech;
    return 301 https://$server_name$request_uri;
}

# HTTPS + ベーシック認証
server {
    listen 443 ssl http2;
    server_name dock.kenzo.tech;

    # SSL証明書（Let's Encryptで後で自動設定される）
    ssl_certificate /etc/letsencrypt/live/dock.kenzo.tech/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/dock.kenzo.tech/privkey.pem;

    # SSL設定
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # ベーシック認証
    auth_basic "Demo Site - Authorization Required";
    auth_basic_user_file /etc/nginx/.htpasswd;

    # ログ
    access_log /var/log/nginx/frontend_access.log;
    error_log /var/log/nginx/frontend_error.log;

    # クライアント設定
    client_max_body_size 100M;

    # Next.js へプロキシ
    location / {
        proxy_pass http://nextjs_app;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Next.js HMR（開発時のみ - 本番では不要だが念のため）
    location /_next/webpack-hmr {
        proxy_pass http://nextjs_app/_next/webpack-hmr;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
EOF
```

### 7.2 バックエンド設定（api.dock.kenzo.tech）

```bash
sudo tee /etc/nginx/conf.d/backend.conf > /dev/null <<'EOF'
upstream laravel_app {
    server 127.0.0.1:8000;
}

# HTTP → HTTPS リダイレクト
server {
    listen 80;
    server_name api.dock.kenzo.tech;
    return 301 https://$server_name$request_uri;
}

# HTTPS（ベーシック認証なし）
server {
    listen 443 ssl http2;
    server_name api.dock.kenzo.tech;

    # SSL証明書（Let's Encryptで後で自動設定される）
    ssl_certificate /etc/letsencrypt/live/api.dock.kenzo.tech/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/api.dock.kenzo.tech/privkey.pem;

    # SSL設定
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    # ログ
    access_log /var/log/nginx/backend_access.log;
    error_log /var/log/nginx/backend_error.log;

    # クライアント設定
    client_max_body_size 100M;

    # Laravel API へプロキシ
    location / {
        proxy_pass http://laravel_app;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Laravel 静的ファイル
    location /storage/ {
        proxy_pass http://laravel_app/storage/;
    }
}
EOF
```

### 7.3 設定テスト（SSL証明書取得前）
```bash
# SSL証明書がまだないので、一時的にSSL設定をコメントアウトしてテスト
# または次のステップでLet's Encryptが自動的に設定してくれるので、このステップはスキップ可能
```

---

## 8. SSL証明書取得（Let's Encrypt）

### 8.1 Nginxを一時停止（80番ポートを開放）
```bash
sudo systemctl stop nginx
```

### 8.2 SSL証明書取得
```bash
# 両方のドメインの証明書を一度に取得
sudo certbot certonly --standalone \
  -d api.dock.kenzo.tech \
  --agree-tos \
  --email jun.kobayashi@kenzo.tech \
  --non-interactive
```
※dock.kenzo.techは取得済みのためスルー


**重要**: `your-email@kenzo.tech` を実際のメールアドレスに変更してください。

### 8.3 証明書確認
```bash
sudo ls -la /etc/letsencrypt/live/dock.kenzo.tech/
sudo ls -la /etc/letsencrypt/live/api.dock.kenzo.tech/
```

### 8.4 Nginx起動
```bash
# 設定ファイルテスト
sudo nginx -t

# Nginx起動
sudo systemctl start nginx
sudo systemctl status nginx
```

### 8.5 自動更新設定
```bash
# Certbotの自動更新タイマー確認
sudo systemctl status certbot-renew.timer

# 手動更新テスト
sudo certbot renew --dry-run
```

---

## 9. 動作確認

### 9.1 プロセス確認
```bash
# PM2プロセス確認
pm2 list

# 出力例:
# ┌─────┬──────────────────┬─────────┬─────────┐
# │ id  │ name             │ status  │ restart │
# ├─────┼──────────────────┼─────────┼─────────┤
# │ 0   │ laravel-api      │ online  │ 0       │
# │ 1   │ nextjs-frontend  │ online  │ 0       │
# └─────┴──────────────────┴─────────┴─────────┘
```

### 9.2 ポート確認
```bash
sudo netstat -tlnp | grep -E '3000|8000|80|443'
```

### 9.3 ログ確認
```bash
# PM2ログ
pm2 logs --lines 50

# Nginxログ
sudo tail -f /var/log/nginx/frontend_access.log
sudo tail -f /var/log/nginx/backend_access.log
```

### 9.4 HTTPSアクセステスト
```bash
# フロントエンド（ベーシック認証あり）
curl -I https://dock.kenzo.tech
# → 401 Unauthorized

curl -u demo:tanizawakenzo -I https://dock.kenzo.tech
# → 200 OK

# バックエンドAPI（ベーシック認証なし）
curl -I https://api.dock.kenzo.tech/api
# → 200 OK または適切なレスポンス
```

### 9.5 ブラウザでアクセス

1. **フロントエンド**: https://dock.kenzo.tech
   - ベーシック認証ダイアログが表示される
   - ユーザー名: `demo` / パスワード: `tanizawakenzo`
   - ログイン後、Next.jsアプリが表示される

2. **バックエンドAPI**: https://api.dock.kenzo.tech/api
   - ベーシック認証なし
   - APIレスポンスが返る

---

## 10. トラブルシューティング

### 10.1 PM2プロセスが起動しない

```bash
# ログ確認
pm2 logs laravel-api --lines 100
pm2 logs nextjs-frontend --lines 100

# プロセス再起動
pm2 restart laravel-api
pm2 restart nextjs-frontend

# プロセス削除して再作成
pm2 delete laravel-api
pm2 delete nextjs-frontend

# 再度起動（手順5を参照）
```

### 10.2 Nginx 502 Bad Gateway

```bash
# upstreamサービス（Laravel/Next.js）の起動確認
pm2 list

# ポート確認
sudo netstat -tlnp | grep -E '3000|8000'

# Nginxエラーログ確認
sudo tail -f /var/log/nginx/error.log

# Nginx再起動
sudo systemctl restart nginx
```

### 10.3 CORS エラー

Laravelの`.env`ファイルを確認:
```bash
cd /var/www/tanizawa-pf-proto1/api
grep CORS .env
```

正しい設定:
```env
CORS_ALLOWED_ORIGINS=https://dock.kenzo.tech,http://dock.kenzo.tech
SANCTUM_STATEFUL_DOMAINS=dock.kenzo.tech,api.dock.kenzo.tech
```

変更後:
```bash
php artisan config:clear
php artisan config:cache
pm2 restart laravel-api
```

### 10.4 データベース接続エラー

```bash
# MySQL起動確認
sudo systemctl status mysqld

# MySQLログイン確認
mysql -u tanizawa_user -p tanizawa_pf1

# Laravel設定確認
cd /var/www/tanizawa-pf-proto1/api
php artisan config:clear
php artisan migrate:status
```

### 10.5 SSL証明書エラー

```bash
# 証明書の確認
sudo certbot certificates

# 証明書の再取得
sudo certbot certonly --standalone \
  -d dock.kenzo.tech \
  -d api.dock.kenzo.tech \
  --force-renewal
```

---

## 11. 運用・保守

### 11.1 アプリケーション更新手順

```bash
# 1. コード更新
cd /var/www/tanizawa-pf-proto1
git pull origin main

# 2. Laravel更新
cd api
composer install --no-dev --optimize-autoloader
php artisan migrate --force
php artisan config:cache
php artisan route:cache
php artisan view:cache

# 3. Next.js更新
cd ../web
npm install --legacy-peer-deps
npm run build

# 4. PM2再起動
pm2 restart all

# 5. 動作確認
pm2 logs
```

### 11.1.1 依存パッケージのセキュリティアップデート（2025-11-24追記）

通常のコード更新とは異なり、依存パッケージ（Laravel/Symfonyなど）のセキュリティアップデートを適用する場合の手順です。

**⚠️ 重要事項**
- 本番環境での作業前に、必ずステージング環境またはローカル環境で動作確認を実施してください
- アップデート前に必ずデータベースバックアップを取得してください
- 作業時間帯は利用者の少ない時間帯を選んでください

#### 事前準備

```bash
# 1. データベースバックアップ
mysqldump -u tanizawa_user -p tanizawa_pf1 | gzip > ~/backup_before_update_$(date +%Y%m%d_%H%M%S).sql.gz

# 2. ストレージファイルバックアップ
tar -czf ~/storage_backup_$(date +%Y%m%d_%H%M%S).tar.gz \
  /var/www/tanizawa-pf-proto1/api/storage/app

# 3. 現在のバージョン記録
cd /var/www/tanizawa-pf-proto1/api
php artisan --version > ~/version_before_update.txt
composer show laravel/framework symfony/http-foundation >> ~/version_before_update.txt
```

#### アップデート実行手順

```bash
# 1. 最新コードの取得
cd /var/www/tanizawa-pf-proto1
git pull origin main

# 2. Laravel依存パッケージのアップデート
cd api

# 2-1. composer.jsonとcomposer.lockの変更を確認
git diff HEAD~1 composer.json composer.lock

# 2-2. 依存パッケージの更新（本番用）
composer install --no-dev --optimize-autoloader

# 2-3. セキュリティ監査の確認
composer audit
# "No security vulnerability advisories found." と表示されることを確認

# 3. マイグレーション実行（必要な場合のみ）
php artisan migrate:status
# 未実行のマイグレーションがある場合のみ実行
php artisan migrate --force

# 4. キャッシュクリア
php artisan config:clear
php artisan route:clear
php artisan view:clear
php artisan cache:clear

# 5. 本番環境用キャッシュ再生成
php artisan config:cache
php artisan route:cache
php artisan view:cache

# 6. ストレージリンクの確認（必要に応じて）
# 写真台帳PDF出力などで画像が表示されない場合は実行
php artisan storage:link

# 7. バージョン確認
php artisan --version
composer show laravel/framework symfony/http-foundation | grep "versions"

# 8. PM2プロセスの再起動
pm2 restart laravel-api

# 9. ログ確認（エラーがないことを確認）
pm2 logs laravel-api --lines 50

# 10. 動作確認
curl -I https://api.dock.kenzo.tech/api
# 200 OK が返ることを確認
```

#### 動作確認チェックリスト

本番環境でアップデート後、以下を確認してください：

- [ ] **基本動作確認**
  - [ ] フロントエンドにアクセスできる（https://dock.kenzo.tech）
  - [ ] ログイン機能が正常に動作する
  - [ ] API通信が正常に行われる

- [ ] **主要機能確認**
  - [ ] 工事一覧の表示
  - [ ] 顧客一覧の表示
  - [ ] データの登録・更新・削除
  - [ ] ファイルアップロード機能

- [ ] **新機能確認（該当する場合）**
  - [ ] 写真台帳PDF出力機能
  - [ ] 画像が正常に表示されること
  - [ ] 日本語が正常に表示されること

- [ ] **ログ確認**
  - [ ] PM2ログにエラーがないこと
  - [ ] Nginxエラーログに異常がないこと

```bash
# ログ確認コマンド
pm2 logs --lines 100
sudo tail -100 /var/log/nginx/backend_error.log
sudo tail -100 /var/log/nginx/frontend_error.log
```

#### トラブル時のロールバック手順

問題が発生した場合は、以下の手順でロールバックしてください：

```bash
# 1. PM2プロセスの停止
pm2 stop laravel-api

# 2. Gitでコードを戻す
cd /var/www/tanizawa-pf-proto1
git log --oneline -5  # 戻すコミットを確認
git reset --hard <前のコミットID>

# 3. Composerパッケージを戻す
cd api
composer install --no-dev --optimize-autoloader

# 4. データベースのロールバック（必要な場合）
# バックアップから復元
gunzip < ~/backup_before_update_YYYYMMDD_HHMMSS.sql.gz | mysql -u tanizawa_user -p tanizawa_pf1

# 5. キャッシュクリアと再生成
php artisan config:clear
php artisan route:clear
php artisan view:clear
php artisan config:cache
php artisan route:cache
php artisan view:cache

# 6. PM2プロセスの再起動
pm2 restart laravel-api

# 7. 動作確認
pm2 logs laravel-api --lines 50
curl -I https://api.dock.kenzo.tech/api
```

#### 参考情報

**アップデート理由**: CVE-2025-64500（Symfony HTTP Foundationの脆弱性）への対応

**詳細レポート**: `/var/www/tanizawa-pf-proto1/docs/update-analysis-report-2025-11-24.md`

**主な変更内容**:
- Laravel Framework: v12.37.0 → v12.39.0
- Symfony HTTP Foundation: v7.3.5 → v7.3.7（セキュリティ修正）
- DomPDF: 新規追加（写真台帳PDF出力機能用）

**影響範囲**:
- 破壊的変更なし
- セキュリティ脆弱性の修正
- 新機能追加（PDF出力）

### 11.2 ログ確認

```bash
# PM2ログ
pm2 logs

# Nginxアクセスログ
sudo tail -f /var/log/nginx/frontend_access.log
sudo tail -f /var/log/nginx/backend_access.log

# Nginxエラーログ
sudo tail -f /var/log/nginx/error.log

# システムログ
sudo journalctl -u nginx -f
```

### 11.3 バックアップ

```bash
# データベースバックアップ
mysqldump -u tanizawa_user -p tanizawa_pf1 | gzip > ~/backup_$(date +%Y%m%d).sql.gz

# ファイルバックアップ
tar -czf ~/storage_backup_$(date +%Y%m%d).tar.gz \
  /var/www/tanizawa-pf-proto1/api/storage/app
```

### 11.4 SSL証明書更新

```bash
# 自動更新（systemdタイマーで設定済み）
sudo systemctl status certbot-renew.timer

# 手動更新
sudo certbot renew
sudo systemctl reload nginx
```

---

## 12. セキュリティ対策

### 12.1 ファイアウォール設定

```bash
# firewalld有効化
sudo systemctl start firewalld
sudo systemctl enable firewalld

# 必要なポートのみ開放
sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --permanent --add-service=ssh
sudo firewall-cmd --reload

# 確認
sudo firewall-cmd --list-all
```

### 12.2 ベーシック認証ユーザー管理

```bash
# ユーザー追加
sudo htpasswd /etc/nginx/.htpasswd user2

# ユーザー削除
sudo htpasswd -D /etc/nginx/.htpasswd user2

# パスワード変更
sudo htpasswd /etc/nginx/.htpasswd demo
```

---

## チェックリスト

### デプロイ前
- [x] DNSレコード設定（dock.kenzo.tech, api.dock.kenzo.tech）
- [x] EC2セキュリティグループ設定（80, 443, 22）
- [x] コード配置（/var/www/tanizawa-pf-proto1）

### デプロイ時
- [ ] ミドルウェアインストール（PHP, Node.js, MySQL, Nginx, PM2, Certbot, htpasswd）
- [ ] データベース作成
- [ ] Laravel設定（.env, composer install, migrate）
- [ ] Next.js設定（.env, npm install, build）
- [ ] PM2起動（Laravel, Next.js）
- [ ] ベーシック認証設定（パスワードファイル作成）
- [ ] Nginx設定（frontend.conf, backend.conf）
- [ ] SSL証明書取得（Let's Encrypt）
- [ ] Nginx起動
- [ ] HTTPS動作確認

### デプロイ後
- [ ] ブラウザでHTTPSアクセス確認
- [ ] ベーシック認証動作確認
- [ ] フロントエンド・バックエンド疎通確認
- [ ] PM2自動起動設定
- [ ] SSL自動更新確認
- [ ] ファイアウォール設定

---

## まとめ

このデプロイ手順書に従えば、以下の構成でデモサーバーが稼働します：

- **フロントエンド**: https://dock.kenzo.tech（ベーシック認証付き）
- **バックエンドAPI**: https://api.dock.kenzo.tech（認証なし）
- **プロセス管理**: PM2（自動再起動、自動起動）
- **HTTPS**: Let's Encrypt（自動更新）

**所要時間**: 約30-60分（ネットワーク速度による）

---

**作成日**: 2025-11-19
**対象バージョン**: Laravel 12.x, Next.js 15.x
**対象ドメイン**: dock.kenzo.tech, api.dock.kenzo.tech

---

## デモ用アカウント情報

**ログイン情報:**
- メールアドレス: `test@example.com`
- パスワード: `password123`

**データベース情報:**
- データベース名: `tanizawa_pf1`
- ユーザー名: `tanizawa_user`
- パスワード: `TanizawaApp2025!`
