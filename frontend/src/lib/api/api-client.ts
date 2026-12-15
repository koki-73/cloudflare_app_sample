import { errAsync, okAsync, ResultAsync } from "neverthrow";
import * as v from "valibot";

import type { ApiError } from "./api-error";

/** API はフロントと同じ配信元の /api 配下にある(開発時は Vite の proxy が転送する) */
const API_BASE_PATH = "/api";

type RequestOptions = {
  readonly signal?: AbortSignal;
};

const request = (path: `/${string}`, init: RequestInit): ResultAsync<unknown, ApiError> =>
  ResultAsync.fromPromise(fetch(`${API_BASE_PATH}${path}`, init), (cause): ApiError => ({
    type: "network",
    cause,
  })).andThen((response) =>
    response.ok
      ? ResultAsync.fromPromise(response.json() as Promise<unknown>, (cause): ApiError => ({
          type: "parse",
          cause,
        }))
      : errAsync<never, ApiError>({
          type: "http",
          status: response.status,
          statusText: response.statusText,
        }),
  );

const validate = <TSchema extends v.GenericSchema>(
  schema: TSchema,
  data: unknown,
): ResultAsync<v.InferOutput<TSchema>, ApiError> => {
  const parsed = v.safeParse(schema, data);
  return parsed.success
    ? okAsync(parsed.output)
    : errAsync({ type: "validation", issues: parsed.issues });
};

/** GET してレスポンスを schema で検証する。失敗は例外ではなく Err で返す */
export const apiGet = <TSchema extends v.GenericSchema>(
  path: `/${string}`,
  schema: TSchema,
  options: RequestOptions = {},
): ResultAsync<v.InferOutput<TSchema>, ApiError> =>
  request(path, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal: options.signal ?? null,
  }).andThen((data) => validate(schema, data));
