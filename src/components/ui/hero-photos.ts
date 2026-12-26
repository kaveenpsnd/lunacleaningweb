/**
 * The four wide photos made for the Home hero (Chamika, 2026-12-26). Each exists in /public/images
 * as `<name>-<width>.webp` (16:9, the left half kept plain for text) and
 * `<name>-tall-<width>.webp` (9:16, cropped round the person, for phones).
 */
export type HeroPhoto = "hero-vacuum" | "hero-windows" | "hero-kitchen" | "hero-relax";

/** Slide order on Home. */
export const heroSlides: readonly HeroPhoto[] = [
  "hero-vacuum",
  "hero-windows",
  "hero-kitchen",
  "hero-relax",
];

export const wideWidths = [960, 1600, 2560] as const;
export const tallWidths = [480, 850] as const;

export const wideSrcSet = (name: HeroPhoto) =>
  wideWidths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");

export const tallSrcSet = (name: HeroPhoto) =>
  tallWidths.map((w) => `/images/${name}-tall-${w}.webp ${w}w`).join(", ");
