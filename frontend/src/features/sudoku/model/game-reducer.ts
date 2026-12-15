import { BOARD_SIZE, CELL_COUNT, setCellValue, toIndex, toPosition } from "./board";
import type { Board, Digit } from "./board";

export type Direction = "up" | "down" | "left" | "right";

export type GameState = {
  readonly board: Board;
  /** 選択中のマスの index。未選択なら null */
  readonly selected: number | null;
  readonly past: readonly Board[];
  readonly future: readonly Board[];
};

export type GameAction =
  | { readonly type: "select"; readonly index: number }
  | { readonly type: "move"; readonly direction: Direction }
  | { readonly type: "input"; readonly value: Digit }
  | { readonly type: "erase" }
  | { readonly type: "undo" }
  | { readonly type: "redo" }
  | { readonly type: "reset"; readonly board: Board };

export const createInitialState = (board: Board): GameState => ({
  board,
  selected: null,
  past: [],
  future: [],
});

const wrap = (value: number): number => (value + BOARD_SIZE) % BOARD_SIZE;

const moveSelection = (selected: number | null, direction: Direction): number => {
  if (selected === null) return 0;
  const { row, col } = toPosition(selected);
  switch (direction) {
    case "up":
      return toIndex({ row: wrap(row - 1), col });
    case "down":
      return toIndex({ row: wrap(row + 1), col });
    case "left":
      return toIndex({ row, col: wrap(col - 1) });
    case "right":
      return toIndex({ row, col: wrap(col + 1) });
  }
};

/** 選択中のマスを書き換え、変化があれば履歴に積む。書き換えられない場合は state をそのまま返す */
const editSelected = (state: GameState, value: Digit | null): GameState => {
  const index = state.selected;
  if (index === null || state.board[index]?.value === value) return state;
  return setCellValue(state.board, index, value).match(
    (board) => ({ ...state, board, past: [...state.past, state.board], future: [] }),
    () => state,
  );
};

export const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case "select":
      return action.index >= 0 && action.index < CELL_COUNT
        ? { ...state, selected: action.index }
        : state;
    case "move":
      return { ...state, selected: moveSelection(state.selected, action.direction) };
    case "input":
      return editSelected(state, action.value);
    case "erase":
      return editSelected(state, null);
    case "undo": {
      const previous = state.past.at(-1);
      if (previous === undefined) return state;
      return {
        ...state,
        board: previous,
        past: state.past.slice(0, -1),
        future: [state.board, ...state.future],
      };
    }
    case "redo": {
      const [next, ...rest] = state.future;
      if (next === undefined) return state;
      return { ...state, board: next, past: [...state.past, state.board], future: rest };
    }
    case "reset":
      return createInitialState(action.board);
  }
};
