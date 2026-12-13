import { Redo2, RotateCcw, Undo2 } from "lucide-react";
import { useReducer } from "react";

import { Button } from "@/components/ui/button";

import { findConflicts, isSolved, type Board } from "../model/board";
import { createInitialState, gameReducer } from "../model/game-reducer";
import { NumberPad } from "./number-pad";
import { SudokuBoard } from "./sudoku-board";

type SudokuGameProps = {
  readonly initialBoard: Board;
};

export const SudokuGame = ({ initialBoard }: SudokuGameProps) => {
  const [state, dispatch] = useReducer(gameReducer, initialBoard, createInitialState);
  const conflicts = findConflicts(state.board);
  const solved = isSolved(state.board);

  return (
    <div className="flex flex-col items-center gap-4">
      <div role="toolbar" aria-label="操作" className="flex w-full max-w-md justify-end gap-1">
        <Button
          variant="ghost"
          size="icon"
          aria-label="元に戻す"
          isDisabled={state.past.length === 0}
          onPress={() => dispatch({ type: "undo" })}
        >
          <Undo2 className="size-5" aria-hidden />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="やり直す"
          isDisabled={state.future.length === 0}
          onPress={() => dispatch({ type: "redo" })}
        >
          <Redo2 className="size-5" aria-hidden />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="最初からやり直す"
          isDisabled={state.past.length === 0}
          onPress={() => dispatch({ type: "reset", board: initialBoard })}
        >
          <RotateCcw className="size-5" aria-hidden />
        </Button>
      </div>

      <SudokuBoard
        board={state.board}
        selected={state.selected}
        conflicts={conflicts}
        onAction={dispatch}
      />

      <output className="block h-6 text-sm font-medium text-success">
        {solved ? "クリア!おめでとうございます" : ""}
      </output>

      <NumberPad disabled={state.selected === null || solved} onAction={dispatch} />
    </div>
  );
};
