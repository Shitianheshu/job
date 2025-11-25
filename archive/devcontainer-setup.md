# DevContainer セットアップガイド

## 目的
明日10社の顧客にデモするための**見た目だけ動くプロトタイプ**を今日中（4-6時間）で完成させる。

## 前提条件
- VS Code がインストール済み
- Docker Desktop が起動中
- Dev Containers 拡張機能がインストール済み

---

## セットアップ手順

### 1. DevContainer起動

```bash
# VS Codeで現在のフォルダを開く
code /home/jun3001/work/environment/kenzo/tanizawa-pf2

# コマンドパレット (Ctrl+Shift+P)
# "Dev Containers: Reopen in Container" を選択

# DevContainerビルド開始（初回は3-5分）
```

### 2. 環境確認

DevContainerが起動したら、ターミナルで確認：

```bash
# Node.jsバージョン確認
node -v
# Expected: v20.x.x

# npmバージョン確認
npm -v
# Expected: 10.x.x

# 現在のディレクトリ確認
pwd
# Expected: /src
```

### 3. プロジェクト構造確認

```bash
ls -la
# Expected:
# .devcontainer/
# analyze-andpad/
# analyze-anyone/
# docs/
```

---

## 開発開始

### Next.jsプロジェクト作成場所

```bash
# webフォルダを作成してNext.jsプロジェクトをセットアップ
mkdir -p web
cd web
```

---

## トラブルシューティング

### DevContainerがビルドできない
```bash
# Dockerコンテナをクリーンアップ
docker system prune -a

# VS Codeを再起動
```

### ポートが開けない
```bash
# .devcontainer/docker-compose.yml を確認
# portsセクションでポート3000が公開されているか確認
```

### 権限エラー
```bash
# コンテナ内でユーザー権限確認
whoami
# Expected: vscode または jun3001

# 必要に応じてsudoを使用
sudo chown -R vscode:vscode /workspace
```

---

## 次のステップ

1. このドキュメントを確認
2. `docs/development-tasks.md` を開く
3. `docs/ai-agent-prompt.md` の内容をClaude Codeに貼り付けて開発開始

---

## 重要な注意事項

### YOLOモード = 爆速開発
- 完璧なコードは不要
- テストは後回し
- エラーハンドリング最小限
- 動けばOK

### 明日のデモで見せるもの
1. ダッシュボード（数値・グラフ）
2. 顧客一覧
3. 見積作成画面（Excel風）
4. ガントチャート
5. 工事一覧
6. 写真管理画面

### バックエンドは不要
- 全てフロントエンドのみ
- データはモック・ハードコード
- APIコール不要
- 認証も不要（デモ用）

---

## 完成目標時刻

**本日中（開始から4-5時間後）**

- セットアップ: 30分
- 開発: 3.5-4.5時間
- 最終確認: 30分

---

## 成果物

### 最終成果物
- ローカルで動作する10パターンのUIデモ
- デモ用URL（http://localhost:3001）
- 顧客に見せる準備完了

### リポジトリ構成
```
/src/
├── web/                    # Next.jsプロジェクト
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── public/
├── docs/                   # ドキュメント
└── .devcontainer/         # DevContainer設定
```

---

## 更新履歴
- 2025-10-09: 初版作成（緊急プロトタイプ開発用）
