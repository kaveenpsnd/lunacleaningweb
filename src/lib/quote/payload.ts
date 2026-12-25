// Builds the message sent to Web3Forms and sends it. Web3Forms emails every field to the client.
import { pricing } from "@/config/pricing";
import { serviceArea } from "@/config/service-area";
import { formatPrice, type Locale } from "@/lib/format";
import type { Estimate, EstimateInput } from "@/lib/pricing/types";
import type { QuoteValues } from "./schema";

const FREQUENCY_FI = {
  weekly: "viikoittain",
  biweekly: "joka 2. viikko",
  monthly: "kuukausittain",
  oneoff: "kertasiivous",
} as const;

const HOME_TYPES_FI = ["Yksiö", "Kaksio", "Kolmio", "Isompi kuin kolmio"] as const;

/** The size in Finnish words for the client, e.g. "60 m²", "12 ikkunaa" or "Kaksio". */
export function sizeTextFi(values: Pick<QuoteValues, "service" | "size">): string {
  const { sizing } = pricing.services[values.service];
  if (sizing.kind === "rooms") return HOME_TYPES_FI[values.size - 1] ?? `${values.size} huonetta`;
  return `${values.size} ${sizing.kind === "windows" ? "ikkunaa" : "m²"}`;
}

export const WEB3FORMS_URL = "https://api.web3forms.com/submit";

/** True when the postal code is in the client's area, or no area list exists yet. */
export function inServiceArea(
  postalCode: string,
  prefixes: string[] = serviceArea.postalPrefixes,
): boolean {
  if (prefixes.length === 0) return true;
  const code = postalCode.trim();
  return prefixes.some((prefix) => code.startsWith(prefix));
}

type PayloadInput = {
  accessKey: string;
  values: QuoteValues;
  locale: Locale;
  serviceName: string;
  /** The calculator selection the visitor came with, if it still matches the form. */
  selection: EstimateInput | null;
  estimate: Estimate | null;
  /** Defaults to the client's service area list. */
  areaPrefixes?: string[];
};

/** Field names are in Finnish, because the email goes to the Finnish client. */
export function buildPayload({
  accessKey,
  values,
  locale,
  serviceName,
  selection,
  estimate,
  areaPrefixes,
}: PayloadInput) {
  const size = sizeTextFi(values);
  const payload: Record<string, string> = {
    access_key: accessKey,
    subject: `Tarjouspyyntö: ${serviceName}, ${size}, ${values.postalCode.trim()}`,
    from_name: "Luna-siivouspalvelu, verkkosivut",
    name: values.name.trim(),
    email: values.email.trim(),
    Puhelin: values.phone.trim() || "–",
    Palvelu: serviceName,
    Koko: size,
    Postinumero: values.postalCode.trim(),
    Palvelualueella: inServiceArea(values.postalCode, areaPrefixes) ? "kyllä" : "EI, tarkista",
    Lisätiedot: values.notes.trim() || "–",
    Kieli: locale === "fi" ? "suomi" : "englanti",
  };
  if (selection && estimate) {
    payload["Arvio (laskuri)"] =
      `${formatPrice(estimate.totalCents / 100, "fi")} / käynti, ${String(
        estimate.totalMinutes / 60,
      ).replace(".", ",")} h, sis. ALV`;
    payload["Tiheys"] = FREQUENCY_FI[estimate.frequency];
    const addons = Object.entries(selection.addons ?? {})
      .map(([id, n]) => (n === 1 ? id : `${id} × ${n}`))
      .join(", ");
    payload["Lisäpalvelut"] = addons || "–";
    payload["Hinnasto"] = estimate.configVersion;
  }
  return payload;
}

export type SendResult = { ok: true } | { ok: false; reason: "rejected" | "rate" | "network" };

export async function sendQuote(
  payload: Record<string, string>,
  fetchImpl: typeof fetch = fetch,
): Promise<SendResult> {
  try {
    const response = await fetchImpl(WEB3FORMS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (response.status === 429) return { ok: false, reason: "rate" };
    const body = (await response.json().catch(() => null)) as { success?: boolean } | null;
    return response.ok && body?.success === true ? { ok: true } : { ok: false, reason: "rejected" };
  } catch {
    return { ok: false, reason: "network" };
  }
}
