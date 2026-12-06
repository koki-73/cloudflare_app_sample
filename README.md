# cloudflare-app-sample

Cloudflare Workers 上で動作する Rust / Axum の API サンプルです。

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

http://localhost:8787/ にアクセスしてください。
ソースの保存時に自動で再ビルドされます。終了は `Ctrl+C` です。

## その他の操作

利用できるタスクは次のコマンドで確認できます。

```sh
mise tasks ls
```

各タスクの定義は [mise.toml](mise.toml) を参照してください。
