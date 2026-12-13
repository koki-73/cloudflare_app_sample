import type { BaseIssue } from "valibot";

/** API 呼び出しで起こりうる失敗。neverthrow の Err に入れて返す */
export type ApiError =
  | { readonly type: "network"; readonly cause: unknown }
  | { readonly type: "http"; readonly status: number; readonly statusText: string }
  | { readonly type: "parse"; readonly cause: unknown }
  | { readonly type: "validation"; readonly issues: readonly BaseIssue<unknown>[] };

export const describeApiError = (error: ApiError): string => {
  switch (error.type) {
    case "network":
      return "サーバーに接続できませんでした";
    case "http":
      return `サーバーがエラーを返しました (${error.status} ${error.statusText})`;
    case "parse":
      return "レスポンスを読み取れませんでした";
    case "validation":
      return "レスポンスの形式が想定と異なります";
  }
};

/**
 * TanStack Query の queryFn / mutationFn は失敗を例外で伝える必要があるため、
 * その境界でだけ ApiError をこの例外に包んで投げる。
 */
export class ApiRequestError extends Error {
  readonly apiError: ApiError;

  constructor(apiError: ApiError) {
    super(describeApiError(apiError));
    this.name = "ApiRequestError";
    this.apiError = apiError;
  }
}
