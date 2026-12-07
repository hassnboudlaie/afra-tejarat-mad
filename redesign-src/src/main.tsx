import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { AfraWebsite } from "@/components/afra-website";
import type { Locale } from "@/lib/afra";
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
    document.title = metadata[locale].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", metadata[locale].description);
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

  return <AfraWebsite locale={locale} onLocale={onLocale} />;
}

createRoot(document.getElementById("root")!).render(<App />);
