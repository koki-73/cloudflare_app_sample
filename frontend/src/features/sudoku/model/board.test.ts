import { describe, expect, it } from "vitest";

import {
  CELL_COUNT,
  findConflicts,
  isPeer,
  isSolved,
  parseBoard,
  setCellValue,
  toIndex,
  type Board,
} from "./board";
import { SAMPLE_PUZZLE } from "./sample-puzzle";

const SOLVED = [
  "534678912",
  "672195348",
  "198342567",
  "859761423",
  "426853791",
  "713924856",
  "961537284",
  "287419635",
  "345286179",
].join("");

const parse = (input: string): Board => parseBoard(input)._unsafeUnwrap();

describe("parseBoard", () => {
  it("81 文字の問題を読み込み、数字を問題のマス・0 を空きマスにする", () => {
    const board = parse(SAMPLE_PUZZLE);

    expect(board).toHaveLength(CELL_COUNT);
    expect(board[0]).toEqual({ value: 5, given: true });
    expect(board[2]).toEqual({ value: null, given: false });
  });

  it("空白と改行は無視し、. も空きマスとして扱う", () => {
    const input = SAMPLE_PUZZLE.replaceAll("0", ".").replace(/(.{9})/g, "$1\n");

    expect(parseBoard(input).isOk()).toBe(true);
  });

  it("長さが 81 でなければ invalid-length を返す", () => {
    expect(parseBoard("123")._unsafeUnwrapErr()).toEqual({ type: "invalid-length", length: 3 });
  });

  it("数字以外の文字があれば invalid-char を返す", () => {
    const input = `x${SAMPLE_PUZZLE.slice(1)}`;

    expect(parseBoard(input)._unsafeUnwrapErr()).toEqual({
      type: "invalid-char",
      index: 0,
      char: "x",
    });
  });
});

describe("setCellValue", () => {
  const board = parse(SAMPLE_PUZZLE);

  it("空きマスに値を入れた新しい盤面を返し、元の盤面は変えない", () => {
    const next = setCellValue(board, 2, 4)._unsafeUnwrap();

    expect(next[2]).toEqual({ value: 4, given: false });
    expect(board[2]?.value).toBeNull();
  });

  it("問題のマスは書き換えられない", () => {
    expect(setCellValue(board, 0, 1)._unsafeUnwrapErr()).toEqual({ type: "given-cell", index: 0 });
  });

  it("範囲外の index はエラーになる", () => {
    expect(setCellValue(board, CELL_COUNT, 1)._unsafeUnwrapErr()).toEqual({
      type: "out-of-range",
      index: CELL_COUNT,
    });
  });
});

describe("isPeer", () => {
  it("同じ行・列・ボックスなら true", () => {
    const origin = toIndex({ row: 0, col: 0 });

    expect(isPeer(origin, toIndex({ row: 0, col: 8 }))).toBe(true);
    expect(isPeer(origin, toIndex({ row: 8, col: 0 }))).toBe(true);
    expect(isPeer(origin, toIndex({ row: 2, col: 2 }))).toBe(true);
    expect(isPeer(origin, toIndex({ row: 3, col: 3 }))).toBe(false);
    expect(isPeer(origin, origin)).toBe(false);
  });
});

describe("findConflicts / isSolved", () => {
  it("同じ行に同じ数字があると両方のマスが衝突になる", () => {
    // 1 行目の 3 列目(空きマス)に、同じ行にある 5 を入れる
    const board = setCellValue(parse(SAMPLE_PUZZLE), 2, 5)._unsafeUnwrap();

    expect(findConflicts(board)).toEqual(new Set([0, 2]));
  });

  it("問題そのものには衝突がない", () => {
    expect(findConflicts(parse(SAMPLE_PUZZLE)).size).toBe(0);
  });

  it("全マスが埋まり衝突がなければ解けている", () => {
    expect(isSolved(parse(SOLVED))).toBe(true);
    expect(isSolved(parse(SAMPLE_PUZZLE))).toBe(false);
  });
});
