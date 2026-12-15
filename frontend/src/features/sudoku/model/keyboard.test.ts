import { describe, expect, it } from "vitest";

import { keyToAction } from "./keyboard";

const press = (key: string, modifiers: { ctrl?: boolean; meta?: boolean; shift?: boolean } = {}) =>
  keyToAction({
    key,
    ctrlKey: modifiers.ctrl ?? false,
    metaKey: modifiers.meta ?? false,
    shiftKey: modifiers.shift ?? false,
  });

describe("keyToAction", () => {
  it.each([
    ["ArrowUp", "up"],
    ["ArrowDown", "down"],
    ["ArrowLeft", "left"],
    ["ArrowRight", "right"],
  ] as const)("%s は %s への移動", (key, direction) => {
    expect(press(key)).toEqual({ type: "move", direction });
  });

  it("1〜9 は入力、0・Backspace・Delete は消去", () => {
    expect(press("5")).toEqual({ type: "input", value: 5 });
    expect(press("0")).toEqual({ type: "erase" });
    expect(press("Backspace")).toEqual({ type: "erase" });
    expect(press("Delete")).toEqual({ type: "erase" });
  });

  it("Ctrl/Cmd+Z は元に戻す、Shift を加えるとやり直す", () => {
    expect(press("z", { ctrl: true })).toEqual({ type: "undo" });
    expect(press("z", { meta: true })).toEqual({ type: "undo" });
    expect(press("Z", { meta: true, shift: true })).toEqual({ type: "redo" });
  });

  it("対応しないキーは null", () => {
    expect(press("a")).toBeNull();
    expect(press("5", { ctrl: true })).toBeNull();
    expect(press("Enter")).toBeNull();
  });
});
