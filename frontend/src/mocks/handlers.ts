import { http, HttpResponse } from "msw";

/** 正常系の API モック。テストごとの差し替えは server.use() で行う */
export const handlers = [http.get("/api/health", () => HttpResponse.json({ message: "OK" }))];
