// Cards fill with deep green on hover (Chamika's choice, 2026-12-26): white text, a yellow icon
// tile. Tailwind's hover variants only apply on devices that can hover, so phones keep the
// plain card. The colour fade comes from `.card-fill` in globals.css.
export const fill = {
  card: "group card-fill ease-calm transition-[background-color,box-shadow,translate] duration-300 hover:bg-deep hover:shadow-[0_16px_36px_rgba(23,33,26,0.16)]",
  title: "group-hover:text-on-dark",
  body: "group-hover:text-on-dark/85",
  icon: "group-hover:bg-moon group-hover:text-ink",
  check: "group-hover:text-moon",
} as const;
