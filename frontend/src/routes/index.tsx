import { createFileRoute } from "@tanstack/react-router";

import { parseBoard, SAMPLE_PUZZLE, SudokuGame } from "@/features/sudoku";

const PlayPage = () =>
  parseBoard(SAMPLE_PUZZLE).match(
    (board) => <SudokuGame initialBoard={board} />,
    (error) => (
      <p role="alert" className="text-danger">
        問題を読み込めませんでした({error.type})
      </p>
    ),
  );

export const Route = createFileRoute("/")({
  component: PlayPage,
});
