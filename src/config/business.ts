// Company and contact details, in one place. Every value marked `placeholder: true`
// is shown with the yellow placeholder highlight until the client supplies it.
// See CLAUDE.md, "Missing client content".

export type BusinessField = { value: string; placeholder: boolean };

const ph = (value: string): BusinessField => ({ value, placeholder: true });

export const business = {
  legalName: { value: "Luna-siivouspalvelu", placeholder: false },
  businessId: ph("0000000-0"), // Y-tunnus
  phoneDisplay: ph("040 000 0000"),
  phoneE164: "+358400000000", // PLACEHOLDER, keep in step with phoneDisplay
  whatsappNumber: "358400000000", // PLACEHOLDER, digits only for wa.me links
  email: ph("info@example.fi"),
  city: ph("Kaupunki"),
  /** Finnish business register search, where anyone can check the Y-tunnus. */
  ytjUrl: "https://tietopalvelu.ytj.fi/",
} as const;

export function whatsappLink(text: string): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
