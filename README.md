# TechShare

エンジニア向けの技術記事投稿・共有Webアプリケーションです。
Markdown記法での記事作成・リアルタイムプレビュー、キーワード検索、簡易認証による投稿・編集・削除機能を実装しています。

## 公開URL

- **フロントエンド（Vercel）**: https://tech-share-app-eta.vercel.app/
- **バックエンドAPI（Render）**: https://onrender.com

## 主な機能

1. **記事一覧表示**: 登録済み記事のカード形式一覧表示
2. **記事詳細表示**: `react-markdown` を用いたMarkdown本文の整形表示
3. **記事検索**: カスタムフック（`useSearch`）によるタイトル・本文の部分一致リアルタイム検索（大文字・小文字区別なし）
4. **簡易認証**: Context API（`AuthContext`）によるログイン・ログアウト状態管理と画面表示切り替え
5. **記事投稿・編集・削除**: ログイン中ユーザーによる記事作成・編集（2分割リアルタイムプレビュー付き）、投稿者本人限定での編集・削除機能

## 使用技術

- **フロントエンド**: React, Vite, React Router, Tailwind CSS, react-markdown
- **バックエンド**: json-server
- **インフラ・デプロイ**: GitHub, Vercel, Render

## ローカル環境での起動手順

1. リポジトリをクローンして移動
   ```bash
   git clone https://github.com
   cd tech-share-app
   ```
2. パッケージのインストール
   ```bash
   npm install
   ```
3. 環境変数の設定（プロジェクト直下に `.env` を作成）
   ```env
   VITE_API_URL=http://localhost:3000
   ```
4. バックエンドサーバーの起動
   ```bash
   npm run server
   ```
5. フロントエンド開発サーバーの起動（別ターミナルで実行）
   ```bash
   npm run dev
   ```

## 要件定義メモ

- [docs/requirements.md](docs/requirements.md)
