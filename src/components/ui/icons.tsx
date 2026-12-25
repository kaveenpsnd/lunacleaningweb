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

export function CheckIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} strokeWidth={2}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function AddonIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className} strokeWidth={1.75}>
      <circle cx="12" cy="12" r="7.5" />
    </svg>
  );
}

export function KitchenIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="4.5" y="3.5" width="15" height="17" rx="1.5" />
      <path d="M4.5 10h15M8 6.5v1M8 13v3" />
    </svg>
  );
}

/** Glass shower wall with a floor drain grate. */
export function BathroomIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 3.5v12M6 3.5h6a3 3 0 0 1 3 3" />
      <path d="M13 9l1 1.5M16 9l-1 1.5M14.5 8v2" />
      <rect x="11" y="16" width="8" height="4.5" rx="0.5" />
      <path d="M13 18.25h4" />
    </svg>
  );
}

export function LivingIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5.5 11V8.5A2.5 2.5 0 0 1 8 6h8a2.5 2.5 0 0 1 2.5 2.5V11" />
      <path d="M3.5 13a2 2 0 0 1 4 0v1.5h9V13a2 2 0 0 1 4 0v4.5h-17V13ZM6 17.5V20M18 17.5V20" />
    </svg>
  );
}

export function DoorIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6.5 20.5v-17h11v17M4 20.5h16M14.5 12h.01" />
    </svg>
  );
}

export function HomeIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 11 12 4.5 20 11M6 9.5v10.5h12V9.5M10 20v-5.5h4V20" />
    </svg>
  );
}

export function WindowIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="4.5" y="3.5" width="15" height="17" rx="1" />
      <path d="M12 3.5v17M4.5 12h15" />
    </svg>
  );
}

/** Sauna bench slats with gentle steam. */
export function SaunaIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M3.5 15h17M3.5 19h17M6 15v4M18 15v4" />
      <path d="M8.5 11c-1-1.2 1-2.3 0-3.5M12 11c-1-1.2 1-2.3 0-3.5M15.5 11c-1-1.2 1-2.3 0-3.5" />
    </svg>
  );
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3.5 19 6v5.5c0 4.2-3 7.5-7 9-4-1.5-7-4.8-7-9V6l7-2.5Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function PersonIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

export function ReceiptIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 3.5h12v17l-2-1.25-2 1.25-2-1.25-2 1.25-2-1.25-2 1.25v-17Z" />
      <path d="M9 8.5h6M9 12h6M9 15.5h3" />
    </svg>
  );
}

export function UnlockIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="5" y="10.5" width="14" height="10" rx="1.5" />
      <path d="M8.5 10.5V7a3.5 3.5 0 0 1 6.8-1.2" />
    </svg>
  );
}

/** Glass shower wall: a framed pane with a shower head and water. */
export function ShowerIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M14 3.5v17M14 20.5h6.5M20.5 3.5v17" />
      <path d="M4 7.5c0-2 1.5-3.5 3.5-3.5S11 5.5 11 7.5M8.5 7.5h5" />
      <path d="M9 10.5v1.5M11 10.5v1.5M7 10.5v1.5M8 14v1.5M10 14v1.5" />
    </svg>
  );
}

/** Floor drain: a round grate seen from above. */
export function DrainIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="5" />
      <path d="M9 12h6M12 9v6" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
