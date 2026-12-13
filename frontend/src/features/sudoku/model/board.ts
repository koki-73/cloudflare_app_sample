import { err, ok, type Result } from "neverthrow";

export const BOARD_SIZE = 9;
export const BOX_SIZE = 3;
export const CELL_COUNT = BOARD_SIZE * BOARD_SIZE;

export const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const;
export type Digit = (typeof DIGITS)[number];

export type Cell = {
  readonly value: Digit | null;
  /** 問題として最初から埋まっているマス(書き換え不可) */
  readonly given: boolean;
};

/** 81 マスを行優先で並べた盤面。index = row * 9 + col */
export type Board = readonly Cell[];

export type Position = {
  readonly row: number;
  readonly col: number;
};

export const toIndex = ({ row, col }: Position): number => row * BOARD_SIZE + col;

export const toPosition = (index: number): Position => ({
  row: Math.floor(index / BOARD_SIZE),
  col: index % BOARD_SIZE,
});

export const boxOf = ({ row, col }: Position): number =>
  Math.floor(row / BOX_SIZE) * BOX_SIZE + Math.floor(col / BOX_SIZE);

export const isDigit = (value: number): value is Digit =>
  Number.isInteger(value) && value >= 1 && value <= 9;

const isInBoard = (index: number): boolean =>
  Number.isInteger(index) && index >= 0 && index < CELL_COUNT;

// ---------------------------------------------------------------------------
// 盤面の読み込み
// ---------------------------------------------------------------------------

export type BoardParseError =
  | { readonly type: "invalid-length"; readonly length: number }
  | { readonly type: "invalid-char"; readonly index: number; readonly char: string };

const EMPTY_CHARS = new Set(["0", "."]);

/**
 * 81 文字の文字列から盤面を作る。"1"〜"9" は問題のマス、"0" と "." は空きマス。
 * 空白と改行は無視する。
 */
export const parseBoard = (input: string): Result<Board, BoardParseError> => {
  const chars = input.replaceAll(/\s/g, "").split("");
  if (chars.length !== CELL_COUNT) {
    return err({ type: "invalid-length", length: chars.length });
  }

  const cells: Cell[] = [];
  for (const [index, char] of chars.entries()) {
    if (EMPTY_CHARS.has(char)) {
      cells.push({ value: null, given: false });
      continue;
    }
    const value = Number(char);
    if (!isDigit(value)) {
      return err({ type: "invalid-char", index, char });
    }
    cells.push({ value, given: true });
  }
  return ok(cells);
};

// ---------------------------------------------------------------------------
// 盤面の編集
// ---------------------------------------------------------------------------

export type BoardEditError =
  | { readonly type: "out-of-range"; readonly index: number }
  | { readonly type: "given-cell"; readonly index: number };

/** 指定したマスの値を変えた新しい盤面を返す。問題のマスは変えられない */
export const setCellValue = (
  board: Board,
  index: number,
  value: Digit | null,
): Result<Board, BoardEditError> => {
  const cell = isInBoard(index) ? board[index] : undefined;
  if (cell === undefined) {
    return err({ type: "out-of-range", index });
  }
  if (cell.given) {
    return err({ type: "given-cell", index });
  }
  return ok(board.with(index, { ...cell, value }));
};

// ---------------------------------------------------------------------------
// 盤面の判定
// ---------------------------------------------------------------------------

/** 2 つのマスが同じ行・列・ボックスのいずれかに属するか */
export const isPeer = (a: number, b: number): boolean => {
  if (a === b) return false;
  const pa = toPosition(a);
  const pb = toPosition(b);
  return pa.row === pb.row || pa.col === pb.col || boxOf(pa) === boxOf(pb);
};

/** 同じ行・列・ボックスに同じ数字があるマスの index の集合 */
export const findConflicts = (board: Board): ReadonlySet<number> => {
  const conflicts = new Set<number>();
  for (const [i, a] of board.entries()) {
    if (a.value === null) continue;
    for (let j = i + 1; j < board.length; j++) {
      if (board[j]?.value === a.value && isPeer(i, j)) {
        conflicts.add(i);
        conflicts.add(j);
      }
    }
  }
  return conflicts;
};

export const isSolved = (board: Board): boolean =>
  board.length === CELL_COUNT &&
  board.every((cell) => cell.value !== null) &&
  findConflicts(board).size === 0;
