import { describe, expect, it, vi } from "vitest";
import { pricing } from "@/config/pricing";
import { en } from "@/i18n/dictionaries/en";
import { fi } from "@/i18n/dictionaries/fi";
import { calculateEstimate } from "@/lib/pricing/calculate";
import type { EstimateInput } from "@/lib/pricing/types";
import {
  buildPayload,
  prefillMessage,
  sendQuote,
  sizeTextFi,
  WEB3FORMS_URL,
  type SummaryLabels,
} from "@/lib/quote/payload";
import { isPhone, MESSAGE_MAX, quoteSchema, type QuoteValues } from "@/lib/quote/schema";

const valid: QuoteValues = {
  name: "Testi Asiakas",
  phone: "040 123 4567",
  email: "testi@example.com",
  message: "Kaksio, joka toinen viikko.",
  website: "",
};

const errorsOf = (values: QuoteValues) => {
  const result = quoteSchema.safeParse(values);
  return result.success
    ? {}
    : Object.fromEntries(result.error.issues.map((i) => [i.path[0], i.message]));
};

const labelsFor = (t: typeof en): SummaryLabels => ({
  ...t.quote.summary,
  serviceNames: {
    regular: t.services.items.regular.title,
    moving: t.services.items.moving.title,
    windows: t.services.items.windows.title,
  },
  homeTypes: t.calculator.homeTypes,
  sizeUnit: { m2: t.calculator.sizeUnit.m2, windows: t.calculator.sizeUnit.windows },
  hoursUnit: t.calculator.hoursUnit,
  frequencies: t.calculator.frequencies,
  addons: t.calculator.addons,
});

const estimateOf = (input: EstimateInput) => {
  const result = calculateEstimate(input, pricing);
  if (!result.ok) throw new Error("bad fixture");
  return result.estimate;
};

describe("contact form validation", () => {
  it("accepts a valid request", () => {
    expect(errorsOf(valid)).toEqual({});
  });

  it("needs a name and one way to reply", () => {
    expect(errorsOf({ ...valid, name: " " })).toEqual({ name: "name" });
    expect(errorsOf({ ...valid, phone: "", email: "" })).toEqual({ phone: "contact" });
    expect(errorsOf({ ...valid, phone: "" })).toEqual({});
    expect(errorsOf({ ...valid, email: "" })).toEqual({});
  });

  it("checks the phone and email that are given", () => {
    expect(errorsOf({ ...valid, phone: "abc" })).toEqual({ phone: "phone" });
    expect(errorsOf({ ...valid, email: "nope" })).toEqual({ email: "email" });
    expect(errorsOf({ ...valid, message: "x".repeat(MESSAGE_MAX + 1) })).toEqual({
      message: "messageTooLong",
    });
  });

  it("accepts common phone formats only", () => {
    expect(isPhone("+358 45 7735 4985")).toBe(true);
    expect(isPhone("(040) 123-4567")).toBe(true);
    expect(isPhone("12345")).toBe(false);
    expect(isPhone("040 abc")).toBe(false);
  });
});

describe("message prefill", () => {
  const selection: EstimateInput = {
    service: "regular",
    size: 2,
    frequency: "biweekly",
    addons: { sauna: 1 },
  };

  it("summarises the calculator choices in the visitor's language", () => {
    const estimate = estimateOf(selection);
    expect(prefillMessage("en", labelsFor(en), selection, estimate, "regular")).toBe(
      "From the price calculator: Regular home cleaning, two-room apartment, 4 h, every 2 weeks, sauna. Estimate €134.00 per visit (incl. VAT).",
    );
    expect(prefillMessage("fi", labelsFor(fi), selection, estimate, "regular")).toMatch(
      /^Hintalaskurista: Säännöllinen kotisiivous, kaksio, 4 h, joka 2\. viikko, sauna\. Arvio 134,00\s€ \/ kerta/,
    );
  });

  it("uses units for area and window services, and counts add-ons", () => {
    const moving: EstimateInput = { service: "moving", size: 45, addons: { windows: 3 } };
    const text = prefillMessage("en", labelsFor(en), moving, estimateOf(moving), "moving");
    expect(text).toContain("Move-in and move-out cleaning, 45 m²");
    expect(text).toContain("window cleaning × 3");
    expect(text).not.toContain("one-off");
  });

  it("names the service alone, or stays empty", () => {
    expect(prefillMessage("en", labelsFor(en), null, null, "windows")).toBe(
      "I'm interested in: window cleaning",
    );
    expect(prefillMessage("en", labelsFor(en), null, null, null)).toBe("");
  });
});

describe("Web3Forms payload", () => {
  it("carries the contact details and message, in Finnish", () => {
    const p = buildPayload({
      accessKey: "k",
      values: { ...valid, phone: "" },
      locale: "en",
      selection: null,
      estimate: null,
      service: null,
    });
    expect(p).toMatchObject({
      access_key: "k",
      subject: "Tarjouspyyntö: Testi Asiakas",
      name: "Testi Asiakas",
      email: "testi@example.com",
      Puhelin: "–",
      Viesti: "Kaksio, joka toinen viikko.",
      Kieli: "englanti",
    });
    expect(p).not.toHaveProperty("Palvelu");
  });

  it("names the service, and adds the calculator estimate when there is one", () => {
    const onlyService = buildPayload({
      accessKey: "k",
      values: { ...valid, email: "" },
      locale: "fi",
      selection: null,
      estimate: null,
      service: "windows",
    });
    expect(onlyService).toMatchObject({ Palvelu: "Ikkunanpesu", email: "–", Kieli: "suomi" });
    expect(onlyService).not.toHaveProperty("Arvio (laskuri)");

    const selection: EstimateInput = { service: "windows", size: 10 };
    const p = buildPayload({
      accessKey: "k",
      values: valid,
      locale: "fi",
      selection,
      estimate: estimateOf(selection),
      service: "windows",
    });
    expect(p.subject).toBe("Tarjouspyyntö: Testi Asiakas, Ikkunanpesu");
    expect(p["Koko"]).toBe("10 ikkunaa");
    expect(p["Arvio (laskuri)"]).toMatch(/ \/ käynti, .* h, sis\. ALV$/);
    expect(p["Lisäpalvelut"]).toBe("–");
    expect(p["Tiheys"]).toBe("kertasiivous");
  });

  it("lists add-ons with counts", () => {
    const selection: EstimateInput = {
      service: "moving",
      size: 60,
      addons: { oven: 1, windows: 4 },
    };
    const p = buildPayload({
      accessKey: "k",
      values: valid,
      locale: "fi",
      selection,
      estimate: estimateOf(selection),
      service: "moving",
    });
    expect(p["Lisäpalvelut"]).toBe("oven, windows × 4");
    expect(p["Koko"]).toBe("60 m²");
  });

  it("writes sizes in Finnish words", () => {
    expect(sizeTextFi("regular", 1)).toBe("Yksiö");
    expect(sizeTextFi("regular", 9)).toBe("9 huonetta");
    expect(sizeTextFi("windows", 12)).toBe("12 ikkunaa");
  });
});

describe("sending", () => {
  const reply = (status: number, body: unknown) =>
    vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

  it("posts JSON to Web3Forms and reports success", async () => {
    const fetchImpl = reply(200, { success: true });
    expect(await sendQuote({ a: "b" }, fetchImpl)).toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledWith(
      WEB3FORMS_URL,
      expect.objectContaining({ method: "POST", body: '{"a":"b"}' }),
    );
  });

  it("reports rejections, rate limits and network errors", async () => {
    expect(await sendQuote({}, reply(400, { success: false }))).toEqual({
      ok: false,
      reason: "rejected",
    });
    expect(await sendQuote({}, reply(200, { success: false }))).toEqual({
      ok: false,
      reason: "rejected",
    });
    expect(await sendQuote({}, reply(429, {}))).toEqual({ ok: false, reason: "rate" });
    const notJson = vi.fn().mockResolvedValue(new Response("oops", { status: 500 }));
    expect(await sendQuote({}, notJson)).toEqual({ ok: false, reason: "rejected" });
    const offline = vi.fn().mockRejectedValue(new TypeError("offline"));
    expect(await sendQuote({}, offline)).toEqual({ ok: false, reason: "network" });
  });
});
