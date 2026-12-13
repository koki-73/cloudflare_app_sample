import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { createRootRouteWithContext, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

import { ApiStatus } from "@/features/health";

import type { RouterContext } from "../router";

const RootLayout = () => (
  <div className="flex min-h-dvh flex-col">
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold tracking-tight">
          Sudoku
        </Link>
        <ApiStatus />
      </div>
    </header>
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
      <Outlet />
    </main>
    {/* 開発時のみ表示される(本番ビルドでは何も描画しない) */}
    <ReactQueryDevtools buttonPosition="bottom-left" />
    <TanStackRouterDevtools position="bottom-right" />
  </div>
);

const NotFound = () => (
  <div className="flex flex-col items-center gap-4 py-16 text-center">
    <p className="text-lg font-semibold">ページが見つかりません</p>
    <Link to="/" className="text-accent underline">
      トップへ戻る
    </Link>
  </div>
);

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootLayout,
  notFoundComponent: NotFound,
});
