import { queryOptions } from "@tanstack/react-query";
import * as v from "valibot";

import { apiGet, unwrapForQuery } from "@/lib/api";

export const healthSchema = v.object({
  message: v.string(),
});

export type Health = v.InferOutput<typeof healthSchema>;

export const healthQueryOptions = () =>
  queryOptions({
    queryKey: ["health"],
    queryFn: ({ signal }) => unwrapForQuery(apiGet("/health", healthSchema, { signal })),
    refetchInterval: 60_000,
  });
