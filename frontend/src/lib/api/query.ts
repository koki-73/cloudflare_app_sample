import { QueryClient } from "@tanstack/react-query";
import type { ResultAsync } from "neverthrow";

import { ApiRequestError, type ApiError } from "./api-error";

declare module "@tanstack/react-query" {
  // TanStack Query の型拡張は interface の宣言マージでしか書けない
  // oxlint-disable-next-line typescript/consistent-type-definitions
  interface Register {
    defaultError: ApiRequestError;
  }
}

/**
 * neverthrow の Result を TanStack Query の queryFn 向けの Promise に変換する。
 * Err は ApiRequestError として投げる(例外にするのはこの境界だけ)。
 */
export const unwrapForQuery = async <T>(result: ResultAsync<T, ApiError>): Promise<T> => {
  const resolved = await result;
  if (resolved.isErr()) {
    throw new ApiRequestError(resolved.error);
  }
  return resolved.value;
};

const MAX_RETRIES = 2;

export const createQueryClient = (): QueryClient =>
  new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        // 通信エラーと 5xx だけ再試行する。4xx や形式エラーは再試行しても直らない
        retry: (failureCount, error) => {
          if (failureCount >= MAX_RETRIES) return false;
          const { apiError } = error;
          return (
            apiError.type === "network" || (apiError.type === "http" && apiError.status >= 500)
          );
        },
      },
    },
  });
