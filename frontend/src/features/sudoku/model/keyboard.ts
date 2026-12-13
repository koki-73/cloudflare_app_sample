import { isDigit } from "./board";
import type { GameAction } from "./game-reducer";

type KeyInput = {
  readonly key: string;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly shiftKey: boolean;
};

/** キー入力を盤面の操作に変換する。対応しないキーは null */
export const keyToAction = ({ key, ctrlKey, metaKey, shiftKey }: KeyInput): GameAction | null => {
  if (ctrlKey || metaKey) {
    if (key.toLowerCase() !== "z") return null;
    return { type: shiftKey ? "redo" : "undo" };
  }

  switch (key) {
    case "ArrowUp":
      return { type: "move", direction: "up" };
    case "ArrowDown":
      return { type: "move", direction: "down" };
    case "ArrowLeft":
      return { type: "move", direction: "left" };
    case "ArrowRight":
      return { type: "move", direction: "right" };
    case "Backspace":
    case "Delete":
    case "0":
      return { type: "erase" };
  }

  const value = Number(key);
  return key.length === 1 && isDigit(value) ? { type: "input", value } : null;
};
