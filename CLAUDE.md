# cloudflare-app-sample

数独アプリのサンプル。Cloudflare Workers 上で動く Rust (Axum) の API と、React の SPA で構成する。

## 構成

| ディレクトリ | 内容 | 詳細 |
| --- | --- | --- |
| `api/` | Rust / Axum の Workers API。ルートはすべて `/api` 配下 | — |
| `frontend/` | React SPA。API とは別の Worker の静的アセットとして配信する | [frontend/CLAUDE.md](frontend/CLAUDE.md) |

- pnpm workspace で `api` と `frontend` をまとめている。lockfile はルートの `pnpm-lock.yaml` の 1 つだけ。
- ツールのバージョンは `mise.toml` で固定する。Node / pnpm / Rust / lefthook を個別に入れない。
- `mise.lock` にツールのダウンロード URL とチェックサムを記録している(Rust と `cargo:` のツールはバージョンのみ)。`mise.toml` のツールを変えたら `mise lock` で更新し、一緒にコミットする。

## よく使うコマンド

すべてリポジトリのルートで実行する。

```sh
mise run setup        # 依存のインストールと Git フックの有効化
mise run dev          # API (:8787) とフロント (:5173) を同時に起動
mise run test         # すべてのテスト(test:api / test:front)
mise run lint         # すべての lint(lint:api / lint:front)
mise run fmt          # すべての format(fmt:api / fmt:front)
mise tasks ls         # タスク一覧
```

## 開発時の API 接続

フロントは常に同じ配信元の `/api/...` を呼ぶ。開発時は Vite の proxy が `/api` を API(既定は `http://localhost:8787`)へ転送する。転送先は環境変数 `API_PROXY_TARGET` で変えられる。

## Git フック / CI

- pre-commit(lefthook): ステージしたファイルだけに oxfmt・oxlint・rustfmt をかける。
- CI(`.github/workflows/ci.yml`): フロントは型チェック・lint・format チェック・テスト・ビルド、API は clippy とテスト。
- CI の actions はコミットハッシュで固定し、Dependabot が更新 PR を作る(公開から 7 日経ったリリースのみ)。mise 本体もバージョンを固定し、ツールは `mise install --locked` でチェックサムを検証する。
- API の既存コードはまだ rustfmt 済みではない。整形が済んだら CI に `cargo fmt --check` を追加する。
