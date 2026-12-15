import { composeRenderProps } from "react-aria-components";
import { twMerge } from "tailwind-merge";
import { cx, type CnOptions } from "tailwind-variants";

/** クラス名を結合し、Tailwind のクラスの衝突を後勝ちで解決する */
export const cn = (...inputs: CnOptions): string => twMerge(cx(...inputs));

/**
 * react-aria-components の className(文字列 or render props 関数)に Tailwind のクラスを合成する。
 * tv() を使わない軽いラッパーで使う。
 */
export const composeTailwindRenderProps = <T>(
  className: string | ((renderProps: T) => string) | undefined,
  tw: string,
): string | ((renderProps: T) => string) =>
  composeRenderProps(className, (resolved) => twMerge(tw, resolved));
