# frontend

数独アプリの React SPA。Cloudflare Workers の静的アセットとして配信する(`cloudflare.config.ts`)。

## 技術スタック

| 用途                 | 採用                                                          |
| -------------------- | ------------------------------------------------------------- |
| 言語                 | TypeScript 7(`tsc` はネイティブ版)                            |
| UI                   | React 19 + React Compiler                                     |
| ビルド               | Vite 8 + `@cloudflare/vite-plugin` v2(デプロイは `cf deploy`) |
| ルーティング         | TanStack Router(ファイルベース、`src/routes/`)                |
| サーバー状態         | TanStack Query                                                |
| 画面の状態           | `useReducer` + 純粋な reducer(必要になったら Zustand)         |
| エラーハンドリング   | neverthrow(`Result` / `ResultAsync`)                          |
| API レスポンスの検証 | Valibot                                                       |
| UI コンポーネント    | react-aria-components                                         |
| スタイル             | Tailwind CSS v4 + tailwind-variants + tailwind-merge          |
| アイコン             | lucide-react                                                  |
| テスト               | Vitest + Testing Library + happy-dom、API モックは MSW        |
| lint / format        | oxlint(type-aware)/ oxfmt                                     |

## コマンド

`frontend/` で実行する(ルートからは `mise run <task>:front`)。

```sh
pnpm dev          # 開発サーバー(http://localhost:5173)
pnpm build        # 本番ビルド(.cloudflare/output に出力)
pnpm typecheck    # tsc -b
pnpm lint         # oxlint --type-aware
pnpm fmt          # oxfmt で整形(fmt:check で確認のみ)
pnpm test         # vitest run(test:watch で監視)
pnpm deploy       # cf deploy
```

変更後は `typecheck` / `lint` / `fmt:check` / `test` がすべて通ることを確認する。

## ディレクトリ構成

```
src/
├── main.tsx              # 起動処理(QueryClient と Router を用意)
├── router.tsx            # Router の生成と型登録
├── routes/               # TanStack Router のルート(routeTree.gen.ts は自動生成。手で編集しない)
├── features/<name>/      # 機能ごとのまとまり
│   ├── components/       # その機能専用のコンポーネント
│   ├── model/            # 型・reducer・ロジック(React に依存しない)
│   ├── api/              # queryOptions と API 呼び出し
│   └── index.ts          # 外部に公開する入口
├── components/ui/        # 汎用 UI 部品(react-aria-components + tv)
├── lib/                  # cn()、API クライアントなどの共通処理
├── mocks/                # MSW のハンドラ
├── styles/app.css        # Tailwind とデザイントークン
└── test/setup.ts         # Vitest のセットアップ
```

## コード規約

### 全般

- ファイル名は kebab-case(`sudoku-board.tsx`)。コンポーネント名は PascalCase。
- named export のみ。default export はルートファイルと `*.config.ts` だけ。
- import は `@/`(= `src/`)を使う。ただし同じ feature の中は相対パスで書く。
- 他の feature は `@/features/<name>` の `index.ts` 経由でだけ import する(深い import は lint エラー)。
- 型は `type` で定義する。`interface` はライブラリの型拡張(宣言マージ)のときだけ。
- `any` は禁止。外部から来た値は `unknown` として受け、Valibot で検証する。
- `enum` は使わない(`erasableSyntaxOnly` で型エラーになる)。文字列リテラルの union 型と `as const` を使う。
- `noUncheckedIndexedAccess` が有効。配列の要素は `T | undefined` として扱う。

### エラーハンドリング(neverthrow)

- 失敗しうる処理は例外を投げずに `Result` / `ResultAsync` を返す。エラーの型は `type` の判別 union で表す(例: `ApiError`, `BoardParseError`)。
- API 呼び出しは `@/lib/api` の `apiGet` などを使う。fetch・HTTP ステータス・JSON・スキーマ検証の失敗が `ApiError` の `Err` になる。
- TanStack Query の `queryFn` / `mutationFn` では `unwrapForQuery()` で `Err` を `ApiRequestError` に変換する。例外にするのはこの境界だけ。`useQuery` の `error` は `ApiRequestError` 型になる。
- reducer の中では `.match()` で分岐し、`Err` のときは state をそのまま返す。
- `_unsafeUnwrap()` / `_unsafeUnwrapErr()` はテストでだけ使う。

### React

- React Compiler が有効なので、`useMemo` / `useCallback` / `memo` は原則書かない。
- React のルール(描画中に副作用を起こさない、props や state を書き換えない)を守る。コンパイラはこれが守られている前提で最適化する。
- 画面の状態は feature の `model/` に reducer として書き、Vitest で単体テストする。
- サーバーのデータは TanStack Query で扱う。`queryOptions()` を feature の `api/` に置き、コンポーネントと route の loader の両方から使う。

### UI とスタイル

- UI 部品は react-aria-components を `components/ui/` で包んで使う。バリアントは `tv()`、render props の className は `composeRenderProps` で合成する。
- react-aria の状態は `tailwindcss-react-aria-components` の書き方(`pressed:` `hover:` `focus-visible:` `selected:` `disabled:` など)で指定する。
- 色は `styles/app.css` のデザイントークン(`bg-surface` `text-fg` `text-accent` `bg-danger-subtle` など)を使い、生の色(`zinc-500` など)は使わない。ダークモードは `<html class="dark">` で切り替える。
- クラスの結合は `cn()`(`@/lib/cn`)を使う。

### テスト

- テストは対象と同じディレクトリに `*.test.ts(x)` として置く。
- コンポーネントは role と accessible name で取得する(`getByRole`)。操作は `@testing-library/user-event`。
- API は MSW でモックする。既定のハンドラは `src/mocks/handlers.ts`、テストごとの差し替えは `server.use()`。モックのないリクエストはテスト失敗になる。

## デプロイ

`pnpm deploy`(`cf deploy`)でビルドしてデプロイする。Wrangler は Vite プラグイン v2 のビルド結果をデプロイできないので使わない。本番で `/api/*` を API の Worker に届ける設定(ルートまたは Service Binding)は未設定。
