import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { parseBoard } from "../model/board";
import { SAMPLE_PUZZLE } from "../model/sample-puzzle";
import { SudokuGame } from "./sudoku-game";

const setup = () => {
  const user = userEvent.setup();
  render(<SudokuGame initialBoard={parseBoard(SAMPLE_PUZZLE)._unsafeUnwrap()} />);
  return { user };
};

describe("SudokuGame", () => {
  it("81 マスの盤面を表示し、問題のマスには数字が入っている", () => {
    setup();

    expect(screen.getAllByRole("gridcell")).toHaveLength(81);
    expect(screen.getByRole("gridcell", { name: "1行1列 5(問題)" })).toBeInTheDocument();
  });

  it("マスをクリックして数字ボタンで入力できる", async () => {
    const { user } = setup();

    await user.click(screen.getByRole("gridcell", { name: "1行3列 空き" }));
    await user.click(screen.getByRole("button", { name: "4" }));

    expect(screen.getByRole("gridcell", { name: "1行3列 4" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("キーボードで移動・入力・元に戻すができる", async () => {
    const { user } = setup();

    // Tab で盤面に入ると左上(1行1列)が選択され、右へ 2 マス動くと 1行3列
    await user.tab();
    expect(screen.getByRole("gridcell", { name: "1行1列 5(問題)" })).toHaveFocus();

    await user.keyboard("{ArrowRight}{ArrowRight}4");
    expect(screen.getByRole("gridcell", { name: "1行3列 4" })).toHaveFocus();

    await user.keyboard("{Control>}z{/Control}");
    expect(screen.getByRole("gridcell", { name: "1行3列 空き" })).toBeInTheDocument();
  });

  it("同じ行に同じ数字を入れると衝突として示す", async () => {
    const { user } = setup();

    await user.click(screen.getByRole("gridcell", { name: "1行3列 空き" }));
    await user.click(screen.getByRole("button", { name: "5" }));

    expect(screen.getByRole("gridcell", { name: "1行3列 5" })).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("マスを選ぶまで数字ボタンは押せない", () => {
    setup();

    expect(screen.getByRole("button", { name: "1" })).toBeDisabled();
  });
});
