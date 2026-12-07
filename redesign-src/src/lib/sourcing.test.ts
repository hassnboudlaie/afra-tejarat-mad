import { describe, expect, it } from "vitest";
import {
  featuredParts,
  findCategory,
  findPart,
  categoryPhoto,
  sourcingPrefill,
} from "@/lib/sourcing";

describe("Illustrative sourcing-family RFQs", () => {
  it("prefills rail for engine crankshafts without inventing a model or part number", () => {
    const prefill = sourcingPrefill("rail", findPart("engine-crankshafts"), "en");
    expect(prefill.category).toBe("rail");
    expect(prefill.item).toBe("Engine crankshafts");
    expect(prefill.part).toBe("");
    expect(prefill.model).toBe("");
    expect(prefill.quantity).toBe("");
  });
  it("prefills mining for diamond core drill bits in both languages", () => {
    const part = findPart("diamond-core-drill-bits");
    expect(sourcingPrefill("mining", part, "en").item).toBe("Diamond core drill bits");
    expect(sourcingPrefill("mining", part, "fa").item).toBe("سرمته‌های مغزه‌گیری الماسه");
    expect(sourcingPrefill("mining", part, "fa").category).toBe("mining");
  });
  it("prefills refractories for industrial refractories", () => {
    expect(
      sourcingPrefill("refractories", findPart("industrial-refractories"), "en"),
    ).toMatchObject({ category: "refractories", item: "Industrial refractories" });
  });
  it("preserves a category-only inquiry without inventing an item", () => {
    expect(sourcingPrefill("piping", undefined, "fa")).toMatchObject({
      category: "piping",
      item: "",
      quantity: "",
      model: "",
    });
  });
  it("maps the three featured families to the requested sourcing categories", () => {
    expect(featuredParts.map((part) => [part.id, part.category])).toEqual([
      ["engine-crankshafts", "rail"],
      ["diamond-core-drill-bits", "mining"],
      ["industrial-refractories", "refractories"],
    ]);
  });
  it("does not use branded machinery photographs for mining and heavy equipment", () => {
    const mining = findCategory("mining");
    const heavy = findCategory("heavy-equipment");
    expect(mining && categoryPhoto(mining)).toBeUndefined();
    expect(heavy && categoryPhoto(heavy)).toBe("assets/photos/components.webp");
  });
});
