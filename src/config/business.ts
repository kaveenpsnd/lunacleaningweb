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
  /** Finnish business register search, where anyone can check the Y-tunnus. */
  ytjUrl: "https://tietopalvelu.ytj.fi/",
} as const;

export function whatsappLink(text: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
