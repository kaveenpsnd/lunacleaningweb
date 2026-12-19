// Monoline icons: 24px grid, 1.5px stroke, round joins (docs/design-spec.md, section 5).
// Decorative only: the link or button next to them carries the text.

type IconProps = { className?: string };

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: "false" as const,
};

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6.6 3.5h2.6l1.4 4-2 1.3a11 11 0 0 0 6.6 6.6l1.3-2 4 1.4v2.6a2 2 0 0 1-2 2A15.5 15.5 0 0 1 4.6 5.5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

export function ChatIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 9 19l-4.5.5Z" />
      <path d="M9 10.5h6M9 13.5h4" />
    </svg>
  );
}

export function QuoteIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M7 3.5h7l4.5 4.5v12.5H7a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 7 3.5Z" />
      <path d="M13.5 3.5V8.5h5M9 12.5h6M9 15.5h6" />
    </svg>
  );
}

/** A quiet crescent, the "luna" motif. */
export function MoonIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M15.5 4.2a8 8 0 1 0 4.3 11.6A6.5 6.5 0 0 1 15.5 4.2Z" />
    </svg>
  );
}
