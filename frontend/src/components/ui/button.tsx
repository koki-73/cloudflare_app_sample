import {
  Button as AriaButton,
  composeRenderProps,
  type ButtonProps as AriaButtonProps,
} from "react-aria-components";
import { tv, type VariantProps } from "tailwind-variants";

export const buttonStyles = tv({
  base: [
    "inline-flex cursor-default items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors select-none",
    "outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
    "disabled:opacity-40",
  ],
  variants: {
    variant: {
      primary: "bg-accent text-accent-fg hover:opacity-90 pressed:opacity-80",
      secondary:
        "border border-border bg-surface text-fg hover:bg-surface-muted pressed:bg-surface-muted",
      ghost: "text-fg hover:bg-surface-muted pressed:bg-surface-muted",
    },
    size: {
      sm: "h-8 px-3",
      md: "h-10 px-4",
      icon: "size-10",
    },
  },
  defaultVariants: {
    variant: "secondary",
    size: "md",
  },
});

export type ButtonProps = AriaButtonProps & VariantProps<typeof buttonStyles>;

export const Button = ({ variant, size, className, ...props }: ButtonProps) => (
  <AriaButton
    {...props}
    className={composeRenderProps(className, (resolved) =>
      buttonStyles({ variant, size, className: resolved }),
    )}
  />
);
