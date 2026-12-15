// 盤面は対話的な grid のため、表のタグではなく role で意味を付ける
// oxlint-disable jsx-a11y/prefer-tag-over-role
import { useEffect, useRef, type KeyboardEvent } from "react";

import { BOARD_SIZE, isPeer, toPosition, type Board } from "../model/board";
import type { GameAction } from "../model/game-reducer";
import { keyToAction } from "../model/keyboard";
import { SudokuCell, type CellHighlight } from "./sudoku-cell";

type SudokuBoardProps = {
  readonly board: Board;
  readonly selected: number | null;
  readonly conflicts: ReadonlySet<number>;
  readonly onAction: (action: GameAction) => void;
};

const highlightOf = (board: Board, selected: number | null, index: number): CellHighlight => {
  if (selected === null) return "none";
  if (index === selected) return "selected";
  const selectedValue = board[selected]?.value ?? null;
  if (selectedValue !== null && board[index]?.value === selectedValue) return "same-value";
  return isPeer(selected, index) ? "peer" : "none";
};

const ROWS = Array.from({ length: BOARD_SIZE }, (_, row) => row);

/**
 * WAI-ARIA の grid パターン(roving tabindex)で盤面を描く。
 * Tab で盤面に入り、矢印キーでマスを移動する。キー入力は grid でまとめて受ける。
 */
export const SudokuBoard = ({ board, selected, conflicts, onAction }: SudokuBoardProps) => {
  const gridRef = useRef<HTMLDivElement>(null);

  // 盤面にフォーカスがあるときだけ、選択中のマスへフォーカスを追従させる
  useEffect(() => {
    const grid = gridRef.current;
    if (selected === null || grid === null || !grid.contains(document.activeElement)) return;
    grid.querySelector<HTMLElement>(`[data-index="${selected}"]`)?.focus();
  }, [selected]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const action = keyToAction(event);
    if (action === null) return;
    event.preventDefault();
    onAction(action);
  };

  return (
    <div
      ref={gridRef}
      role="grid"
      aria-label="数独の盤面"
      // フォーカスは各マスが受け持つ。grid 自身は Tab で止まらないようにする
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      className="grid w-full max-w-md grid-cols-9 overflow-hidden rounded-md border-2 border-border-strong outline-none"
    >
      {ROWS.map((row) => (
        <div key={row} role="row" className="contents">
          {board.slice(row * BOARD_SIZE, (row + 1) * BOARD_SIZE).map((cell, col) => {
            const index = row * BOARD_SIZE + col;
            return (
              <SudokuCell
                key={index}
                index={index}
                cell={cell}
                position={toPosition(index)}
                highlight={highlightOf(board, selected, index)}
                conflict={conflicts.has(index)}
                focusTarget={index === (selected ?? 0)}
                onSelect={() => onAction({ type: "select", index })}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};
