# データベース環境情報

## 開発環境

### MySQL 8.0

**接続情報**:
- **ホスト**: `mysql` (コンテナ内) / `localhost` (ホストから)
- **ポート**: `3306` (コンテナ内) / `53306` (ホストから)
- **データベース名**: `tanizawa-pf1`
- **ユーザー名**: `dbuser`
- **パスワード**: `dbpassword`
- **ルートパスワード**: `rootpassword`

**接続文字列**:
```bash
# コンテナ内から（Next.jsアプリから）
DATABASE_URL="mysql://dbuser:dbpassword@mysql:3306/tanizawa-pf1"

# ホストから（MySQLクライアント）
mysql -h localhost -P 53306 -u dbuser -p
```

### Docker Compose構成

```yaml
services:
  mysql:
    platform: linux/x86_64
    image: mysql:8.0
    volumes:
      - tanizawa-pf1_mysql_data:/var/lib/mysql
      - ./mysql/dev_env.cnf:/etc/mysql/conf.d/dev_env.cnf
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: tanizawa-pf1
      MYSQL_USER: dbuser
      MYSQL_PASSWORD: dbpassword
    ports:
      - 53306:3306
    networks:
      - tanizawa-pf1-network
```

### 設定ファイル

**場所**: `/src/.devcontainer/mysql/dev_env.cnf`

推奨設定:
```ini
[mysqld]
character-set-server=utf8mb4
collation-server=utf8mb4_unicode_ci
default-time-zone='Asia/Tokyo'

# 開発環境用（ログ有効化）
general_log=1
general_log_file=/var/log/mysql/general.log
slow_query_log=1
slow_query_log_file=/var/log/mysql/slow-query.log
long_query_time=1
```

---

## Prisma設定

### .env ファイル

**場所**: `/src/web/.env`

```env
# Database
DATABASE_URL="mysql://dbuser:dbpassword@mysql:3306/tanizawa-pf1"

# Prisma
PRISMA_CLI_QUERY_ENGINE_TYPE=binary
```

### schema.prisma

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}
```

---

## 接続確認コマンド

### MySQLコンテナに入る

```bash
# コンテナ一覧確認
docker ps

# MySQLコンテナに接続
docker exec -it <container_id> bash

# MySQLにログイン
mysql -u dbuser -p
# パスワード: dbpassword
```

### SQL実行例

```sql
-- データベース確認
SHOW DATABASES;

-- データベース選択
USE tanizawa-pf1;

-- テーブル一覧
SHOW TABLES;

-- テーブル構造確認
DESCRIBE customers;
```

### Prisma CLI経由

```bash
# スキーマの妥当性チェック
npx prisma validate

# 現在のDB構造を確認
npx prisma db pull

# Prisma Studio起動（GUI）
npx prisma studio
```

---

## トラブルシューティング

### 接続できない場合

```bash
# MySQLコンテナが起動しているか確認
docker ps | grep mysql

# MySQLのログ確認
docker logs <mysql_container_id>

# ポートが開いているか確認
netstat -an | grep 53306

# 接続テスト（ホストから）
mysql -h localhost -P 53306 -u dbuser -p
```

### パスワードエラー

```bash
# ルートユーザーでログイン
docker exec -it <mysql_container_id> mysql -u root -p
# パスワード: rootpassword

# ユーザー確認
SELECT user, host FROM mysql.user;

# パスワードリセット（必要な場合）
ALTER USER 'dbuser'@'%' IDENTIFIED BY 'dbpassword';
FLUSH PRIVILEGES;
```

### 文字コード確認

```sql
-- 現在の設定確認
SHOW VARIABLES LIKE 'character%';
SHOW VARIABLES LIKE 'collation%';

-- データベースの文字コード確認
SELECT DEFAULT_CHARACTER_SET_NAME, DEFAULT_COLLATION_NAME
FROM information_schema.SCHEMATA
WHERE SCHEMA_NAME = 'tanizawa-pf1';
```

---

## バックアップ・リストア

### バックアップ

```bash
# ダンプ取得（ホストから）
docker exec <mysql_container_id> mysqldump -u dbuser -pdbpassword tanizawa-pf1 > backup.sql

# または
mysqldump -h localhost -P 53306 -u dbuser -pdbpassword tanizawa-pf1 > backup.sql
```

### リストア

```bash
# リストア（ホストから）
docker exec -i <mysql_container_id> mysql -u dbuser -pdbpassword tanizawa-pf1 < backup.sql

# または
mysql -h localhost -P 53306 -u dbuser -pdbpassword tanizawa-pf1 < backup.sql
```

---

## 本番環境（予定）

**TODO**: 本番環境が決まったら記載

- クラウドプロバイダー: （未定）
- インスタンスタイプ: （未定）
- バックアップ方針: （未定）
- 監視方法: （未定）

---

## 更新履歴

- 2025-10-16: 初版作成（開発環境情報）
