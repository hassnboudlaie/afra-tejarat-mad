import { emptyRfq, site, type Category, type Locale, type Rfq } from "./afra";

export const partPhotos = {
  crankshaft: "assets/photos/catalogue-crankshaft.webp",
  "drill-bit": "assets/photos/catalogue-corebits.webp",
  refractory: "assets/photos/refractories.webp",
} as const;
export const homepagePhoto = "assets/photos/refractories.webp";
// Avoid machinery photographs with visible third-party branding; keep source content intact.
export function categoryPhoto(category: Category): string | undefined {
  if (category.id === "mining") return undefined;
  if (category.id === "heavy-equipment") return "assets/photos/components.webp";
  return category.image;
}
export const featuredParts = [
  {
    id: "engine-crankshafts",
    category: "rail",
    illustration: "crankshaft",
    title: { fa: "میل‌لنگ‌های موتور", en: "Engine crankshafts" },
    description: {
      fa: "خانواده قطعات انتقال حرکت موتور برای بررسی نیازهای ریلی؛ تطبیق بر اساس نقشه و مشخصات فنی.",
      en: "An engine rotating-component family for rail requirements, reviewed against drawings and technical specifications.",
    },
    families: {
      fa: ["میل‌لنگ موتور", "یاتاقان‌های اصلی و متحرک", "اجزای مجموعه دوار"],
      en: [
        "Engine crankshafts",
        "Main and connecting-rod bearings",
        "Rotating assembly components",
      ],
    },
    requirements: {
      fa: [
        "نقشه و شماره فنی، در صورت وجود",
        "ابعاد ژورنال، کورس و تلرانس‌ها",
        "گرید متریال، عملیات حرارتی و مدارک بازرسی",
      ],
      en: [
        "Drawing and part reference, if available",
        "Journal dimensions, stroke and tolerances",
        "Material grade, heat treatment and inspection documents",
      ],
    },
  },
  {
    id: "diamond-core-drill-bits",
    category: "mining",
    illustration: "drill-bit",
    title: { fa: "سرمته‌های مغزه‌گیری الماسه", en: "Diamond core drill bits" },
    description: {
      fa: "خانواده ابزار مغزه‌گیری معدنی؛ انتخاب مشخصات با توجه به سازند، ابعاد و شرایط حفاری.",
      en: "A mining core-drilling tool family, specified around formation, dimensions and drilling conditions.",
    },
    families: {
      fa: ["سرمته مغزه‌گیری الماسه", "پوسته گشادکننده", "اجزای لوله مغزه‌گیر"],
      en: ["Diamond core drill bits", "Reaming shells", "Core-barrel components"],
    },
    requirements: {
      fa: [
        "قطر داخلی و خارجی و اتصال",
        "نوع سازند و سختی سنگ",
        "شرایط حفاری و الزامات ماتریس یا تاج",
      ],
      en: [
        "Inner and outer diameters and connection",
        "Formation type and rock hardness",
        "Drilling conditions and matrix or crown requirements",
      ],
    },
  },
  {
    id: "industrial-refractories",
    category: "refractories",
    illustration: "refractory",
    title: { fa: "نسوزهای صنعتی", en: "Industrial refractories" },
    description: {
      fa: "خانواده مواد و محصولات نسوز برای کاربردهای حرارتی؛ بررسی ترکیب، شرایط نصب و بهره‌برداری.",
      en: "A refractory material family for thermal applications, reviewed around composition, installation and service conditions.",
    },
    families: {
      fa: ["جرم‌های ریختنی نسوز", "ملات‌های نسوز", "قطعات شکل‌دار نسوز"],
      en: ["Refractory castables", "Refractory mortars", "Shaped refractory components"],
    },
    requirements: {
      fa: [
        "کاربرد، دمای کار و چرخه حرارتی",
        "ترکیب و خواص موردنیاز",
        "ابعاد یا مقدار، نصب و الزامات دیتاشیت",
      ],
      en: [
        "Application, operating temperature and thermal cycle",
        "Required composition and properties",
        "Dimensions or quantity, installation and datasheet requirements",
      ],
    },
  },
] as const;
export type FeaturedPart = (typeof featuredParts)[number];
export const familyNotice = {
  fa: "تطبیق فنی و امکان تأمین هر خانواده بر اساس مشخصات استعلام بررسی می‌شود.",
  en: "Technical fit and sourcing feasibility are reviewed for each inquiry.",
};
export function sourcingPrefill(
  categoryId: string,
  part: FeaturedPart | undefined,
  locale: Locale,
): Rfq {
  return { ...emptyRfq, category: categoryId, item: part?.title[locale] ?? "" };
}
export function findCategory(id: string) {
  return site.categories.find((category) => category.id === id);
}
export function findPart(id: string) {
  return featuredParts.find((part) => part.id === id);
}
