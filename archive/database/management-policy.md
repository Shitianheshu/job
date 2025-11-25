# データモデル管理方針

## 概要

本プロジェクトでは、**Prisma Schema + Markdown** のハイブリッド方式でデータモデルを管理する。

## 採用技術

### データベース
- **MySQL 8.0**
  - 既存のDevContainer環境で稼働中
  - ホスト: `mysql` (コンテナ内) / `localhost:53306` (ホストから)
  - データベース: `tanizawa-pf1`
  - ユーザー: `dbuser` / パスワード: `dbpassword`

### ORM
- **Prisma**
  - バージョン: 最新安定版
  - TypeScript型の自動生成
  - マイグレーション管理
  - スキーマの単一真実の源（Single Source of Truth）

---

## ディレクトリ構造

```
/src/
├── web/
│   └── prisma/
│       ├── schema.prisma          # スキーマ定義（真実の源）
│       ├── migrations/             # マイグレーション履歴
│       │   └── YYYYMMDDHHMMSS_description/
│       │       └── migration.sql
│       └── seed.ts                 # 初期データ投入スクリプト
│
└── docs/
    └── database/
        ├── management-policy.md    # 本ファイル（管理方針）
        ├── environment.md          # 環境情報
        ├── overview.md             # データモデル概要
        ├── er-diagram.md           # ER図（Mermaid形式）
        ├── business-rules.md       # ビジネスルール詳細
        ├── changelog.md            # スキーマ変更履歴
        └── queries.md              # よく使うクエリ集
```

---

## 管理方針の詳細

### 1. スキーマ定義（Single Source of Truth）

**場所**: `/src/web/prisma/schema.prisma`

- **役割**: すべてのテーブル定義の唯一の真実の源
- **記述内容**:
  - テーブル定義（model）
  - リレーション（relation）
  - インデックス（index）
  - 制約（unique, default, etc.）
  - 簡潔なコメント（詳細はMarkdownへ）

**例**:
```prisma
/// 顧客マスタ
model Customer {
  id               String   @id @default(cuid())
  name             String   @db.VarChar(255)
  customerType     CustomerType
  // ... 他のフィールド

  properties       Property[]

  @@map("customers")
}

enum CustomerType {
  CORPORATE  // 法人
  INDIVIDUAL // 個人
}
```

### 2. マイグレーション管理

**場所**: `/src/web/prisma/migrations/`

- **自動生成**: `npx prisma migrate dev --name description`
- **バージョン管理**: Gitで管理
- **実行**: 開発環境・本番環境で同じマイグレーションを実行
- **ロールバック**: 不可（前進のみ）。必要なら新しいマイグレーションを作成

**運用フロー**:
1. `schema.prisma` を編集
2. `npx prisma migrate dev --name add_customer_table` でマイグレーション生成
3. GitにコミットしてPR作成
4. レビュー後マージ
5. 本番環境で `npx prisma migrate deploy` 実行

### 3. ドキュメント（補足情報）

**場所**: `/src/docs/database/*.md`

- **役割**: Prisma Schemaに書ききれない情報を記載
- **記述内容**:
  - ビジネスルールの詳細
  - 計算ロジック（粗利率、予算消化率など）
  - データフロー図
  - 運用ルール
  - 注意事項

**記述ルール**:
- Markdownで記述
- Mermaid記法でER図・フロー図を含める
- コード例を積極的に入れる

### 4. ER図

**場所**: `/src/docs/database/er-diagram.md`

- **形式**: Mermaid記法
- **更新タイミング**: スキーマ変更時に手動更新
- **自動化の可能性**: Prisma ERDツールで自動生成も検討

**例**:
```mermaid
erDiagram
    CUSTOMER ||--o{ PROPERTY : "owns"
    PROPERTY ||--o{ CONSTRUCTION : "has"
    CONSTRUCTION ||--o{ BUDGET : "has"
```

### 5. 変更履歴

**場所**: `/src/docs/database/changelog.md`

- **形式**: 時系列でマイグレーション内容を記録
- **記載内容**:
  - 日付
  - マイグレーション名
  - 変更内容（何を、なぜ）
  - 影響範囲
  - レビュアー

**例**:
```markdown
## 2025-10-16: 顧客・物件テーブル追加

### マイグレーション
- `20251016_add_customer_property_tables`

### 変更内容
- `customers` テーブル追加
- `properties` テーブル追加
- `constructions` テーブルに外部キー追加

### 理由
顧客→物件→工事の階層構造を実現するため

### 影響範囲
- 既存の工事データは孤立データとなる（後で紐付け作業が必要）
```

---

## 開発フロー

### 初回セットアップ

```bash
# 1. Prismaインストール
cd /src/web
npm install prisma @prisma/client

# 2. Prisma初期化
npx prisma init --datasource-provider mysql

# 3. .envファイル設定
# DATABASE_URL="mysql://dbuser:dbpassword@mysql:3306/tanizawa-pf1"

# 4. スキーマ定義作成
# schema.prisma を編集

# 5. 初回マイグレーション
npx prisma migrate dev --name init

# 6. Prisma Clientの生成
npx prisma generate
```

### 通常の開発フロー

```bash
# 1. スキーマ変更
vim prisma/schema.prisma

# 2. マイグレーション生成
npx prisma migrate dev --name add_new_field

# 3. 型定義の再生成（自動実行されるが念のため）
npx prisma generate

# 4. アプリケーションコード更新

# 5. 動作確認

# 6. ドキュメント更新
vim /src/docs/database/changelog.md
vim /src/docs/database/er-diagram.md

# 7. コミット
git add prisma/ docs/database/
git commit -m "feat: add new field to customer table"
```

### スキーマ確認・検証

```bash
# スキーマの妥当性チェック
npx prisma validate

# 現在のDB状態を確認
npx prisma db pull  # 既存DBからスキーマを逆生成

# DB状態とスキーマの差分確認
npx prisma migrate status

# Prisma Studio起動（GUIでデータ確認）
npx prisma studio
```

---

## ベストプラクティス

### DO（推奨）

1. **スキーマ変更は必ずマイグレーションで**
   - 直接SQLを実行しない
   - `prisma migrate dev` を使う

2. **コメントは英語でも日本語でもOK**
   - 複雑なフィールドには必ずコメントを付ける
   - ビジネス用語は日本語推奨

3. **リレーションは双方向で定義**
   ```prisma
   model Customer {
     properties Property[]
   }

   model Property {
     customer   Customer @relation(fields: [customerId], references: [id])
     customerId String
   }
   ```

4. **DECIMAL型を使う（金額計算）**
   ```prisma
   amount Decimal @db.Decimal(15, 2)  // 最大13桁、小数点2桁
   ```

5. **Enumは積極的に使う**
   ```prisma
   enum CustomerType {
     CORPORATE
     INDIVIDUAL
   }
   ```

6. **インデックスを忘れずに**
   ```prisma
   @@index([customerId, createdAt])
   ```

### DON'T（非推奨）

1. ❌ **手動でSQLを実行してスキーマ変更**
   - マイグレーション履歴が壊れる

2. ❌ **Prisma Schemaを複数ファイルに分割**
   - 現状では1ファイル推奨

3. ❌ **マイグレーションファイルの手動編集**
   - 自動生成されたSQLを信頼する

4. ❌ **本番環境で `prisma db push` を使用**
   - 必ず `prisma migrate deploy` を使う

---

## トラブルシューティング

### スキーマとDBが不整合

```bash
# DB状態をスキーマに同期（開発環境のみ）
npx prisma db push

# または、マイグレーションを最初からやり直し
npx prisma migrate reset
```

### 型定義が更新されない

```bash
# Prisma Clientの再生成
npx prisma generate
```

### マイグレーションが失敗する

```bash
# 状態確認
npx prisma migrate status

# 解決済みとしてマーク（慎重に）
npx prisma migrate resolve --applied "20251016_xxx"
```

---

## 今後の拡張予定

### Phase 1: 基本テーブル（現在）
- 顧客 (customers)
- 物件 (properties)
- 工事 (constructions)
- 予算 (budgets)
- 発注 (purchases)
- 請求 (billings)

### Phase 2: 認証・権限
- ユーザー (users)
- ロール (roles)
- 権限 (permissions)

### Phase 3: 詳細管理
- 工程管理 (schedules)
- 写真管理 (photos)
- ドキュメント (documents)

### Phase 4: 分析機能
- 集計テーブル (analytics)
- レポート (reports)

---

## 参考リンク

- [Prisma公式ドキュメント](https://www.prisma.io/docs)
- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)
- [Prisma Migrate](https://www.prisma.io/docs/concepts/components/prisma-migrate)
- [Mermaid ER Diagram](https://mermaid.js.org/syntax/entityRelationshipDiagram.html)

---

## 更新履歴

- 2025-10-16: 初版作成（データモデル管理方針策定）
