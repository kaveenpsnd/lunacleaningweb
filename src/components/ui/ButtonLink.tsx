import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "accent" | "primaryOnDark" | "secondaryOnDark";

const variants: Record<Variant, string> = {
  primary: "bg-deep text-on-dark hover:bg-night",
  // The client yellow always carries dark text (white on it is 1.7:1).
  accent: "bg-moon text-ink hover:bg-[#ffd43b]",
  secondary: "border-2 border-control text-deep hover:bg-card",
  primaryOnDark: "bg-moon text-ink hover:bg-on-dark",
  secondaryOnDark: "border-2 border-control-on-dark text-on-dark hover:bg-white/10",
};

/**
 * A link styled as a button. At least 48px tall, and the label wraps instead of
 * being cut off when the Finnish text is long.
 */
export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return (
    <a
      className={`rounded-card ease-calm inline-flex min-h-12 items-center justify-center gap-2 px-6 py-2 text-center text-base leading-snug font-semibold transition-[background-color,translate,scale,box-shadow] duration-200 hover:shadow-[0_6px_16px_rgba(23,33,26,0.18)] active:shadow-none motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
