import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "frontend",
    compatibilityDate: "2026-12-08",
    // entrypoint を書かない = 静的アセットだけを配信する Worker
    assets: {
      // SPA: 存在しないパスは index.html を返し、クライアント側のルーターに任せる
      notFoundHandling: "single-page-application",
    },
  },
});
