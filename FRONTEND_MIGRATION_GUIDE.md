# Frontend Migration Guide - Laravel API Integration

## 概要

Next.jsフロントエンドをLaravel APIバックエンドに接続するための移行ガイドです。

**移行日:** 2025-11-13
**対象:** Phase 4完了後のLaravel API → Next.jsフロントエンド統合

---

## 完了した作業

### 1. API Client Library 作成 ✅

**場所:** `/src/web/lib/api/`

#### 作成したファイル:

- **`client.ts`** - HTTPクライアント（fetch wrapper）
  - 認証ヘッダー自動追加
  - エラーハンドリング
  - リクエストメソッド: `get()`, `post()`, `put()`, `patch()`, `del()`
  - クエリ文字列ビルダー: `buildQueryString()`

- **`auth.ts`** - トークン管理
  - `setToken()` / `getToken()` / `removeToken()`
  - `setUser()` / `getUser()`
  - `isAuthenticated()`
  - localStorage使用

- **`types.ts`** - TypeScript型定義
  - Laravel APIレスポンス型
  - Customer, Property, Construction, Employee等の型
  - ページネーション型
  - クエリパラメータ型

#### API Client使用例:

```typescript
import { get, post } from '@/lib/api/client'
import { Customer } from '@/lib/api/types'

// GET request
const customers = await get<PaginatedResponse<Customer>>('/customers')

// POST request
const newCustomer = await post<Customer>('/customers', {
  code: 'C001',
  name: 'テスト顧客',
})
```

### 2. Service Layer 作成 ✅

**場所:** `/src/web/lib/api/services/`

#### 作成したサービス:

1. **`auth.service.ts`** - 認証サービス
   - `login()` - ログイン
   - `register()` - 新規登録
   - `logout()` - ログアウト
   - `getCurrentUser()` - 現在のユーザー取得

2. **`customer.service.ts`** - 顧客サービス
3. **`property.service.ts`** - 物件サービス
4. **`construction.service.ts`** - 工事サービス
5. **`employee.service.ts`** - 従業員サービス
6. **`vendor.service.ts`** - 業者サービス
7. **`material.service.ts`** - 資材サービス
8. **`schedule.service.ts`** - 工程サービス
9. **`budget.service.ts`** - 予算サービス

#### Service使用例:

```typescript
import { customerService } from '@/lib/api/services'

// 顧客一覧取得
const response = await customerService.getCustomers({
  page: 1,
  perPage: 50,
  search: '田中',
})

// 顧客作成
const customer = await customerService.createCustomer({
  code: 'C001',
  name: '田中太郎',
  email: 'tanaka@example.com',
})

// 顧客更新
await customerService.updateCustomer(id, {
  phone: '03-1234-5678',
})

// 顧客削除
await customerService.deleteCustomer(id)
```

### 3. 認証フロー更新 ✅

**変更ファイル:** `/src/web/app/demo4/login/page.tsx`

#### 変更内容:

- Laravel API (`/api/auth/login`) を使用するように変更
- `sessionStorage` → `localStorage` に変更（auth.ts経由）
- エラーハンドリング改善
- デモアカウント情報更新（test@example.com / password）

#### 使用方法:

```typescript
import { login } from '@/lib/api/services/auth.service'

try {
  await login({ email, password })
  // トークンとユーザー情報は自動的にlocalStorageに保存される
  router.push('/demo4')
} catch (err) {
  // エラーハンドリング
}
```

### 4. Customer Pages 移行 ✅

**変更ファイル:** `/src/web/app/demo4/customers/page.tsx`

#### 変更内容:

- Server Component → Client Component に変更
- Next.js API Routes (`/api/customers`) → Laravel API (`/api/customers`) に変更
- `customerService.getCustomers()` 使用
- Loading / Error states 追加
- Laravel APIスキーマに合わせてUI調整

#### パターン:

```typescript
'use client'

import { useEffect, useState } from 'react'
import { getCustomers } from '@/lib/api/services/customer.service'
import { Customer } from '@/lib/api/types'

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchCustomers() {
      try {
        const response = await getCustomers()
        setCustomers(response.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCustomers()
  }, [])

  // レンダリング...
}
```

### 5. 環境設定 ✅

**作成ファイル:** `/src/web/.env.local`

```bash
NEXT_PUBLIC_API_URL=http://localhost:9009/api
```

---

## 移行パターン（他のページ用）

### Server Component → Client Component移行手順

#### Before（Server Component）:

```typescript
async function getData() {
  const res = await fetch('http://localhost:3001/api/resource')
  return res.json()
}

export default async function Page() {
  const data = await getData()

  return <div>{/* UI */}</div>
}
```

#### After（Client Component）:

```typescript
'use client'

import { useEffect, useState } from 'react'
import { resourceService } from '@/lib/api/services'

export default function Page() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await resourceService.getResources()
        setData(response.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <Loading />
  if (error) return <Error message={error} />

  return <div>{/* UI */}</div>
}
```

---

## 残りの移行作業

### 未完了ページ一覧:

#### 優先度 High:
1. **Properties Pages** - 物件関連
   - `/src/web/app/demo4/properties/page.tsx`
   - `/src/web/app/demo4/properties/new/page.tsx`
   - `/src/web/app/demo4/properties/[id]/page.tsx`

2. **Constructions Pages** - 工事関連
   - `/src/web/app/demo4/constructions/page.tsx`
   - `/src/web/app/demo4/constructions/new/page.tsx`
   - `/src/web/app/demo4/constructions/[id]/page.tsx`

3. **Dashboard** - ダッシュボード
   - `/src/web/app/demo4/page.tsx`

#### 優先度 Medium:
4. Employees Pages - 従業員関連
5. Documents Pages - ドキュメント関連
6. Photos Pages - 写真関連
7. Reports Pages - 報告書関連

#### 優先度 Low:
8. Other master pages - その他マスタ画面

### CRUD操作ページ (Create/Edit)

#### Create Page パターン:

```typescript
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createCustomer } from '@/lib/api/services/customer.service'

export default function NewCustomerPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    email: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    try {
      await createCustomer(formData)
      router.push('/demo4/customers')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  )
}
```

#### Edit Page パターン:

```typescript
'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { getCustomer, updateCustomer } from '@/lib/api/services/customer.service'

export default function EditCustomerPage() {
  const router = useRouter()
  const params = useParams()
  const [formData, setFormData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCustomer() {
      try {
        const customer = await getCustomer(params.id)
        setFormData(customer)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchCustomer()
  }, [params.id])

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      await updateCustomer(params.id, formData)
      router.push(`/demo4/customers/${params.id}`)
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <Loading />

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
    </form>
  )
}
```

---

## テスト手順

### 1. Laravel APIサーバー起動

```bash
cd /src/api
php artisan serve --host=0.0.0.0 --port=8000
```

### 2. Next.jsサーバー起動

```bash
cd /src/web
npm run dev
```

### 3. ログインテスト

1. ブラウザで `http://localhost:3009/demo4/login` を開く
2. 以下のアカウントでログイン:
   - メール: `test@example.com`
   - パスワード: `password`
3. ログイン成功を確認

### 4. Customer一覧テスト

1. ログイン後、`http://localhost:3009/demo4/customers` にアクセス
2. 顧客一覧が表示されることを確認
3. Laravel APIから取得したデータが表示されていることを確認

### 5. Network Tab確認

Chrome DevToolsのNetworkタブで以下を確認:

- Request URL: `http://localhost:9009/api/customers`
- Request Headers: `Authorization: Bearer {token}`
- Response: JSON形式のページネーションデータ

---

## トラブルシューティング

### CORS エラー

Laravel側で CORS設定が必要な場合:

```bash
cd /src/api
php artisan config:publish cors
```

`config/cors.php`:
```php
'paths' => ['api/*'],
'allowed_origins' => ['http://localhost:3009'],
'allowed_headers' => ['*'],
'exposed_headers' => [],
'max_age' => 0,
'supports_credentials' => false,
```

### 認証トークンエラー

1. ブラウザのlocalStorageを確認:
   - `auth_token` キーが存在するか
   - トークン値が正しいか

2. トークンをクリアして再ログイン:
```javascript
localStorage.removeItem('auth_token')
localStorage.removeItem('auth_user')
```

### API接続エラー

1. Laravel APIサーバーが起動しているか確認:
```bash
curl http://localhost:8000/api/customers
```

2. nginx-proxy経由で接続できるか確認:
```bash
curl http://localhost:9009/api/customers
```

---

## アーキテクチャ図

```
┌─────────────────────────────────────────────────────────────┐
│                     Next.js Frontend                         │
│                   (http://localhost:3009)                    │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                   Pages (Client Components)             │  │
│  │  - /demo4/login                                         │  │
│  │  - /demo4/customers                                     │  │
│  │  - /demo4/properties                                    │  │
│  │  - /demo4/constructions                                 │  │
│  └──────────────┬──────────────────────────────────────────┘  │
│                 │                                             │
│                 ▼                                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                API Services Layer                       │  │
│  │  - auth.service.ts                                      │  │
│  │  - customer.service.ts                                  │  │
│  │  - property.service.ts                                  │  │
│  │  - construction.service.ts                              │  │
│  └──────────────┬──────────────────────────────────────────┘  │
│                 │                                             │
│                 ▼                                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                  API Client                             │  │
│  │  - client.ts (fetch wrapper)                            │  │
│  │  - auth.ts (token management)                           │  │
│  │  - types.ts (TypeScript definitions)                    │  │
│  └──────────────┬──────────────────────────────────────────┘  │
│                 │                                             │
└─────────────────┼─────────────────────────────────────────────┘
                  │
                  │ HTTP Request
                  │ Authorization: Bearer {token}
                  │
                  ▼
┌─────────────────────────────────────────────────────────────┐
│                  nginx-proxy (Port 8089)                     │
│               Routes /api/* to Laravel:8000                  │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────────────┐
│                   Laravel API Backend                        │
│                  (http://localhost:8000)                     │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API Controllers (35)                      │  │
│  │  - AuthController                                      │  │
│  │  - CustomerController                                  │  │
│  │  - PropertyController                                  │  │
│  │  - ConstructionController                              │  │
│  │  - ... (and 31 more)                                   │  │
│  └──────────────┬───────────────────────────────────────────┘  │
│                 │                                             │
│                 ▼                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                 Eloquent Models (35)                   │  │
│  └──────────────┬───────────────────────────────────────────┘  │
│                 │                                             │
│                 ▼                                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │             MySQL Database                             │  │
│  │               (tanizawa-pf1)                           │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## まとめ

### 完了したこと:
1. ✅ API Client Library作成
2. ✅ Token管理実装
3. ✅ TypeScript型定義作成
4. ✅ Service Layer作成（9サービス）
5. ✅ 認証フロー更新（Login Page）
6. ✅ Customer一覧ページ移行

### 次のステップ:
1. Properties Pages移行
2. Constructions Pages移行
3. Dashboard移行
4. 残りのページ移行
5. E2Eテスト実施

### リファレンス:
- Laravel API: http://localhost:8000
- Next.js App: http://localhost:3009
- API Documentation: `/src/API_TESTING_RESULTS.md`
- Handoff Document: `/src/HANDOFF.md`

---

**最終更新:** 2025-11-13
**ステータス:** Phase 4完了 → Phase 5（Frontend Integration）進行中
