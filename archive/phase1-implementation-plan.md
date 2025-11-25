# フェーズ1実装計画

## 実装状況

### 既存実装済み（demo4）
- ✅ 顧客管理（CRUD）
- ✅ 物件管理（CRUD）
- ✅ 工事管理（CRUD）
- ✅ 発注管理（Purchase）
- ✅ 請求・入金管理（Billing/Payment）
- ✅ ダッシュボード

### データベーススキーマ既存
- Organization (組織)
- Department (部署)
- Employee (従業員)
- Vendor (協力会社)
- Material (資材)
- ConstructionType (工事種別)
- Process (工程マスタ)
- Customer (顧客)
- Property (物件)
- Construction (工事)
- BudgetCategory (予算カテゴリ)
- BudgetItem (予算明細)
- Purchase (発注)
- Billing (請求)
- Payment (入金)

---

## 追加実装が必要な機能

### Phase 1-1: 基盤機能拡張（認証・権限）
**新規テーブル**
- User (ユーザー認証)
- Role (ロール)
- Permission (権限)
- File (添付ファイル汎用)
- Notification (通知)
- SystemSetting (システム設定)

**実装機能**
- ログイン画面（シンプル版）
- ユーザー管理UI
- ロール・権限管理UI
- 通知設定UI
- システム設定UI

---

### Phase 1-2: 顧客管理拡張
**新規テーブル**
- Event (顧客イベント)
- Promotion (販促情報)

**実装機能**
- イベント管理UI（CRUD）
- 販促情報管理UI
- 顧客詳細ページへの統合

---

### Phase 1-3: 施工管理拡張（工程・メンバー）
**新規テーブル**
- Milestone (マイルストーン)
- Schedule (工程)
- ScheduleDependency (工程依存関係)
- ConstructionMember (工事メンバー)

**実装機能**
- マイルストーン管理UI
- 工程表（ガントチャート風）
- 工程CRUD
- 工程依存関係管理
- メンバー割当UI

---

### Phase 1-4: 施工管理拡張（写真・資料）
**新規テーブル**
- Photo (写真)
- PhotoFolder (写真フォルダ)
- PhotoAlbum (写真台帳)
- Document (資料)
- DocumentFolder (資料フォルダ)

**実装機能**
- 写真管理UI（アップロード、フォルダ管理）
- 写真台帳UI
- 資料管理UI（アップロード、フォルダ管理）

---

### Phase 1-5: 報告・メモ
**新規テーブル**
- Report (報告)
- InternalMemo (社内メモ)

**実装機能**
- 報告管理UI（CRUD、カレンダー表示）
- 社内メモUI

---

### Phase 1-6: その他・補完
**新規テーブル**
- Template (テンプレート)
- ActivityLog (アクティビティログ)

**実装機能**
- マスタ管理統合UI
- テンプレート管理UI
- お問い合わせフォーム
- 帳票出力基盤
- ログ表示

---

## 実装順序

1. **Phase 1-1**: 基盤（認証はシンプルに、本格実装はフェーズ2以降）
2. **Phase 1-2**: 顧客管理拡張（イベント・販促）
3. **Phase 1-3**: 工程・メンバー管理
4. **Phase 1-4**: 写真・資料管理
5. **Phase 1-5**: 報告・メモ
6. **Phase 1-6**: その他機能の統合

---

## 技術スタック
- Next.js 15 (App Router)
- TypeScript
- Prisma (ORM)
- MySQL 8.0
- TailwindCSS
- shadcn/ui (予定)

---

## 注意事項
- 認証機能は簡易版（本格的なJWT/OAuth等はフェーズ2）
- 地図表示は外部API利用（Google Maps or Leaflet）
- ファイルアップロードはローカルストレージ（S3等はフェーズ2）
- 帳票出力はPDF生成ライブラリ利用
- インポート/エクスポートはCSV形式
