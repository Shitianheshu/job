# 🚀 クイックスタートガイド

## これから行うこと

**1社の顧客に対して、10種類の異なるUIデモを明日見せるため、今日中（4-6時間）でプロトタイプを完成させる。**

---

## ステップ1: DevContainerを起動する（5分）

### VS Codeで開く

```bash
# 現在のフォルダをVS Codeで開く
code /home/jun3001/work/environment/kenzo/tanizawa-pf2
```

### DevContainerで再起動

```
1. コマンドパレットを開く
   - Windows/Linux: Ctrl+Shift+P
   - Mac: Cmd+Shift+P

2. "Dev Containers: Reopen in Container" を選択

3. 初回は3-5分かかります（コンテナビルド）

4. 完了したら、ターミナルが表示されます
```

### 環境確認

DevContainerが起動したら、ターミナルで確認：

```bash
# Node.jsバージョン
node -v
# Expected: v20.x.x

# 現在のディレクトリ
pwd
# Expected: /src

# ファイル一覧
ls -la
# Expected: .devcontainer/ analyze-* docs/ など
```

✅ 全て確認できたら次へ

---

## ステップ2: AI開発エージェントに指示する（1分）

### Claude Code に以下のファイルの内容を貼り付け

```
docs/ai-agent-prompt.md
```

このファイルを開いて、全内容をコピー。

### Claude Code（DevContainer内）で新しいチャットを開始

```
1. Claude Code のチャットを開く

2. コピーした内容を貼り付け

3. Enterを押して送信

4. AI開発エージェントが開発を開始します
```

---

## ステップ3: 開発を見守る（4-5時間）

AI開発エージェント（Claude Code）が以下を自動で行います：

### 自動実行される内容

1. **Next.jsプロジェクト作成**（30分）
   - `npx create-next-app@latest web`
   - Shadcn/ui セットアップ
   - ライブラリインストール

2. **共通データ作成**（10分）
   - `lib/mock-data.ts` 作成
   - ダミーデータ投入

3. **トップページ作成**（20分）
   - 10デモへのリンク一覧

4. **10パターンのデモ作成**（3-4時間）
   - Demo 1: ダッシュボード重視型（60分）
   - Demo 2-10: 各20-40分

### あなたがすること

- **見守る**: AI が作業している様子を確認
- **質問に答える**: AI が質問してきたら回答
- **確認**: 各デモが完成したら動作確認
- **フィードバック**: 気になる点があれば指摘

---

## ステップ4: 動作確認（30分）

### 開発サーバーを起動

```bash
cd /src/web
npm run dev
```

### ブラウザで確認

```
http://localhost:3000
```

### チェックリスト

- [ ] トップページに10個のデモリンクが表示される
- [ ] 各デモリンクをクリックして画面遷移できる
- [ ] Demo 1-10 全てが表示される
- [ ] 顧客一覧、見積、工事管理が各デモで表示される
- [ ] エラーが表示されていない

---

## ステップ5: デモ準備（10分）

### デモ用URLリスト作成

```markdown
# 明日のデモURL（ローカル）

## 開発サーバー起動コマンド
cd /src/web
npm run dev

## トップページ
http://localhost:3000

## 各デモ
1. ダッシュボード重視型: http://localhost:3000/demo1
2. Excel風操作型: http://localhost:3000/demo2
3. ビジュアル重視型: http://localhost:3000/demo3
4. データテーブル型: http://localhost:3000/demo4
5. ガントチャート中心型: http://localhost:3000/demo5
6. モバイルファースト型: http://localhost:3000/demo6
7. ミニマリスト型: http://localhost:3000/demo7
8. リッチUI型: http://localhost:3000/demo8
9. レガシー風型: http://localhost:3000/demo9
10. オールインワン型: http://localhost:3000/demo10
```

このリストをメモ帳に保存。

### デモシナリオ確認

```
1. トップページを表示
   「10種類のUIバリエーションをご用意しました」

2. Demo 1から順番に見せる
   - 各デモ2-3分
   - 操作しながら説明
   - 顧客の反応を観察

3. 印象に残ったデモを聞く
   「どのパターンが一番使いやすそうでしたか?」
   「Top3を教えてください」

4. フィードバック収集
   - 良かった点
   - 改善してほしい点
   - 追加してほしい機能
```

---

## トラブルシューティング

### DevContainerが起動しない

```bash
# Dockerコンテナをクリーンアップ
docker system prune -a

# VS Codeを再起動
```

### npm installでエラー

```bash
# キャッシュクリア
npm cache clean --force

# node_modulesを削除して再インストール
rm -rf node_modules package-lock.json
npm install
```

### ビルドエラー

```typescript
// next.config.js を編集
module.exports = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
}
```

### ビルドエラー

```bash
# ローカルビルド確認
npm run build

# エラーがあれば修正
```

---

## 成功チェックリスト

### 今日中に完了すべきこと

- [ ] DevContainer起動成功
- [ ] AI開発エージェントに指示
- [ ] 10個のデモ全て完成
- [ ] ローカルで動作確認完了
- [ ] 全デモ画面遷移確認
- [ ] デモ手順メモ作成

### 明日のデモで確認すること

- [ ] 顧客の好きなパターンTop3
- [ ] 嫌いなパターン
- [ ] 追加してほしい機能
- [ ] 次のステップの合意

---

## 次のステップ（明日以降）

### デモ後
1. フィードバックを整理
2. 選ばれたパターンをベースに本格開発開始
3. 6ヶ月開発計画に従って実装

### 本格開発
- `docs/6-month-plan.md` を参照
- Phase 1（0-3ヶ月）: 基盤構築 + MVP
- Phase 2（3-6ヶ月）: 機能拡張 + サービス分離

---

## 重要な心構え

### 今日のプロトタイプ開発

```
✅ YOLOモード
- 見た目重視
- 動けばOK
- 完璧主義捨てる
- 時間厳守

❌ 避けるべき
- テスト書く
- リファクタリング
- 型安全性にこだわる
- パフォーマンス最適化
```

### 明日のデモ

```
目的: 顧客の反応を見る
手段: 10パターンを見せる
結果: 好きなパターンを選んでもらう
```

---

## サポート

### 質問があれば

1. `docs/` フォルダ内のドキュメントを確認
2. Claude Code に質問
3. ChatGPT/Claude で検索

### 困ったら

- 詰まったら次のタスクへ
- 完璧を求めない
- 時間を守る

---

## 🎉 頑張ってください！

**明日のデモ成功を祈ります！🚀**

準備が整ったら、DevContainerを起動して、
`docs/ai-agent-prompt.md` の内容を Claude Code に貼り付けてください。

AI開発エージェントが全て自動で進めてくれます。
