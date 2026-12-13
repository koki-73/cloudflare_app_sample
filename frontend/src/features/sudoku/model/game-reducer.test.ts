import { describe, expect, it } from "vitest";

import { parseBoard } from "./board";
import { createInitialState, gameReducer, type GameAction, type GameState } from "./game-reducer";
import { SAMPLE_PUZZLE } from "./sample-puzzle";

const initial = createInitialState(parseBoard(SAMPLE_PUZZLE)._unsafeUnwrap());

const run = (state: GameState, ...actions: GameAction[]): GameState =>
  actions.reduce(gameReducer, state);

describe("gameReducer", () => {
  describe("選択と移動", () => {
    it("未選択で移動すると左上のマスを選択する", () => {
      expect(run(initial, { type: "move", direction: "right" }).selected).toBe(0);
    });

    it("端から移動すると反対側に回り込む", () => {
      const state = run(initial, { type: "select", index: 0 });

      expect(run(state, { type: "move", direction: "left" }).selected).toBe(8);
      expect(run(state, { type: "move", direction: "up" }).selected).toBe(72);
    });

    it("範囲外の index は選択しない", () => {
      expect(run(initial, { type: "select", index: 81 })).toBe(initial);
    });
  });

  describe("入力と消去", () => {
    it("選択中の空きマスに数字を入れ、履歴に積む", () => {
      const state = run(initial, { type: "select", index: 2 }, { type: "input", value: 4 });

      expect(state.board[2]?.value).toBe(4);
      expect(state.past).toHaveLength(1);
    });

    it("未選択・問題のマス・同じ値の入力では何も変えない", () => {
      expect(run(initial, { type: "input", value: 4 })).toBe(initial);

      const onGiven = run(initial, { type: "select", index: 0 });
      expect(run(onGiven, { type: "input", value: 1 })).toBe(onGiven);

      const filled = run(initial, { type: "select", index: 2 }, { type: "input", value: 4 });
      expect(run(filled, { type: "input", value: 4 })).toBe(filled);
    });

    it("消去で空きマスに戻す", () => {
      const state = run(
        initial,
        { type: "select", index: 2 },
        { type: "input", value: 4 },
        { type: "erase" },
      );

      expect(state.board[2]?.value).toBeNull();
      expect(state.past).toHaveLength(2);
    });
  });

  describe("元に戻す / やり直す", () => {
    const edited = run(
      initial,
      { type: "select", index: 2 },
      { type: "input", value: 4 },
      { type: "input", value: 1 },
    );

    it("元に戻すと 1 手前の盤面になり、やり直すと戻る", () => {
      const undone = run(edited, { type: "undo" });
      expect(undone.board[2]?.value).toBe(4);

      const redone = run(undone, { type: "redo" });
      expect(redone.board).toEqual(edited.board);
    });

    it("元に戻した後に入力すると、やり直しの履歴は消える", () => {
      const state = run(edited, { type: "undo" }, { type: "input", value: 7 });

      expect(state.future).toHaveLength(0);
      expect(run(state, { type: "redo" })).toBe(state);
    });

    it("履歴がなければ何もしない", () => {
      expect(run(initial, { type: "undo" })).toBe(initial);
      expect(run(initial, { type: "redo" })).toBe(initial);
    });
  });

  it("reset で初期状態に戻す", () => {
    const state = run(initial, { type: "select", index: 2 }, { type: "input", value: 4 });

    expect(run(state, { type: "reset", board: initial.board })).toEqual(initial);
  });
});
