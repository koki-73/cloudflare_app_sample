# cloudflare-app-sample

Cloudflare Workers Rust API (`workers-rs`) と React フロントエンドを同じリポジトリで開発するためのローカル構成です。

## 想定ディレクトリ構成

```text
.
├── api/
│   ├── Cargo.toml
│   ├── Dockerfile
│   ├── package.json
│   ├── src/
│   └── wrangler.toml
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   ├── pnpm-lock.yaml
│   ├── src/
│   └── vite.config.ts
└── compose.yml
```

## 方針

- `api` は `wrangler dev --local` で Cloudflare Workers をローカル起動します
- `frontend` は Vite 開発サーバーを起動します
- JavaScript パッケージマネージャーは `pnpm` に統一します
- Docker Compose で両方を同時起動します
- ソースコードはホストからマウントするため、保存するとすぐ反映されます

## 先に作っておくもの

### API

`api` ディレクトリ内で Workers Rust プロジェクトを作成します。

```bash
cargo generate cloudflare/workers-rs
```

この Docker 構成では `cargo-generate` も API コンテナへ入れてあるため、`docker compose run --rm api bash` で入ってからそのまま実行できます。

最低限、`wrangler.toml` の `main` は `build/worker/shim.mjs` を向く構成にします。

`wrangler` はグローバルインストールではなく、`api/package.json` の `devDependencies` に入れる想定です。

```bash
cd api
pnpm add -D wrangler
```

### Frontend

`frontend` ディレクトリ内で React アプリを作成します。Vite ベースがおすすめです。

```bash
pnpm create vite frontend --template react-ts
```

その後に TanStack Router / Query を追加します。

```bash
cd frontend
pnpm add @tanstack/react-query @tanstack/react-router
```

## 起動

```bash
docker compose up --build
```

起動後:

- Frontend: `http://localhost:3000`
- API: `http://localhost:8787`

初回は `api/` と `frontend/` に実プロジェクトを作ってから起動してください。空のままだと各開発サーバーは起動できません。
特に `api` 側は `wrangler` を `devDependencies` に入れた `package.json` が必要です。

## フロントエンドから API を叩くときの例

フロント側では `VITE_API_BASE_URL` を使って API のベース URL を参照します。

```ts
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
const response = await fetch(`${apiBaseUrl}/api/hello`);
```

## この構成のメリット

- Cloudflare Workers の Rust 開発に必要な Rust / wasm target / Node / Wrangler を `api` コンテナへ集約できる
- `wrangler` は API プロジェクトローカルの `devDependencies` で管理できる
- React 側は Node コンテナだけで独立して動く
- Pages へのデプロイを前提にしつつ、ローカルでは API とフロントを別サーバーとして扱える

## 補足

- 本番では `frontend` は Cloudflare Pages、`api` は Cloudflare Workers に個別デプロイする想定です
- ローカルで CORS を避けたい場合は、Vite の proxy で `/api` を `http://api:8787` に向ける運用も相性が良いです
- API をコンテナ内で `localhost` ではなく `0.0.0.0` で bind しているのは、ホストから `http://localhost:8787` でアクセスできるようにするためです
