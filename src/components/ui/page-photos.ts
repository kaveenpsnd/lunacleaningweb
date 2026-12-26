import { wideWidths } from "./hero-photos";

/**
 * The photos behind the page headings, each at 960, 1600 and 2560 px wide with the left side kept
 * plain for the title. Calculator, About, FAQ and Contact have their own photos (Chamika,
 * 2026-12-26); Services and Privacy use hero photos. The plain wall above each subject was
 * extended upward, so the photo can run behind the menu bar to the top of the page while the
 * bar never covers a face. `focus` keeps the subject in view as the band crops the photo: the x
 * value matters on phones, the y value on wide screens.
 */
export const pagePhotos = {
  "page-services": { ratio: [2688, 1966], focus: "object-[72%_26%]" },
  "page-calculator": { ratio: [2986, 1664], focus: "object-[78%_65%]" },
  "page-about": { ratio: [2986, 1664], focus: "object-[76%_24%]" },
  "page-faq": { ratio: [2986, 1664], focus: "object-[70%_100%]" },
  "page-contact": { ratio: [2986, 1664], focus: "object-[72%_40%]" },
  "page-privacy": { ratio: [2688, 1966], focus: "object-[66%_52%]" },
} as const satisfies Record<string, { ratio: readonly [number, number]; focus: string }>;

export type PagePhoto = keyof typeof pagePhotos;

export const pagePhotoWidths = wideWidths;
