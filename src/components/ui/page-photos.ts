import { wideWidths } from "./hero-photos";

/**
 * The photos behind the page headings, each at 960, 1600 and 2560 px wide with the left side kept
 * plain for the title. Calculator, About, FAQ and Contact have their own 21:9 photos (Chamika,
 * 2026-12-26); Services and Privacy use hero photos. `focus` keeps the subject in view as the
 * band crops the photo: the x value matters on phones, the y value on wide screens.
 */
export const pagePhotos = {
  "hero-vacuum": { ratio: [16, 9], focus: "object-[72%_0%]" },
  "hero-kitchen": { ratio: [16, 9], focus: "object-[66%_42%]" },
  "header-calculator": { ratio: [21, 9], focus: "object-[78%_60%]" },
  "header-about": { ratio: [21, 9], focus: "object-[76%_0%]" },
  "header-faq": { ratio: [21, 9], focus: "object-[70%_85%]" },
  "header-contact": { ratio: [21, 9], focus: "object-[72%_30%]" },
} as const satisfies Record<string, { ratio: readonly [number, number]; focus: string }>;

export type PagePhoto = keyof typeof pagePhotos;

export const pagePhotoWidths = wideWidths;
