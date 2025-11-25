# React Native対応 改修手順書

## 目次
1. [概要](#概要)
2. [全体アーキテクチャ](#全体アーキテクチャ)
3. [フェーズ別実装計画](#フェーズ別実装計画)
4. [詳細手順](#詳細手順)
5. [技術スタック](#技術スタック)
6. [工数見積もり](#工数見積もり)
7. [リスクと対策](#リスクと対策)

---

## 概要

### 目的
現在のNext.js Webアプリケーションを、iOS/Android対応のReact Nativeアプリに対応させる。

### アプローチ
既存のNext.jsアプリをバックエンドAPI化し、新規にReact Nativeモバイルアプリを作成する。

### 最終構成
```
プロジェクト構成:
tanizawa-pf2/
├── web/              # Next.js (API Server + Web Frontend)
├── mobile/           # React Native (iOS/Android App) ← 新規作成
└── shared/           # 共通型定義・ユーティリティ ← 新規作成
```

---

## 全体アーキテクチャ

### Before（現在）
```
┌─────────────────────────────┐
│ Next.js App Router          │
│ ┌─────────────────────────┐ │
│ │ Pages (SSR)             │ │
│ │ /demo4/*                │ │
│ └──────────┬──────────────┘ │
│            │                 │
│ ┌──────────▼──────────────┐ │
│ │ API Routes              │ │
│ │ /api/*                  │ │
│ └──────────┬──────────────┘ │
└────────────┼────────────────┘
             │
             ▼
      ┌─────────────┐
      │ Prisma      │
      │ + MySQL     │
      └─────────────┘
```

### After（目標）
```
┌──────────────────┐         ┌──────────────────┐
│ React Native App │         │ Next.js Web App  │
│ (iOS/Android)    │         │ (Browser)        │
└────────┬─────────┘         └────────┬─────────┘
         │                            │
         │  REST/GraphQL API          │
         └────────────┬───────────────┘
                      ▼
           ┌─────────────────────┐
           │ Next.js API Server  │
           │ ┌─────────────────┐ │
           │ │ API Routes      │ │
           │ │ /api/v1/*       │ │
           │ └────────┬────────┘ │
           │ ┌────────▼────────┐ │
           │ │ Business Logic  │ │
           │ └────────┬────────┘ │
           └──────────┼──────────┘
                      ▼
              ┌───────────────┐
              │ Prisma        │
              │ + MySQL       │
              └───────────────┘
```

---

## フェーズ別実装計画

### フェーズ0: 準備（1週間）

#### 0-1. プロジェクト構造の再編成
```bash
# 現在のディレクトリ構造を整理
tanizawa-pf2/
├── packages/                    # モノレポ化
│   ├── api/                    # バックエンドAPI（webから移行）
│   ├── web/                    # Webフロントエンド
│   ├── mobile/                 # React Nativeアプリ（新規）
│   └── shared/                 # 共通コード（新規）
├── package.json                # ルートpackage.json
└── pnpm-workspace.yaml        # または lerna.json
```

#### 0-2. 技術選定と環境構築
- [ ] モノレポ管理ツールの選定（pnpm workspaces or Turborepo）
- [ ] React Native環境のセットアップ（Expo or bare React Native）
- [ ] API仕様の設計（REST or GraphQL）
- [ ] 認証方式の決定（JWT, Session, OAuth等）

### フェーズ1: バックエンドAPI化（4〜6週間）

#### 1-1. API構造の設計（1週間）
- [ ] RESTful API設計書の作成
- [ ] エンドポイント一覧の作成
- [ ] リクエスト/レスポンス型定義
- [ ] エラーハンドリング方針の策定
- [ ] 認証・認可の設計

**成果物:**
- `docs/api-specification.md`
- `packages/shared/types/api.ts`

#### 1-2. 既存APIルートのリファクタリング（2週間）

**現在の構造:**
```
web/app/api/
├── constructions/
│   ├── route.ts
│   └── [id]/route.ts
├── customers/
├── properties/
├── reports/
└── ...
```

**新しい構造:**
```
packages/api/app/api/v1/
├── constructions/
│   ├── route.ts              # GET /api/v1/constructions
│   ├── [id]/
│   │   ├── route.ts          # GET/PUT/DELETE /api/v1/constructions/:id
│   │   ├── reports/route.ts  # GET /api/v1/constructions/:id/reports
│   │   ├── photos/route.ts
│   │   └── members/route.ts
├── customers/
├── properties/
├── reports/
├── auth/
│   ├── login/route.ts
│   ├── logout/route.ts
│   └── me/route.ts
└── uploads/
    └── route.ts              # ファイルアップロード
```

**実装タスク:**
- [ ] 全APIルートをv1ディレクトリに移動
- [ ] レスポンス形式の統一
  ```typescript
  // 成功レスポンス
  {
    success: true,
    data: { ... },
    meta?: { pagination, etc }
  }

  // エラーレスポンス
  {
    success: false,
    error: {
      code: "ERROR_CODE",
      message: "エラーメッセージ",
      details?: { ... }
    }
  }
  ```
- [ ] 認証ミドルウェアの実装
- [ ] バリデーションの実装（zod等）
- [ ] ページネーションの実装
- [ ] フィルタリング・ソート機能の実装

#### 1-3. 認証・認可の実装（1週間）

**選択肢:**
- JWT (JSON Web Token) - 推奨
- Session + Cookie
- OAuth 2.0

**実装タスク:**
- [ ] ユーザー認証APIの実装
  - POST /api/v1/auth/login
  - POST /api/v1/auth/logout
  - POST /api/v1/auth/refresh
  - GET /api/v1/auth/me
- [ ] JWTトークンの生成・検証
- [ ] ミドルウェアの実装（認証チェック）
- [ ] 権限チェックの実装（Role-based Access Control）

**必要なパッケージ:**
```bash
npm install jsonwebtoken bcryptjs
npm install -D @types/jsonwebtoken @types/bcryptjs
```

#### 1-4. ファイルアップロードAPI（1週間）

**写真・書類アップロードの実装:**
- [ ] 画像アップロードAPI
  - POST /api/v1/uploads/images
  - 画像のリサイズ・最適化
  - S3 or ローカルストレージ保存
- [ ] ファイルアップロードAPI
  - POST /api/v1/uploads/documents
  - ファイルタイプの検証
- [ ] 一時アップロード機能（署名付きURL）

**必要なパッケージ:**
```bash
npm install multer sharp
npm install -D @types/multer
# または
npm install @aws-sdk/client-s3  # S3を使う場合
```

#### 1-5. PDF生成APIの最適化（1週間）

**現在の問題:**
- クライアントから直接PDF生成を呼び出している
- モバイルからは実行できない

**解決策:**
- [ ] PDF生成をバックエンドジョブ化
- [ ] 非同期処理の実装
  ```typescript
  // 1. PDF生成リクエスト
  POST /api/v1/reports/:id/generate-pdf
  Response: { jobId: "xxx" }

  // 2. ジョブステータス確認
  GET /api/v1/jobs/:jobId
  Response: { status: "pending|processing|completed|failed", result?: { url } }

  // 3. PDF取得
  GET /api/v1/jobs/:jobId/download
  ```
- [ ] バックグラウンドジョブキューの実装（BullMQ等）

**必要なパッケージ:**
```bash
npm install bullmq ioredis
npm install -D @types/ioredis
```

#### 1-6. APIテストの実装（1週間）

- [ ] E2Eテストの作成（Supertest）
- [ ] 全エンドポイントのテストケース作成
- [ ] CIでの自動テスト実行

**必要なパッケージ:**
```bash
npm install -D jest @types/jest supertest @types/supertest
npm install -D ts-jest
```

### フェーズ2: 共通パッケージの作成（1〜2週間）

#### 2-1. 型定義の共通化

**packages/shared/types/index.ts**
```typescript
// データベースモデル型（Prismaから生成）
export type {
  Construction,
  Customer,
  Property,
  Report,
  User,
  Employee
} from '@prisma/client'

// API型定義
export interface ApiResponse<T> {
  success: true
  data: T
  meta?: {
    pagination?: PaginationMeta
  }
}

export interface ApiError {
  success: false
  error: {
    code: string
    message: string
    details?: unknown
  }
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

// リクエスト型
export interface LoginRequest {
  email: string
  password: string
}

export interface CreateConstructionRequest {
  name: string
  customerId: string
  propertyId: string
  startDate: string
  estimatedEndDate?: string
  // ...
}

// レスポンス型
export interface LoginResponse {
  token: string
  refreshToken: string
  user: UserProfile
}

export interface UserProfile {
  id: string
  email: string
  employee?: {
    name: string
    department: string
  }
}
```

#### 2-2. ユーティリティ関数の共通化

**packages/shared/utils/index.ts**
```typescript
// 日付フォーマット
export function formatDate(date: Date | string): string { ... }

// バリデーション
export function validateEmail(email: string): boolean { ... }

// 定数
export const API_BASE_URL = process.env.API_URL || 'http://localhost:3001'
export const CONSTANTS = { ... }
```

#### 2-3. APIクライアントの作成

**packages/shared/api-client/index.ts**
```typescript
import axios from 'axios'

export class ApiClient {
  private client = axios.create({
    baseURL: process.env.API_BASE_URL,
    timeout: 10000,
  })

  // 認証トークンの設定
  setAuthToken(token: string) {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`
  }

  // 工事関連API
  async getConstructions(params?: GetConstructionsParams) {
    return this.client.get<ApiResponse<Construction[]>>('/api/v1/constructions', { params })
  }

  async getConstruction(id: string) {
    return this.client.get<ApiResponse<Construction>>(`/api/v1/constructions/${id}`)
  }

  async createConstruction(data: CreateConstructionRequest) {
    return this.client.post<ApiResponse<Construction>>('/api/v1/constructions', data)
  }

  // ... 他のエンドポイント
}
```

### フェーズ3: React Nativeアプリの作成（6〜8週間）

#### 3-1. プロジェクトのセットアップ（3日）

**Expoを推奨:**
```bash
cd packages
npx create-expo-app mobile --template blank-typescript
cd mobile
```

**または bare React Native:**
```bash
npx react-native init mobile --template react-native-template-typescript
```

**必要なパッケージのインストール:**
```bash
# ナビゲーション
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install react-native-screens react-native-safe-area-context

# 状態管理
npm install @tanstack/react-query zustand

# UI コンポーネント
npm install react-native-paper
# または
npm install @rneui/themed @rneui/base

# フォーム
npm install react-hook-form zod @hookform/resolvers

# その他
npm install axios react-native-async-storage/async-storage
npm install expo-image-picker expo-camera expo-file-system
npm install date-fns
```

#### 3-2. プロジェクト構造の構築（1週間）

```
packages/mobile/
├── src/
│   ├── api/                    # API通信
│   │   ├── client.ts
│   │   └── hooks/              # React Query hooks
│   │       ├── useConstructions.ts
│   │       ├── useCustomers.ts
│   │       └── ...
│   ├── components/             # 共通コンポーネント
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   └── ...
│   │   └── domain/
│   │       ├── ConstructionCard.tsx
│   │       ├── CustomerCard.tsx
│   │       └── ...
│   ├── screens/                # 画面
│   │   ├── auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   └── ...
│   │   ├── constructions/
│   │   │   ├── ConstructionListScreen.tsx
│   │   │   ├── ConstructionDetailScreen.tsx
│   │   │   ├── ConstructionEditScreen.tsx
│   │   │   └── ...
│   │   ├── customers/
│   │   ├── properties/
│   │   ├── reports/
│   │   └── ...
│   ├── navigation/             # ナビゲーション
│   │   ├── RootNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   └── MainNavigator.tsx
│   ├── store/                  # 状態管理
│   │   ├── authStore.ts
│   │   └── ...
│   ├── utils/                  # ユーティリティ
│   │   ├── storage.ts
│   │   └── ...
│   ├── types/                  # 型定義（sharedから再エクスポート）
│   └── constants/              # 定数
├── assets/                     # 画像・アイコン
├── app.json
├── App.tsx
└── package.json
```

#### 3-3. 認証フローの実装（1週間）

**実装タスク:**
- [ ] ログイン画面
- [ ] トークン管理（AsyncStorage）
- [ ] 自動ログイン
- [ ] トークンリフレッシュ
- [ ] ログアウト

**src/store/authStore.ts:**
```typescript
import { create } from 'zustand'
import AsyncStorage from '@react-native-async-storage/async-storage'

interface AuthState {
  token: string | null
  user: UserProfile | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  loadToken: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  login: async (email, password) => {
    // API呼び出し
    // トークンを保存
    await AsyncStorage.setItem('token', token)
    set({ token, user })
  },
  logout: async () => {
    await AsyncStorage.removeItem('token')
    set({ token: null, user: null })
  },
  loadToken: async () => {
    const token = await AsyncStorage.getItem('token')
    if (token) {
      // トークンの検証
      // ユーザー情報の取得
      set({ token, user })
    }
  },
}))
```

#### 3-4. 基本画面の実装（3〜4週間）

**優先順位1: コア機能（2週間）**
- [ ] ダッシュボード
- [ ] 工事一覧
- [ ] 工事詳細
- [ ] 顧客一覧
- [ ] 顧客詳細
- [ ] 物件一覧
- [ ] 物件詳細

**優先順位2: 報告機能（1週間）**
- [ ] 報告一覧
- [ ] 報告詳細
- [ ] 報告作成（フォーム）
- [ ] 報告編集

**優先順位3: 写真・書類機能（1週間）**
- [ ] 写真台帳
- [ ] カメラ撮影
- [ ] 写真アップロード
- [ ] 書類一覧
- [ ] ファイルアップロード

#### 3-5. オフライン対応（1週間）

- [ ] React Query のキャッシュ設定
- [ ] オフライン時の挙動
- [ ] 同期キューの実装

**必要なパッケージ:**
```bash
npm install @tanstack/react-query-persist-client
npm install react-native-netinfo
```

#### 3-6. プッシュ通知（1週間）

- [ ] Firebase Cloud Messaging の設定
- [ ] 通知権限の取得
- [ ] 通知の表示
- [ ] 通知からの画面遷移

**必要なパッケージ:**
```bash
npm install @react-native-firebase/app @react-native-firebase/messaging
# または Expo の場合
expo install expo-notifications
```

### フェーズ4: テスト・最適化（2〜3週間）

#### 4-1. ユニットテスト（1週間）
- [ ] コンポーネントテスト（React Native Testing Library）
- [ ] カスタムフックテスト
- [ ] ユーティリティ関数テスト

#### 4-2. E2Eテスト（1週間）
- [ ] Detoxのセットアップ
- [ ] 主要フローのE2Eテスト作成

#### 4-3. パフォーマンス最適化（1週間）
- [ ] リスト最適化（FlatList）
- [ ] 画像最適化
- [ ] バンドルサイズ削減
- [ ] 起動時間の最適化

### フェーズ5: リリース準備（2週間）

#### 5-1. App Store準備（iOS）
- [ ] Apple Developer アカウント登録
- [ ] App Store Connect セットアップ
- [ ] アプリアイコン・スクリーンショット作成
- [ ] プライバシーポリシー作成
- [ ] TestFlight ベータテスト

#### 5-2. Google Play準備（Android）
- [ ] Google Play Console アカウント登録
- [ ] ストアリスティング作成
- [ ] 署名鍵の作成
- [ ] Internal Testing

#### 5-3. CI/CD構築
- [ ] GitHub Actions / Bitrise セットアップ
- [ ] 自動ビルド・デプロイ
- [ ] 自動テスト実行

---

## 詳細手順

### Step 1: モノレポ化

#### 1-1. pnpm workspaces のセットアップ

**ルートディレクトリでの作業:**

```bash
cd /path/to/tanizawa-pf2

# pnpm のインストール（未インストールの場合）
npm install -g pnpm

# pnpm-workspace.yaml の作成
cat > pnpm-workspace.yaml << 'EOF'
packages:
  - 'packages/*'
EOF

# ルート package.json の作成
cat > package.json << 'EOF'
{
  "name": "tanizawa-construction-system",
  "version": "1.0.0",
  "private": true,
  "workspaces": [
    "packages/*"
  ],
  "scripts": {
    "dev": "pnpm --parallel run dev",
    "build": "pnpm --recursive run build",
    "test": "pnpm --recursive run test"
  },
  "devDependencies": {
    "typescript": "^5.9.3"
  }
}
EOF

# ディレクトリ構造の作成
mkdir -p packages
mv web packages/api  # webをapiにリネーム
```

#### 1-2. 既存プロジェクトの移行

```bash
# packages/api の package.json を更新
cd packages/api
```

**packages/api/package.json:**
```json
{
  "name": "@tanizawa/api",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev -p 3001",
    "build": "next build",
    "start": "next start",
    "test": "jest"
  },
  "dependencies": {
    "@tanizawa/shared": "workspace:*",
    // ... 既存の依存関係
  }
}
```

### Step 2: 共通パッケージの作成

```bash
cd /path/to/tanizawa-pf2/packages
mkdir -p shared/src
cd shared

# package.json の作成
cat > package.json << 'EOF'
{
  "name": "@tanizawa/shared",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "devDependencies": {
    "typescript": "^5.9.3"
  }
}
EOF

# tsconfig.json の作成
cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "declaration": true,
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
EOF
```

**src/index.ts を作成:**
```typescript
// 型定義のエクスポート
export * from './types'
export * from './utils'
export * from './constants'
export * from './api-client'
```

### Step 3: API バージョニング

```bash
cd packages/api

# v1 ディレクトリの作成
mkdir -p app/api/v1

# 既存のAPIルートを移動
mv app/api/constructions app/api/v1/
mv app/api/customers app/api/v1/
mv app/api/properties app/api/v1/
mv app/api/reports app/api/v1/
# ... 他のAPIルートも同様に移動

# 認証APIの作成
mkdir -p app/api/v1/auth
```

**app/api/v1/auth/login/route.ts:**
```typescript
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // ユーザー検索
    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        employee: {
          include: { department: true }
        }
      }
    })

    if (!user || !user.passwordHash) {
      return NextResponse.json(
        { success: false, error: { code: 'INVALID_CREDENTIALS', message: 'メールアドレスまたはパスワードが正しくありません' } },
        { status: 401 }
      )
    }

    // パスワード検証
    const isValid = await bcrypt.compare(password, user.passwordHash)
    if (!isValid) {
      return NextResponse.json(
        { success: false, error: { code: 'INVALID_CREDENTIALS', message: 'メールアドレスまたはパスワードが正しくありません' } },
        { status: 401 }
      )
    }

    // JWTトークン生成
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    )

    const refreshToken = jwt.sign(
      { userId: user.id, type: 'refresh' },
      JWT_SECRET,
      { expiresIn: '30d' }
    )

    return NextResponse.json({
      success: true,
      data: {
        token,
        refreshToken,
        user: {
          id: user.id,
          email: user.email,
          employee: user.employee ? {
            name: user.employee.name,
            department: user.employee.department?.name
          } : null
        }
      }
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { success: false, error: { code: 'INTERNAL_ERROR', message: 'ログインに失敗しました' } },
      { status: 500 }
    )
  }
}
```

**lib/auth-middleware.ts (認証ミドルウェア):**
```typescript
import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key'

export async function authMiddleware(request: NextRequest) {
  const authHeader = request.headers.get('authorization')

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return NextResponse.json(
      { success: false, error: { code: 'UNAUTHORIZED', message: '認証が必要です' } },
      { status: 401 }
    )
  }

  const token = authHeader.substring(7)

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; email: string }

    // リクエストにユーザー情報を追加（Next.js 15では別の方法が必要）
    return { userId: decoded.userId, email: decoded.email }
  } catch (error) {
    return NextResponse.json(
      { success: false, error: { code: 'INVALID_TOKEN', message: 'トークンが無効です' } },
      { status: 401 }
    )
  }
}
```

### Step 4: React Native プロジェクトの作成

```bash
cd /path/to/tanizawa-pf2/packages

# Expo での作成（推奨）
npx create-expo-app mobile --template blank-typescript

cd mobile

# 必要なパッケージのインストール
npx expo install react-native-screens react-native-safe-area-context
npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
npm install @tanstack/react-query zustand
npm install axios @react-native-async-storage/async-storage
npm install react-native-paper
npm install @tanizawa/shared
```

**app.json の編集:**
```json
{
  "expo": {
    "name": "工事管理システム",
    "slug": "tanizawa-construction",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "ios": {
      "supportsTablet": true,
      "bundleIdentifier": "com.tanizawa.construction"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "package": "com.tanizawa.construction"
    },
    "web": {
      "favicon": "./assets/favicon.png"
    },
    "extra": {
      "apiUrl": "http://localhost:3001"
    }
  }
}
```

**src/api/client.ts:**
```typescript
import axios from 'axios'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Constants from 'expo-constants'

const API_BASE_URL = Constants.expoConfig?.extra?.apiUrl || 'http://localhost:3001'

export const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  timeout: 10000,
})

// リクエストインターセプター（トークン追加）
apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// レスポンスインターセプター（エラーハンドリング）
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // トークン期限切れ - ログアウト処理
      await AsyncStorage.removeItem('token')
      // ログイン画面へリダイレクト
    }
    return Promise.reject(error)
  }
)
```

**src/api/hooks/useConstructions.ts:**
```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '../client'
import type { Construction, CreateConstructionRequest } from '@tanizawa/shared'

export function useConstructions() {
  return useQuery({
    queryKey: ['constructions'],
    queryFn: async () => {
      const { data } = await apiClient.get<{ success: true; data: Construction[] }>('/constructions')
      return data.data
    },
  })
}

export function useConstruction(id: string) {
  return useQuery({
    queryKey: ['constructions', id],
    queryFn: async () => {
      const { data } = await apiClient.get<{ success: true; data: Construction }>(`/constructions/${id}`)
      return data.data
    },
    enabled: !!id,
  })
}

export function useCreateConstruction() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (input: CreateConstructionRequest) => {
      const { data } = await apiClient.post<{ success: true; data: Construction }>('/constructions', input)
      return data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['constructions'] })
    },
  })
}
```

**App.tsx:**
```typescript
import { NavigationContainer } from '@react-navigation/native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PaperProvider } from 'react-native-paper'
import { RootNavigator } from './src/navigation/RootNavigator'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider>
        <NavigationContainer>
          <RootNavigator />
        </NavigationContainer>
      </PaperProvider>
    </QueryClientProvider>
  )
}
```

---

## 技術スタック

### バックエンド（packages/api）
- **フレームワーク:** Next.js 15.5.5
- **ORM:** Prisma 6.17.1
- **データベース:** MySQL 8.0
- **認証:** JWT (jsonwebtoken)
- **バリデーション:** Zod
- **ファイル処理:** Multer, Sharp
- **PDF生成:** Puppeteer
- **ジョブキュー:** BullMQ + Redis（オプション）

### モバイル（packages/mobile）
- **フレームワーク:** React Native (Expo推奨)
- **言語:** TypeScript
- **ナビゲーション:** React Navigation
- **状態管理:** Zustand + React Query
- **UIライブラリ:** React Native Paper
- **フォーム:** React Hook Form + Zod
- **HTTP:** Axios
- **ストレージ:** AsyncStorage
- **カメラ/画像:** expo-image-picker, expo-camera

### 共通（packages/shared）
- **言語:** TypeScript
- **ビルド:** tsc

### インフラ（オプション）
- **CI/CD:** GitHub Actions / Bitrise
- **ホスティング:** AWS / Vercel
- **ストレージ:** AWS S3 / Cloud Storage
- **通知:** Firebase Cloud Messaging

---

## 工数見積もり

### フェーズ別工数（人日）

| フェーズ | タスク | 工数 | 累計 |
|---------|-------|------|------|
| **フェーズ0** | 準備・環境構築 | 5日 | 5日 |
| **フェーズ1** | バックエンドAPI化 | 30日 | 35日 |
| └ 1-1 | API設計 | 5日 | - |
| └ 1-2 | APIリファクタリング | 10日 | - |
| └ 1-3 | 認証・認可 | 5日 | - |
| └ 1-4 | ファイルアップロード | 5日 | - |
| └ 1-5 | PDF生成最適化 | 3日 | - |
| └ 1-6 | APIテスト | 2日 | - |
| **フェーズ2** | 共通パッケージ | 10日 | 45日 |
| **フェーズ3** | React Native開発 | 40日 | 85日 |
| └ 3-1 | セットアップ | 2日 | - |
| └ 3-2 | プロジェクト構造 | 5日 | - |
| └ 3-3 | 認証フロー | 5日 | - |
| └ 3-4 | 基本画面実装 | 20日 | - |
| └ 3-5 | オフライン対応 | 5日 | - |
| └ 3-6 | プッシュ通知 | 3日 | - |
| **フェーズ4** | テスト・最適化 | 15日 | 100日 |
| **フェーズ5** | リリース準備 | 10日 | 110日 |
| **合計** | | **110日** | - |

### 人員配置案

**最小構成（1名）:**
- 期間: 約5〜6ヶ月（110営業日）

**推奨構成（2名）:**
- バックエンド担当: 1名（フェーズ1-2を担当）
- フロントエンド担当: 1名（フェーズ3-4を担当）
- 期間: 約3ヶ月

**理想構成（3名）:**
- バックエンド担当: 1名
- モバイル担当: 1名
- QA/DevOps担当: 1名（フェーズ4-5を担当）
- 期間: 約2.5ヶ月

---

## リスクと対策

### リスク1: API設計の変更が頻発
**影響:** スケジュール遅延、バグ増加
**対策:**
- フェーズ1開始前に詳細なAPI設計書を作成
- OpenAPI (Swagger) での仕様定義
- モックサーバーでの先行検証

### リスク2: React Native の学習コスト
**影響:** 開発速度の低下
**対策:**
- 小規模プロトタイプでの事前検証
- Expoの採用（開発体験の向上）
- UI ライブラリ（React Native Paper）の活用

### リスク3: 既存Web機能との互換性
**影響:** 機能の実装漏れ
**対策:**
- 機能一覧表の作成
- 優先順位付け（MVP定義）
- 段階的リリース

### リスク4: パフォーマンス問題
**影響:** ユーザー体験の低下
**対策:**
- 早期のパフォーマンステスト
- ページネーション・仮想スクロールの実装
- 画像最適化の徹底

### リスク5: ストア審査の遅延
**影響:** リリース日の遅延
**対策:**
- 審査ガイドラインの事前確認
- TestFlight/Internal Testingでの事前検証
- 余裕を持ったスケジュール設定（審査に2週間確保）

### リスク6: 既存Webアプリとの同時保守
**影響:** 保守コストの増加
**対策:**
- APIの共通化による実装の一元化
- 自動テストの充実
- CI/CDによる自動デプロイ

---

## チェックリスト

### フェーズ0完了条件
- [ ] モノレポ構造の構築完了
- [ ] pnpm workspaces の動作確認
- [ ] API設計書の作成完了
- [ ] 技術スタックの確定

### フェーズ1完了条件
- [ ] 全APIエンドポイントのv1化完了
- [ ] 認証APIの実装・テスト完了
- [ ] ファイルアップロードAPIの実装完了
- [ ] PDF生成APIの非同期化完了
- [ ] APIテストカバレッジ80%以上

### フェーズ2完了条件
- [ ] 共通型定義の作成完了
- [ ] APIクライアントの実装完了
- [ ] ユーティリティ関数の実装完了
- [ ] パッケージのビルド・公開確認

### フェーズ3完了条件
- [ ] React Nativeプロジェクトのセットアップ完了
- [ ] 認証フローの実装・テスト完了
- [ ] 全基本画面の実装完了
- [ ] オフライン対応の実装完了
- [ ] プッシュ通知の実装完了

### フェーズ4完了条件
- [ ] ユニットテストカバレッジ70%以上
- [ ] E2Eテストの主要フロー網羅
- [ ] パフォーマンステスト合格
- [ ] メモリリーク確認

### フェーズ5完了条件
- [ ] App Store Connect セットアップ完了
- [ ] Google Play Console セットアップ完了
- [ ] TestFlight ベータテスト完了
- [ ] ストア審査提出
- [ ] CI/CD パイプライン構築完了

---

**最終更新:** 2025-10-31
**バージョン:** 1.0.0
**想定期間:** 3〜6ヶ月（チーム構成により変動）
