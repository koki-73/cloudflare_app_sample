// 盤面は対話的な grid のため、表のタグではなく role で意味を付ける
// oxlint-disable jsx-a11y/prefer-tag-over-role
import { tv } from "tailwind-variants";

import { BOARD_SIZE, BOX_SIZE, type Cell, type Position } from "../model/board";

export type CellHighlight = "none" | "peer" | "same-value" | "selected";

const cellStyles = tv({
  base: "flex aspect-square items-center justify-center text-xl tabular-nums outline-none select-none sm:text-2xl",
  variants: {
    given: {
      true: "font-semibold text-fg",
      false: "text-accent",
    },
    highlight: {
      none: "bg-surface",
      peer: "bg-surface-muted",
      "same-value": "bg-accent-subtle",
      selected: "bg-accent-subtle ring-2 ring-accent ring-inset",
    },
    conflict: {
      true: "bg-danger-subtle text-danger",
    },
    rightEdge: {
      thick: "border-r-2 border-r-border-strong",
      thin: "border-r border-r-border",
      none: "",
    },
    bottomEdge: {
      thick: "border-b-2 border-b-border-strong",
      thin: "border-b border-b-border",
      none: "",
    },
  },
});

/** 最後の行・列は盤面の外枠が描くので線を引かない。ボックスの境目は太線にする */
const edgeOf = (offset: number) => {
  if (offset === BOARD_SIZE - 1) return "none";
  return offset % BOX_SIZE === BOX_SIZE - 1 ? "thick" : "thin";
};

type SudokuCellProps = {
  readonly index: number;
  readonly cell: Cell;
  readonly position: Position;
  readonly highlight: CellHighlight;
  readonly conflict: boolean;
  /** Tab キーで盤面に入ったときにフォーカスするマスか(roving tabindex) */
  readonly focusTarget: boolean;
  readonly onSelect: () => void;
};

export const SudokuCell = ({
  index,
  cell,
  position,
  highlight,
  conflict,
  focusTarget,
  onSelect,
}: SudokuCellProps) => {
  const label = `${position.row + 1}行${position.col + 1}列 ${cell.value ?? "空き"}${cell.given ? "(問題)" : ""}`;

  return (
    // クリックでもフォーカスが移るので、選択は onFocus だけで扱う
    <div
      role="gridcell"
      data-index={index}
      tabIndex={focusTarget ? 0 : -1}
      aria-selected={highlight === "selected"}
      aria-label={label}
      aria-invalid={conflict || undefined}
      onFocus={onSelect}
      className={cellStyles({
        given: cell.given,
        highlight,
        conflict,
        rightEdge: edgeOf(position.col),
        bottomEdge: edgeOf(position.row),
      })}
    >
      {cell.value}
    </div>
  );
};
