import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { AfraWebsite } from "@/components/afra-website";
import { titleFor, type Locale } from "@/lib/afra";
import { findCategory, findPart } from "@/lib/sourcing";
import { pageCategory, pagePart } from "./catalogue-routing";
import "./styles.css";

const localeKey = "afra-redesign-locale";
const metadata = {
  fa: {
    title: "افرا تجارت ماد | تأمین تجهیزات، قطعات یدکی و مواد صنعتی",
    description: "تأمین بین‌المللی تجهیزات، قطعات یدکی و مواد صنعتی با افرا تجارت ماد.",
  },
  en: {
    title: "Afra Tejarat Mad | Industrial Sourcing & Procurement",
    description: "Industrial equipment, spare parts and materials sourcing for mining and industry.",
  },
};

function getLocale(): Locale {
  const lang = new URLSearchParams(location.search).get("lang");
  if (lang === "fa" || lang === "en") return lang;
  try {
    return localStorage.getItem(localeKey) === "en" ? "en" : "fa";
  } catch {
    return "fa";
  }
}

function App() {
  const [locale, setLocale] = useState(getLocale);

  useEffect(() => {
    const category = pageCategory ? findCategory(pageCategory) : undefined;
    const part = pagePart ? findPart(pagePart) : undefined;
    const title = part?.title[locale] ?? (category ? titleFor(category, locale) : undefined);
    document.title = title ? `${title} | ${locale === "fa" ? "افرا تجارت ماد" : "Afra Tejarat Mad"}` : metadata[locale].title;
    const description = part?.description[locale] ?? category?.description[locale] ?? metadata[locale].description;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [locale]);

  function onLocale(next: Locale) {
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    history.replaceState(null, "", url);
    try {
      localStorage.setItem(localeKey, next);
    } catch {
      // The URL still preserves the selected language.
    }
    setLocale(next);
  }

  return <AfraWebsite locale={locale} onLocale={onLocale} categoryId={pageCategory} partId={pagePart} />;
}

createRoot(document.getElementById("root")!).render(<App />);
