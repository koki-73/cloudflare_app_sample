import { useQuery } from "@tanstack/react-query";
import { tv } from "tailwind-variants";

import { healthQueryOptions } from "../api/health-query";

const dotStyles = tv({
  base: "size-2 rounded-full",
  variants: {
    status: {
      pending: "animate-pulse bg-fg-muted",
      success: "bg-success",
      error: "bg-danger",
    },
  },
});

const LABELS = {
  pending: "API: 確認中",
  success: "API: 接続OK",
  error: "API: 接続エラー",
} as const;

export const ApiStatus = () => {
  const { status, error } = useQuery(healthQueryOptions());

  return (
    <output
      title={error?.message}
      className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-fg-muted"
    >
      <span className={dotStyles({ status })} aria-hidden />
      {LABELS[status]}
    </output>
  );
};
