import { Eraser } from "lucide-react";

import { Button } from "@/components/ui/button";

import { DIGITS } from "../model/board";
import type { GameAction } from "../model/game-reducer";

type NumberPadProps = {
  readonly disabled: boolean;
  readonly onAction: (action: GameAction) => void;
};

export const NumberPad = ({ disabled, onAction }: NumberPadProps) => (
  <fieldset className="w-full max-w-md">
    <legend className="sr-only">数字の入力</legend>
    <div className="grid grid-cols-5 gap-2">
      {DIGITS.map((digit) => (
        <Button
          key={digit}
          size="md"
          isDisabled={disabled}
          // 押してもフォーカスを盤面に残し、キーボード操作を続けられるようにする
          preventFocusOnPress
          onPress={() => onAction({ type: "input", value: digit })}
          className="h-12 text-lg tabular-nums"
        >
          {digit}
        </Button>
      ))}
      <Button
        size="md"
        isDisabled={disabled}
        preventFocusOnPress
        aria-label="消去"
        onPress={() => onAction({ type: "erase" })}
        className="h-12"
      >
        <Eraser className="size-5" aria-hidden />
      </Button>
    </div>
  </fieldset>
);
