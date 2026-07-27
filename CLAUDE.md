# CLAUDE.md

このファイルは、Claude Code がこのリポジトリで作業する際のガイドです。

## プロジェクト概要

- kakeibo-app は、レシートを撮影した画像を Claude API で解析し、個人の家計簿記録を自動化する Web アプリケーション。
- 想定ユーザー: 個人(単一ユーザーでの利用を想定。マルチユーザー対応は現時点でスコープ外)。
- Claude API の用途: レシート画像から店舗名・日付・品目・金額などの情報を読み取り、家計簿データとして構造化する。
- GitHub リポジトリ: https://github.com/t-ozawa-free/claude_code_kakeibo-app.git
- TODO: 開発が進んだら、対応するレシートの種類や、カテゴリ自動分類などの追加機能があれば追記する。

## セットアップ・実行コマンド

- パッケージマネージャ: npm
- Node.js: v24系で動作確認済み(Node.jsのバージョン固定は特に行っていない)。
- 初回セットアップ:
  ```
  cd backend && npm install
  cd ../frontend && npm install
  ```
- 開発時の起動(別ターミナルで両方起動する):
  ```
  cd backend && npm run dev    # APIサーバー。既定ポート3001
  cd frontend && npm run dev   # Vite開発サーバー。既定ポート5173
  ```
  - フロントエンドの `/api` へのリクエストは `frontend/vite.config.js` の proxy 設定により backend(3001番)へ転送される。
  - backend はプロジェクトルートの `.env`(`ANTHROPIC_API_KEY`)を起動時に読み込む。
- フロントエンドのビルド: `cd frontend && npm run build`
- テスト: 現時点では自動テストは未整備。TODO: 開発が進んだらテストコマンドを追記する。

## コーディング規約

- 言語: JavaScript(TypeScript は使用しない)。
- Lint: ESLint を使用する。具体的なルール設定は導入後に追記する。
- コメント: 日本語で記述する。自明なコードにはコメントを書かず、意図や理由(なぜそうしたか)が非自明な箇所にのみ書く。
- TODO: 命名規則やフォーマッタ(Prettier 等)の使用有無は、開発が進んだら追記する。

## ディレクトリ構成の意図

```
kakeibo-app/
├── frontend/                    # React(Vite)製フロントエンド
│   └── src/
│       ├── components/          # UploadForm / ItemList / CategoryPieChart / MonthlyBarChart
│       ├── api.js                # バックエンドAPI呼び出しのラッパー
│       ├── chartSetup.js          # Chart.jsのコンポーネント登録
│       └── App.jsx                # タブ切り替え(アップロード/一覧/集計)
├── backend/                     # Node.js(Express)製APIサーバー
│   ├── src/
│   │   ├── routes/               # receipts(登録) / items(一覧) / summary(集計)
│   │   ├── claude.js              # Claude Vision + 構造化出力によるレシート解析
│   │   ├── db.js                  # lowdb(JSONファイルDB)の初期化
│   │   └── index.js               # Expressアプリのエントリポイント
│   └── data/                    # lowdbのJSONファイル置き場(Git管理外)
├── .env                        # Claude APIキー(ANTHROPIC_API_KEY。Git管理外)
├── .gitignore
└── CLAUDE.md
```

- データベースは lowdb(JSONファイルベース)を採用。個人・単一ユーザー規模で手軽に動かすことを優先した。
  - 当初 SQLite(better-sqlite3)を検討したが、Windows環境でネイティブビルド(Visual Studio Build Tools)が必要になり、環境によってインストールに失敗するため、純JS実装の lowdb に変更した。
- Claude APIのモデルは `claude-haiku-4-5` を使用(Vision入力 + `output_config.format` による構造化JSON出力)。
- TODO: データ量が増えてlowdbで性能上の問題が出た場合は、SQLite等への移行を検討する。

## 触ってはいけないもの

- `.env`: Claude API キーを含む。絶対にコミット・出力・ログ・チャット上での共有をしない。内容の読み上げや貼り付けも行わない。
- `backend/data/` 配下の DB ファイル: 個人の家計データを含むため、Git 管理対象に含めない。
- Git への push: プロジェクトの内容を変更・追加した場合は、必ずユーザーに内容を確認してから push すること。無断で push しない。

## 詳細ルールへのポインタ

TODO: 開発が進んだら、詳細な設計ドキュメント等があればここにリンクを追記する。
