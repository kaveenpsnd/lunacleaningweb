// Company and contact details, in one place. Every value marked `placeholder: true`
// is shown with the lilac placeholder highlight until the client supplies it.
// See CLAUDE.md, "Missing client content".

export type BusinessField = { value: string; placeholder: boolean };

const ph = (value: string): BusinessField => ({ value, placeholder: true });

export const business = {
  legalName: { value: "Luna-siivouspalvelu", placeholder: false },
  businessId: ph("0000000-0"), // Y-tunnus
  /** Set true once the client confirms they are in the prepayment register (ennakkoperintärekisteri). */
  prepaymentRegisterConfirmed: false,
  phoneDisplay: { value: "+358 45 7735 4985", placeholder: false },
  phoneE164: "+3584577354985", // keep in step with phoneDisplay
  whatsappNumber: "3584577354985", // same number as the phone; digits only for wa.me links
  email: { value: "infolunasiivous@gmail.com", placeholder: false },
  city: { value: "Pori", placeholder: false },
  /**
   * Details the client has not confirmed yet. While a value is false (or null), the site
   * leaves out every sentence, question or badge that depends on it, rather than showing
   * a placeholder. When the client confirms one, write the real text in the dictionaries
   * (`placeholders` keys) and flip it here. See docs/launch-checklist.md.
   */
  confirmed: {
    insurer: false, // liability insurance and the insurer's name
    noLockInTerms: false,
    supplies: false, // whether products and a vacuum cleaner are included
    keyPolicy: false,
    petPolicy: false,
    minimumVisit: false,
    // Privacy notice details: the client must supply these before launch.
    privacyEmailProvider: false,
    privacyTransfers: false,
    privacyRetention: false,
  },
  /**
   * Social media pages, shown as icons in the footer. Chamika sends the addresses later: an
   * empty one shows its icon without a link.
   */
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
    linkedin: "",
  },
  /** Finnish business register search, where anyone can check the Y-tunnus. */
  ytjUrl: "https://tietopalvelu.ytj.fi/",
} as const;

export function whatsappLink(text: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
