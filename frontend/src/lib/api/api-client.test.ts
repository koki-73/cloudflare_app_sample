import { http, HttpResponse } from "msw";
import * as v from "valibot";
import { describe, expect, it } from "vitest";

import { server } from "@/mocks/node";

import { apiGet } from "./api-client";
import { ApiRequestError } from "./api-error";
import { unwrapForQuery } from "./query";

const schema = v.object({ message: v.string() });

describe("apiGet", () => {
  it("レスポンスを検証して Ok で返す", async () => {
    const result = await apiGet("/health", schema);

    expect(result._unsafeUnwrap()).toEqual({ message: "OK" });
  });

  it("HTTP エラーは http の Err になる", async () => {
    server.use(http.get("/api/health", () => new HttpResponse(null, { status: 503 })));

    const result = await apiGet("/health", schema);

    expect(result._unsafeUnwrapErr()).toMatchObject({ type: "http", status: 503 });
  });

  it("形式が違うレスポンスは validation の Err になる", async () => {
    server.use(http.get("/api/health", () => HttpResponse.json({ message: 1 })));

    const result = await apiGet("/health", schema);

    expect(result._unsafeUnwrapErr().type).toBe("validation");
  });

  it("通信できなければ network の Err になる", async () => {
    server.use(http.get("/api/health", () => HttpResponse.error()));

    const result = await apiGet("/health", schema);

    expect(result._unsafeUnwrapErr().type).toBe("network");
  });
});

describe("unwrapForQuery", () => {
  it("Err を ApiRequestError として投げる", async () => {
    server.use(http.get("/api/health", () => new HttpResponse(null, { status: 500 })));

    await expect(unwrapForQuery(apiGet("/health", schema))).rejects.toBeInstanceOf(ApiRequestError);
  });
});
