import { describe, expect, it, vi } from "vitest";
import { pricing } from "@/config/pricing";
import { calculateEstimate } from "@/lib/pricing/calculate";
import { buildPayload, inServiceArea, sendQuote, WEB3FORMS_URL } from "@/lib/quote/payload";
import {
  contactSchema,
  isPhone,
  isPostalCode,
  makeJobSchema,
  makeQuoteSchema,
  type QuoteValues,
} from "@/lib/quote/schema";

const job = makeJobSchema(pricing);
const errorsOf = (result: {
  success: boolean;
  error?: { issues: { path: PropertyKey[]; message: string }[] };
}) => Object.fromEntries((result.error?.issues ?? []).map((i) => [i.path.join("."), i.message]));

const values: QuoteValues = {
  service: "regular",
  size: 60,
  postalCode: "00100",
  name: "Testi Asiakas",
  email: "testi@example.com",
  phone: "",
  notes: "",
  website: "",
};

describe("quote form validation", () => {
  it("accepts a valid job", () => {
    expect(job.safeParse({ service: "regular", size: 60, postalCode: " 00100 " }).success).toBe(
      true,
    );
    expect(job.safeParse({ service: "windows", size: 12, postalCode: "33100" }).success).toBe(true);
  });

  it("checks the size against the service's limits", () => {
    expect(errorsOf(job.safeParse({ service: "regular", size: 5, postalCode: "00100" }))).toEqual({
      size: "size",
    });
    expect(errorsOf(job.safeParse({ service: "windows", size: 61, postalCode: "00100" }))).toEqual({
      size: "size",
    });
    expect(errorsOf(job.safeParse({ service: "moving", size: 40.5, postalCode: "00100" }))).toEqual(
      {
        size: "size",
      },
    );
    expect(
      errorsOf(job.safeParse({ service: "regular", size: Number.NaN, postalCode: "00100" })),
    ).toMatchObject({
      size: "size",
    });
  });

  it("needs a service and a five-digit postal code", () => {
    expect(errorsOf(job.safeParse({ service: "", size: 60, postalCode: "123" }))).toMatchObject({
      service: "required",
      postalCode: "postalCode",
    });
    expect(isPostalCode("00100")).toBe(true);
    expect(isPostalCode("0010")).toBe(false);
    expect(isPostalCode("AB100")).toBe(false);
  });

  it("checks contact details", () => {
    const bad = contactSchema.safeParse({
      name: "A",
      email: "not-an-email",
      phone: "12",
      notes: "x".repeat(1001),
      website: "",
    });
    expect(errorsOf(bad)).toEqual({
      name: "name",
      email: "email",
      phone: "phone",
      notes: "notesTooLong",
    });
    expect(contactSchema.safeParse({ ...values }).success).toBe(true);
  });

  it("accepts common phone formats only", () => {
    expect(isPhone("040 123 4567")).toBe(true);
    expect(isPhone("+358 40 123 4567")).toBe(true);
    expect(isPhone("(09) 123-456")).toBe(true);
    expect(isPhone("040 abc")).toBe(false);
    expect(isPhone("1234567890123456")).toBe(false);
  });

  it("validates the whole form in one go", () => {
    expect(makeQuoteSchema(pricing).safeParse(values).success).toBe(true);
  });
});

describe("service area", () => {
  it("accepts every code while no list exists", () => {
    expect(inServiceArea("99999")).toBe(true);
  });

  it("matches by prefix", () => {
    expect(inServiceArea("00510", ["00", "02"])).toBe(true);
    expect(inServiceArea("33100", ["00", "02"])).toBe(false);
  });
});

describe("Web3Forms payload", () => {
  it("carries the job and contact details, in Finnish", () => {
    const p = buildPayload({
      accessKey: "key",
      values: { ...values, phone: " 040 123 4567 ", notes: " Kissa kotona " },
      locale: "en",
      serviceName: "Kotisiivous",
      selection: null,
      estimate: null,
    });
    expect(p).toMatchObject({
      access_key: "key",
      subject: "Tarjouspyyntö: Kotisiivous, 60 m², 00100",
      name: "Testi Asiakas",
      email: "testi@example.com",
      Puhelin: "040 123 4567",
      Koko: "60 m²",
      Palvelualueella: "kyllä",
      Lisätiedot: "Kissa kotona",
      Kieli: "englanti",
    });
    expect(p).not.toHaveProperty("Arvio (laskuri)");
  });

  it("adds the calculator estimate when the visitor came from it", () => {
    const selection = {
      service: "moving" as const,
      size: 45,
      addons: { oven: 1, windows: 4 },
    };
    const result = calculateEstimate(selection, pricing);
    if (!result.ok) throw new Error("bad test input");
    const p = buildPayload({
      accessKey: "key",
      values: { ...values, service: "moving", size: 45 },
      locale: "fi",
      serviceName: "Muuttosiivous",
      selection,
      estimate: result.estimate,
    });
    expect(p).toMatchObject({
      Puhelin: "–",
      Lisätiedot: "–",
      Kieli: "suomi",
      Tiheys: "kertasiivous",
      Lisäpalvelut: "oven, windows × 4",
      Hinnasto: pricing.version,
    });
    expect(p["Arvio (laskuri)"]).toMatch(/^304,50\s€ \/ käynti, 7 h, sis\. ALV$/);
  });

  it("uses window units and marks no add-ons", () => {
    const selection = { service: "windows" as const, size: 10 };
    const result = calculateEstimate(selection, pricing);
    if (!result.ok) throw new Error("bad test input");
    const p = buildPayload({
      accessKey: "k",
      values: { ...values, service: "windows", size: 10 },
      locale: "fi",
      serviceName: "Ikkunanpesu",
      selection,
      estimate: result.estimate,
    });
    expect(p.Koko).toBe("10 ikkunaa");
    expect(p.Palvelualueella).toBe("kyllä");
    const outside = buildPayload({
      accessKey: "k",
      values,
      locale: "fi",
      serviceName: "Kotisiivous",
      selection: null,
      estimate: null,
      areaPrefixes: ["33"],
    });
    expect(outside.Palvelualueella).toBe("EI, tarkista");
    expect(p.Lisäpalvelut).toBe("–");
    expect(p["Arvio (laskuri)"]).toContain("2,5 h");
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
