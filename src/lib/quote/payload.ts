// Builds the message sent to Web3Forms and sends it. Web3Forms emails every field to the client.
import { pricing } from "@/config/pricing";
import { formatPrice, type Locale } from "@/lib/format";
import type { AddonId, Estimate, EstimateInput, FrequencyId, ServiceId } from "@/lib/pricing/types";
import type { QuoteValues } from "./schema";

const SERVICE_FI: Record<ServiceId, string> = {
  regular: "Säännöllinen kotisiivous",
  moving: "Muuttosiivous",
  windows: "Ikkunanpesu",
};

const FREQUENCY_FI: Record<FrequencyId, string> = {
  weekly: "viikoittain",
  biweekly: "joka 2. viikko",
  monthly: "kuukausittain",
  oneoff: "kertasiivous",
};

const HOME_TYPES_FI = ["Yksiö", "Kaksio", "Kolmio", "Isompi kuin kolmio"] as const;

/** The size in Finnish words for the client, e.g. "60 m²", "12 ikkunaa" or "Kaksio". */
export function sizeTextFi(service: ServiceId, size: number): string {
  const { sizing } = pricing.services[service];
  if (sizing.kind === "rooms") return HOME_TYPES_FI[size - 1] ?? `${size} huonetta`;
  return `${size} ${sizing.kind === "windows" ? "ikkunaa" : "m²"}`;
}

/** Labels for the summary the calculator writes into the message box, in the visitor's language. */
export type SummaryLabels = {
  intro: string;
  serviceNames: Record<ServiceId, string>;
  homeTypes: readonly string[];
  sizeUnit: { m2: string; windows: string };
  hoursUnit: string;
  frequencies: Record<FrequencyId, string>;
  addons: Record<AddonId, string>;
  estimate: string;
  interested: string;
};

/**
 * The text that fills the message box: a short calculator summary the visitor can edit, or
 * "I'm interested in: …" when a Services page button named only the service.
 */
export function prefillMessage(
  locale: Locale,
  labels: SummaryLabels,
  selection: EstimateInput | null,
  estimate: Estimate | null,
  service: ServiceId | null,
): string {
  if (selection && estimate) {
    const { sizing } = pricing.services[selection.service];
    const size =
      sizing.kind === "rooms"
        ? (labels.homeTypes[selection.size - 1] ?? String(selection.size))
        : `${selection.size} ${labels.sizeUnit[sizing.kind === "windows" ? "windows" : "m2"]}`;
    const hours = new Intl.NumberFormat(locale === "fi" ? "fi-FI" : "en-IE").format(
      estimate.totalMinutes / 60,
    );
    // Everything after the service name sits mid-sentence, so it starts in lower case.
    const lower = (text: string) => text.toLocaleLowerCase(locale);
    const parts = [
      labels.serviceNames[selection.service],
      lower(size),
      `${hours} ${labels.hoursUnit}`,
    ];
    if (selection.service === "regular") parts.push(lower(labels.frequencies[estimate.frequency]));
    for (const [id, count] of Object.entries(selection.addons ?? {})) {
      const name = lower(labels.addons[id as AddonId]);
      parts.push(count === 1 ? name : `${name} × ${count}`);
    }
    const price = labels.estimate.replace(
      "{price}",
      formatPrice(estimate.totalCents / 100, locale),
    );
    return `${labels.intro}: ${parts.join(", ")}. ${price}`;
  }
  if (service)
    return `${labels.interested}: ${labels.serviceNames[service].toLocaleLowerCase(locale)}`;
  return "";
}

export const WEB3FORMS_URL = "https://api.web3forms.com/submit";

type PayloadInput = {
  accessKey: string;
  values: QuoteValues;
  locale: Locale;
  /** The calculator selection the visitor came with, if any. */
  selection: EstimateInput | null;
  estimate: Estimate | null;
  /** A service named by a Services page button, when there is no calculator selection. */
  service: ServiceId | null;
};

/** Field names are in Finnish, because the email goes to the Finnish client. */
export function buildPayload({
  accessKey,
  values,
  locale,
  selection,
  estimate,
  service,
}: PayloadInput) {
  const chosen = selection?.service ?? service;
  const payload: Record<string, string> = {
    access_key: accessKey,
    subject: `Tarjouspyyntö: ${values.name.trim()}${chosen ? `, ${SERVICE_FI[chosen]}` : ""}`,
    from_name: "Luna-siivouspalvelu, verkkosivut",
    name: values.name.trim(),
    // Web3Forms uses "email" as the reply-to address; without one the client calls back.
    email: values.email.trim() || "–",
    Puhelin: values.phone.trim() || "–",
    Viesti: values.message.trim() || "–",
    Kieli: locale === "fi" ? "suomi" : "englanti",
  };
  if (chosen) payload["Palvelu"] = SERVICE_FI[chosen];
  if (selection && estimate) {
    payload["Koko"] = sizeTextFi(selection.service, selection.size);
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
