import { describe, expect, it } from "vitest";
import {
  emptyRfq,
  handoffLinks,
  normalizeDigits,
  rfqSchema,
  searchCategories,
  site,
  titleFor,
} from "./afra";
const valid = {
  ...emptyRfq,
  category: "mining",
  item: "Filter & seal",
  quantity: "۲",
  name: "Test buyer",
  contact: "buyer@example.com",
};
describe("Afra procurement rules", () => {
  it("has the eight requested categories in source order", () => {
    expect(site.categories.map((c) => titleFor(c, "en"))).toEqual([
      "Mining & Drilling",
      "Heavy Equipment & Spare Parts",
      "Industrial Machinery",
      "Petrochemical & Piping",
      "Mining Chemicals",
      "Refractories",
      "Rail & Locomotive",
      "Special Industrial Requirements",
    ]);
  });
  it("searches localized names and technical keywords without sorting", () => {
    expect(searchCategories("زانتات").map((c) => c.id)).toEqual(["chemicals"]);
    expect(searchCategories("hydraulic").map((c) => c.id)).toEqual([
      "heavy-equipment",
      "industrial",
    ]);
    expect(searchCategories("zznonexistent")).toEqual([]);
  });
  it("accepts Persian and Arabic digits", () => {
    expect(normalizeDigits("۱۲٫۵")).toBe("12.5");
    expect(rfqSchema.safeParse({ ...valid, quantity: "٢" }).success).toBe(true);
  });
  it("requires positive quantity", () => {
    for (const quantity of ["0", "۰", "-1", "abc", "Infinity", "1e3"])
      expect(rfqSchema.safeParse({ ...valid, quantity }).success).toBe(false);
    expect(rfqSchema.safeParse(valid).success).toBe(true);
  });
  it("guards required item, unit, name and contact", () => {
    for (const field of ["item", "unit", "name", "contact"])
      expect(rfqSchema.safeParse({ ...valid, [field]: " " }).success).toBe(false);
  });
  it("allows optional part number, model and destination", () => {
    expect(rfqSchema.safeParse(valid).success).toBe(true);
  });
  it("validates email or phone and bounds notes", () => {
    expect(rfqSchema.safeParse({ ...valid, contact: "bad" }).success).toBe(false);
    expect(rfqSchema.safeParse({ ...valid, contact: "+۹۸۹۱۲۲۱۵۳۲۳۵" }).success).toBe(true);
    expect(rfqSchema.safeParse({ ...valid, notes: "x".repeat(3001) }).success).toBe(false);
  });
  it("encodes handoff to the exact official destinations", () => {
    const links = handoffLinks({ ...valid, notes: "A&B? #\nسلام" }, "en");
    const email = new URL(links.email);
    expect(email.pathname).toBe("info@afratejaratmad.com");
    expect(email.searchParams.get("body")).toContain("A&B? #\nسلام");
    const whatsapp = new URL(links.whatsapp);
    expect(whatsapp.pathname).toBe("/989122153235");
    expect(whatsapp.searchParams.get("text")).toContain("Quantity: 2");
  });
});
