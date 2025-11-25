# システムアーキテクチャ設計書

## 1. システム概要

### 1.1 システム名
建設業統合基幹システム（ANDPAD + AnyONE 統合版）

### 1.2 アーキテクチャスタイル
**段階的マイクロサービスアーキテクチャ**
- Phase 1: モジュラーモノリス + 最小限の独立サービス
- Phase 2: 段階的なマイクロサービス分離

---

## 2. Phase 1 アーキテクチャ（0-3ヶ月）

### 2.1 システム構成図

```
┌─────────────────────────────────────────────────────────────┐
│                      Internet                               │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────┐
│                    Load Balancer                            │
│                  (AWS ALB / Cloudflare)                     │
└─────────────────────────────┬───────────────────────────────┘
                              │
┌─────────────────────────────▼───────────────────────────────┐
│                    API Gateway                              │
│                    (Traefik)                                │
│  - ルーティング                                               │
│  - レートリミット                                             │
│  - CORS処理                                                 │
│  - JWT検証                                                  │
└──────┬──────────────┬──────────────┬──────────────┬─────────┘
       │              │              │              │
┌──────▼──────┐ ┌─────▼──────┐ ┌────▼─────┐ ┌─────▼──────┐
│   Next.js   │ │React Native│ │3rd Party │ │   Admin    │
│  Web Client │ │Mobile App  │ │API Client│ │   Tools    │
└─────────────┘ └────────────┘ └──────────┘ └────────────┘
```

### 2.2 バックエンドサービス構成

```
┌───────────────────────────────────────────────────────────┐
│                    API Gateway                            │
└───────────────────────────────────────────────────────────┘
            │                  │                  │
┌───────────▼──────┐  ┌────────▼────────┐  ┌────▼────────┐
│  Auth Service    │  │  Core Service   │  │File Storage │
│   (Laravel)      │  │   (Laravel)     │  │  (Node.js)  │
│                  │  │                 │  │             │
│ - 認証           │  │ - 顧客管理      │  │- 画像処理   │
│ - 認可           │  │ - 見積管理      │  │- S3アップロード│
│ - JWT発行        │  │ - 工事管理      │  │- CDN連携    │
│ - ユーザー管理   │  │ - 原価管理      │  │             │
│                  │  │ - 発注管理      │  │             │
└──────────────────┘  │ - 請求管理      │  └─────────────┘
                      └─────────────────┘
         │                     │                    │
┌────────▼─────────────────────▼────────────────────▼───────┐
│                  Database Layer                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │ Auth DB      │  │  Core DB     │  │  File Meta   │    │
│  │ (MySQL)      │  │  (MySQL)     │  │  (Redis)     │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
└────────────────────────────────────────────────────────────┘
```

---

## 3. Phase 2 アーキテクチャ（3-6ヶ月）

### 3.1 拡張後のサービス構成

```
┌──────────────────────────────────────────────────────┐
│              API Gateway (Traefik)                   │
└──────────────────────────────────────────────────────┘
     │      │      │      │      │      │      │
┌────▼──┐ ┌─▼───┐ ┌▼────┐ ┌▼───┐ ┌▼───┐ ┌▼────┐
│ Auth  │ │Core │ │File │ │Noti│ │Field│ │Report│
│Service│ │Svc  │ │Stg  │ │fy  │ │ Svc │ │ Svc  │
└───────┘ └─────┘ └─────┘ └────┘ └─────┘ └──────┘
    │         │       │       │      │        │
    └─────────┴───────┴───────┴──────┴────────┘
                      │
              ┌───────▼────────┐
              │  Event Bus     │
              │  (Redis/Kafka) │
              └────────────────┘
```

### 3.2 サービス詳細

#### 3.2.1 Auth Service（認証・認可）

**責務:**
- ユーザー認証（ID/パスワード、二要素認証）
- JWT トークン発行・検証
- 権限管理（RBAC: Role-Based Access Control）
- セッション管理

**技術:**
- Laravel 11 + Passport (OAuth2)
- MySQL 8.0
- Redis（トークンキャッシュ）

**API:**
```
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
POST   /api/v1/auth/refresh
GET    /api/v1/auth/me
PUT    /api/v1/auth/profile
POST   /api/v1/auth/password/reset
```

#### 3.2.2 Core Service（業務ロジック）

**責務:**
- 顧客管理（customers, leads, negotiations）
- 見積管理（estimates, estimate_items）
- 工事管理（constructions, schedules, progresses）
- 原価管理（budgets, costs）
- 発注管理（purchase_orders）
- 請求管理（billings, payments）

**技術:**
- Laravel 11
- MySQL 8.0
- Redis（キャッシュ）

**モジュール構造:**
```
app/
├── Modules/
│   ├── Customer/
│   │   ├── Models/
│   │   ├── Controllers/
│   │   ├── Services/
│   │   └── Repositories/
│   ├── Estimation/
│   ├── Construction/
│   ├── Cost/
│   ├── Procurement/
│   └── Billing/
```

#### 3.2.3 File Storage Service（ファイル管理）

**責務:**
- 画像・図面・PDFのアップロード
- 画像リサイズ・最適化
- S3/R2へのアップロード
- 署名付きURL発行
- メタデータ管理

**技術:**
- Node.js + Express
- Sharp（画像処理）
- AWS S3 / Cloudflare R2
- Redis（メタデータキャッシュ）

**API:**
```
POST   /api/v1/files/upload
GET    /api/v1/files/:id
GET    /api/v1/files/:id/thumbnail
DELETE /api/v1/files/:id
GET    /api/v1/files/:id/signed-url
```

#### 3.2.4 Notification Service（通知）

**責務:**
- メール送信
- プッシュ通知（モバイル）
- SMS送信（オプション）
- 通知スケジューリング
- 通知履歴管理

**技術:**
- Node.js
- BullMQ + Redis（ジョブキュー）
- SendGrid / AWS SES（メール）
- Firebase Cloud Messaging（プッシュ通知）

**イベント購読:**
```typescript
events: [
  'estimate.created',
  'construction.started',
  'schedule.delayed',
  'billing.issued',
  'inspection.scheduled'
]
```

#### 3.2.5 Field Service（現場管理）

**責務:**
- 写真管理（工事紐付け）
- 図面管理
- チャット（リアルタイム）
- 日報管理
- 位置情報記録

**技術:**
- Laravel 11
- WebSocket (Laravel Echo + Soketi)
- PostgreSQL 15（JSONB活用）
- S3（大容量ファイル）

**API:**
```
POST   /api/v1/field/photos
GET    /api/v1/field/photos
POST   /api/v1/field/chat/messages
WS     /ws/field/chat/:roomId
POST   /api/v1/field/daily-reports
```

#### 3.2.6 Report Service（帳票生成）

**責務:**
- PDF生成（見積書、請求書、契約書）
- Excel出力（原価集計、売上レポート）
- 非同期レポート生成
- テンプレート管理

**技術:**
- Laravel 11
- wkhtmltopdf / Puppeteer（PDF生成）
- PhpSpreadsheet（Excel）
- Queue（非同期処理）

---

## 4. データベース設計

### 4.1 データベース分離戦略

**Phase 1: 論理分離**
```
MySQL (single instance)
├── auth_db (Auth Service専用スキーマ)
├── core_db (Core Service専用スキーマ)
└── field_db (Field Service専用スキーマ)
```

**Phase 2: 物理分離**
```
auth-db.example.com     (MySQL 8.0)
core-db.example.com     (MySQL 8.0)
field-db.example.com    (PostgreSQL 15)
```

### 4.2 主要テーブル構成

#### Auth Service
```sql
users
  - id, email, password, name, role
  - created_at, updated_at

roles
  - id, name, permissions (JSON)

user_roles
  - user_id, role_id
```

#### Core Service
```sql
customers
  - id, name, phone, email, address, status

estimates
  - id, customer_id, total_amount, tax, status

estimate_items
  - id, estimate_id, parent_id, name, quantity, unit, unit_price

constructions
  - id, customer_id, estimate_id, name, status, start_date, end_date

schedules
  - id, construction_id, task_name, start_date, end_date, progress

costs
  - id, construction_id, category, budget_amount, actual_amount

billings
  - id, construction_id, amount, issue_date, due_date, status

payments
  - id, billing_id, amount, payment_date, payment_method
```

---

## 5. 通信パターン

### 5.1 同期通信（REST API）

```
Client → API Gateway → Service
```

**例: 顧客情報取得**
```typescript
GET /api/v1/customers/123
Authorization: Bearer <JWT_TOKEN>

↓

API Gateway: JWT検証 → ルーティング

↓

Core Service: 顧客情報取得 → レスポンス返却
```

### 5.2 非同期通信（イベント駆動）

```
Service A → Event Bus → Service B
```

**例: 見積作成時のメール送信**
```typescript
// Core Service
event('estimate.created', {
  estimateId: 123,
  customerId: 456,
  amount: 5000000
});

↓ Redis Pub/Sub

// Notification Service
NotificationService.on('estimate.created', async (data) => {
  const customer = await getCustomer(data.customerId);
  await sendEmail({
    to: customer.email,
    subject: '御見積書のご送付',
    template: 'estimate-created',
    data: { estimateId: data.estimateId, amount: data.amount }
  });
});
```

### 5.3 サービス間認証

```typescript
// API Gateway で JWT検証
const payload = verifyJWT(token);

// 下流サービスへ転送時にサービス間トークン付与
const serviceToken = generateServiceToken({
  userId: payload.userId,
  service: 'core-service'
});

// Core Service で受信
const request = {
  headers: {
    'X-User-Id': payload.userId,
    'X-Service-Token': serviceToken
  }
};
```

---

## 6. スケーラビリティ戦略

### 6.1 水平スケーリング

```
┌─────────────────┐
│ Load Balancer   │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼──┐  ┌───▼──┐  ┌──────┐
│Core-1│  │Core-2│  │Core-N│
└──────┘  └──────┘  └──────┘
```

**スケーリング対象:**
- Core Service: 3-5インスタンス
- File Storage: 2-3インスタンス
- Field Service: 2-3インスタンス

### 6.2 データベーススケーリング

**読み取りレプリカ:**
```
Master (Write)
  ├── Replica 1 (Read)
  ├── Replica 2 (Read)
  └── Replica 3 (Read)
```

**シャーディング（将来）:**
```
工事ID 1-10000   → Shard 1
工事ID 10001-20000 → Shard 2
```

### 6.3 キャッシュ戦略

```
Redis Cluster
├── Cache Layer (頻繁にアクセスされるデータ)
│   - 顧客情報
│   - 工事サマリー
│   - ユーザーセッション
│
├── Queue Layer (非同期ジョブ)
│   - メール送信キュー
│   - レポート生成キュー
│   - 通知キュー
│
└── Pub/Sub Layer (イベント配信)
    - サービス間イベント通知
```

---

## 7. セキュリティ

### 7.1 認証・認可フロー

```
1. ユーザーログイン
   Client → Auth Service: POST /auth/login

2. JWT発行
   Auth Service → Client: { access_token, refresh_token }

3. API呼び出し
   Client → API Gateway: Authorization: Bearer <access_token>

4. トークン検証
   API Gateway: JWT署名検証、有効期限チェック

5. サービス呼び出し
   API Gateway → Core Service: X-User-Id, X-Service-Token
```

### 7.2 データ保護

- **通信暗号化**: TLS 1.3
- **データベース暗号化**: AWS RDS Encryption
- **ファイル暗号化**: S3 Server-Side Encryption
- **シークレット管理**: AWS Secrets Manager / Vault

### 7.3 API セキュリティ

- **レートリミット**: 100 req/min per user
- **CORS**: 許可されたオリジンのみ
- **CSRF保護**: トークンベース
- **SQL Injection対策**: パラメータバインディング
- **XSS対策**: 入力サニタイゼーション

---

## 8. モニタリング・ロギング

### 8.1 ログ集約

```
各サービス
  ↓ stdout/stderr
Fluentd / Fluent Bit
  ↓
Elasticsearch
  ↓
Kibana (可視化)
```

### 8.2 メトリクス収集

```
各サービス
  ↓ /metrics endpoint
Prometheus
  ↓
Grafana (ダッシュボード)
```

**監視項目:**
- CPU使用率
- メモリ使用率
- レスポンスタイム
- エラーレート
- リクエスト数

### 8.3 分散トレーシング

```
Jaeger / Zipkin
  - リクエストの流れを追跡
  - パフォーマンスボトルネック特定
```

---

## 9. 災害対策（DR）

### 9.1 バックアップ戦略

```
Daily: 毎日深夜にフルバックアップ
Hourly: 差分バックアップ
Retention: 30日間保持
```

### 9.2 リカバリ手順

```
RTO (Recovery Time Objective): 4時間
RPO (Recovery Point Objective): 1時間
```

---

## 10. 技術的負債管理

### 10.1 Phase 1 で発生する技術的負債

- モノリシックなCore Service
- 簡易的なエラーハンドリング
- 最小限のテストカバレッジ
- ドキュメント不足

### 10.2 Phase 2 での返済計画

- Core Service のマイクロサービス分離検討
- 統合テスト・E2Eテストの充実
- API ドキュメントの自動生成（OpenAPI）
- コードレビュー体制の強化

---

## 更新履歴

- 2025-10-09: 初版作成
