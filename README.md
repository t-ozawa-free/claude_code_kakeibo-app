# レシート読み込み家計簿アプリ (kakeibo-app)

レシートを撮影した画像をアップロードするだけで、Claude API が内容を自動で読み取り、家計簿として記録・集計してくれる個人向け Web アプリです。

## 主な機能

- レシート画像をアップロードすると、Claude API(Vision)が店名・購入日・品目(商品名・金額)・合計金額を自動で読み取ります。
- 読み取った品目は「食費・日用品・外食・交通・娯楽・医療・衣類・その他」のカテゴリに自動分類されます。
- 登録した品目を一覧表示できます。
- カテゴリ別の円グラフ、月別の棒グラフで支出を集計・可視化できます(Chart.js)。
- レシート登録時に以下の検証を行い、警告を表示します。
  - 金額が負の値になっている場合の警告
  - 同一の店名・日付・合計金額のレシートが既に登録されている場合の重複警告

## 技術スタック

| 区分 | 内容 |
| --- | --- |
| フロントエンド | React (Vite)、Chart.js / react-chartjs-2 |
| バックエンド | Node.js、Express |
| データベース | lowdb(JSONファイルベースの軽量DB) |
| AI | Claude API(`claude-haiku-4-5`、Vision入力 + 構造化出力) |

## ディレクトリ構成

```
kakeibo-app/
├── frontend/            # React(Vite)製フロントエンド
│   └── src/
│       ├── components/   # UploadForm / ItemList / CategoryPieChart / MonthlyBarChart
│       ├── api.js         # バックエンドAPI呼び出しのラッパー
│       └── App.jsx         # タブ切り替え(アップロード/一覧/集計)
├── backend/             # Node.js(Express)製APIサーバー
│   ├── src/
│   │   ├── routes/        # receipts(登録) / items(一覧) / summary(集計)
│   │   ├── claude.js       # Claude Vision + 構造化出力によるレシート解析
│   │   ├── validation.js   # 負の金額・重複レシートの警告チェック
│   │   └── db.js            # lowdb(JSONファイルDB)の初期化
│   └── data/             # lowdbのJSONファイル置き場(Git管理外)
├── .env                 # Claude APIキー(ANTHROPIC_API_KEY。Git管理外)
└── CLAUDE.md            # Claude Codeでの開発時のガイド
```

## セットアップ

### 必要なもの

- Node.js(v24系で動作確認済み)
- Anthropic の APIキー(`ANTHROPIC_API_KEY`)

### 手順

1. リポジトリのルートに `.env` を作成し、APIキーを設定します。

   ```
   ANTHROPIC_API_KEY=sk-ant-xxxxxxxx
   ```

2. バックエンドとフロントエンド、それぞれの依存パッケージをインストールします。

   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. バックエンドとフロントエンドを、別々のターミナルで起動します。

   ```bash
   # ターミナル1
   cd backend
   npm run dev
   ```

   ```bash
   # ターミナル2
   cd frontend
   npm run dev
   ```

4. ブラウザで `http://localhost:5173` を開きます。
   (フロントエンドの `/api` へのリクエストは、Viteのproxy設定により自動でバックエンド `http://localhost:3001` に転送されます。)

## 使い方

1. 「アップロード」タブでレシート画像を選択し、「アップロードして解析」を押します。
2. Claude API が店名・日付・品目・カテゴリ・金額を読み取り、結果が表示されます。金額が負の値だったり、同じレシートが既に登録済みの場合は警告が表示されます。
3. 「一覧」タブで、これまでに登録した品目を確認できます。
4. 「集計」タブで、カテゴリ別の円グラフと月別の棒グラフを確認できます。

## 注意事項

- `.env` に設定する Claude API キーは、絶対に公開リポジトリにコミットしないでください(`.gitignore` で除外済みです)。
- データは `backend/data/` 配下にJSONファイルとして保存されます(Git管理外)。個人利用・単一ユーザーを想定した簡易的な構成です。
