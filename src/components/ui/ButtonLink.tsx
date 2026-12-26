import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "accent" | "primaryOnDark" | "secondaryOnDark";

// Yellow is the main button colour and always carries dark text (white on it is 1.7:1). Green
// is the accent: buttons turn deep green with white text (7.3:1) on hover.
const yellow = "bg-moon text-ink hover:bg-deep hover:text-on-dark";
const variants: Record<Variant, string> = {
  primary: yellow,
  accent: yellow,
  secondary: "border-2 border-deep text-deep hover:bg-deep hover:text-on-dark",
  primaryOnDark: yellow,
  secondaryOnDark:
    "border-2 border-white/80 text-on-dark hover:border-deep hover:bg-deep hover:text-on-dark",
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
      className={`rounded-card ease-calm inline-flex min-h-12 items-center justify-center gap-2 px-6 py-2 text-center text-base leading-snug font-semibold transition-[background-color,color,border-color,translate,scale,box-shadow] duration-200 hover:shadow-[0_6px_16px_rgba(23,33,26,0.18)] active:shadow-none motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
