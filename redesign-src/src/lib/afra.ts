import { z } from "zod";
import content from "../content/site.json";

export type Locale = "fa" | "en";
export const site = content;
export type Category = (typeof site.categories)[number];
export const categoryTitles: Record<string, { fa: string; en: string }> = {
  chemicals: { fa: "مواد شیمیایی معدن", en: "Mining Chemicals" },
  refractories: { fa: "مواد نسوز", en: "Refractories" },
  rail: { fa: "ریلی و لکوموتیو", en: "Rail & Locomotive" },
  special: { fa: "نیازهای ویژه صنعتی", en: "Special Industrial Requirements" },
};
export const titleFor = (category: Category, locale: Locale) =>
  (categoryTitles[category.id] ?? category.title)[locale];
export const normalizeDigits = (text: string) =>
  text
    .replace(/[۰-۹٠-٩]/g, (digit) =>
      String(
        "۰۱۲۳۴۵۶۷۸۹".includes(digit) ? "۰۱۲۳۴۵۶۷۸۹".indexOf(digit) : "٠١٢٣٤٥٦٧٨٩".indexOf(digit),
      ),
    )
    .replace(/٫/g, ".");
const normalizeSearch = (text: string) =>
  normalizeDigits(text)
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/‌/g, " ")
    .trim();
export function searchCategories(query: string) {
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  return site.categories.filter((category) => {
    const words = normalizeSearch(
      [
        titleFor(category, "fa"),
        titleFor(category, "en"),
        category.description.fa,
        category.description.en,
        ...category.items.fa,
        ...category.items.en,
        category.requirements.fa,
        category.requirements.en,
      ].join(" "),
    );
    return terms.every((term) => words.includes(term));
  });
}
export const rfqSchema = z.object({
  category: z.string().max(100),
  item: z.string().trim().min(1).max(200),
  part: z.string().trim().max(100),
  quantity: z
    .string()
    .trim()
    .max(30)
    .refine(
      (value) =>
        /^\d+(\.\d+)?$/.test(normalizeDigits(value)) &&
        Number(normalizeDigits(value)) > 0 &&
        Number.isFinite(Number(normalizeDigits(value))),
    ),
  unit: z.string().trim().min(1).max(40),
  model: z.string().trim().max(200),
  destination: z.string().trim().max(200),
  name: z.string().trim().min(1).max(100),
  contact: z
    .string()
    .trim()
    .min(1)
    .max(200)
    .refine(
      (value) =>
        z.email().safeParse(value).success || /^\+?[\d\s()-]{7,25}$/.test(normalizeDigits(value)),
    ),
  notes: z.string().trim().max(3000),
});
export type Rfq = z.infer<typeof rfqSchema>;
export const emptyRfq: Rfq = {
  category: "",
  item: "",
  part: "",
  quantity: "",
  unit: "pcs",
  model: "",
  destination: "",
  name: "",
  contact: "",
  notes: "",
};
export const fieldLabels: Record<keyof Rfq, { fa: string; en: string }> = {
  category: { fa: "دسته محصول", en: "Product category" },
  item: { fa: "نام کالا", en: "Item name" },
  part: { fa: "شماره فنی", en: "Part number" },
  quantity: { fa: "مقدار", en: "Quantity" },
  unit: { fa: "واحد", en: "Unit" },
  model: { fa: "مدل دستگاه", en: "Equipment model" },
  destination: { fa: "مقصد تحویل", en: "Delivery destination" },
  name: { fa: "نام و شرکت", en: "Name & company" },
  contact: { fa: "ایمیل یا شماره تماس", en: "Email or phone" },
  notes: { fa: "مشخصات فنی و توضیحات", en: "Specifications & notes" },
};
export function rfqText(input: Rfq, locale: Locale) {
  const data = rfqSchema.parse(input);
  const category = site.categories.find((c) => c.id === data.category);
  return [
    locale === "fa"
      ? "درخواست استعلام قیمت — افرا تجارت ماد"
      : "Request for quotation — Afra Tejarat Mad",
    ...Object.entries(data)
      .filter(([, value]) => value.trim())
      .map(
        ([key, value]) =>
          `${fieldLabels[key as keyof Rfq][locale]}: ${key === "category" && category ? titleFor(category, locale) : key === "quantity" ? normalizeDigits(value) : value}`,
      ),
  ].join("\n");
}
export function handoffLinks(input: Rfq, locale: Locale) {
  const text = rfqText(input, locale);
  const subject = locale === "fa" ? "استعلام قیمت — افرا تجارت ماد" : "RFQ — Afra Tejarat Mad";
  return {
    email: `mailto:info@afratejaratmad.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`,
    whatsapp: `https://wa.me/989122153235?text=${encodeURIComponent(text)}`,
  };
}
