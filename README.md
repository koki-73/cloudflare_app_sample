# cloudflare-app-sample

Cloudflare Workers 上で動作する数独アプリのサンプルです。
API は Rust / Axum(`api/`)、フロントエンドは React の SPA(`frontend/`)です。

## 開発環境

[mise](https://mise.jdx.dev/) と、Rust のビルドに必要な環境を用意してください。
macOS では Xcode Command Line Tools が必要です。

ツールのバージョンと操作タスクは [mise.toml](mise.toml) で管理しています。
Docker はローカル開発に必須ではありません。

## ローカル起動

プロジェクトルートで実行します。

```sh
mise trust
mise install
mise run setup
mise run dev
```

API とフロントエンドが同時に起動します。

- フロントエンド: http://localhost:5173/
- API: http://localhost:8787/api/

フロントエンドからの `/api` へのリクエストは、開発サーバーが API へ転送します。
ソースの保存時に自動で再ビルドされます。終了は `Ctrl+C` です。

片方だけ起動する場合は `mise run dev:api` または `mise run dev:front` を使います。

## その他の操作

利用できるタスクは次のコマンドで確認できます。

```sh
mise tasks ls
```

各タスクの定義は [mise.toml](mise.toml) を参照してください。

`mise run setup` で Git フック(lefthook)も有効になり、コミット時にステージしたファイルが整形・lint されます。

フロントエンドの技術スタックと規約は [frontend/CLAUDE.md](frontend/CLAUDE.md) にまとめています。
