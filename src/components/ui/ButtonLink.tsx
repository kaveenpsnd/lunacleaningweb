import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "primaryOnDark" | "secondaryOnDark";

const variants: Record<Variant, string> = {
  primary: "bg-deep text-on-dark hover:bg-ink",
  secondary: "border-2 border-control text-deep hover:bg-card",
  primaryOnDark: "bg-moon text-deep hover:bg-on-dark",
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
      className={`rounded-card ease-calm inline-flex min-h-12 items-center justify-center gap-2 px-6 py-2 text-center text-base leading-snug font-semibold transition-colors duration-200 ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
