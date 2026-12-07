import { useEffect, useRef, useState } from "react";
import { Link, catalogueBase, siteAssetsBase } from "@/catalogue-routing";
import {
  homepagePhoto,
  partPhotos,
  categoryPhoto,
  featuredParts,
  familyNotice,
  findCategory,
  findPart,
  sourcingPrefill,
  type FeaturedPart,
} from "@/lib/sourcing";
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Globe2,
  Menu,
  X,
  Mail,
  Phone,
  Clipboard,
  Truck,
  Layers,
  FileCheck2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  site,
  titleFor,
  searchCategories,
  emptyRfq,
  rfqSchema,
  fieldLabels,
  rfqText,
  handoffLinks,
  normalizeDigits,
  type Locale,
  type Rfq,
  type Category,
} from "@/lib/afra";
import credits from "@/content/photo-credits.json";

const photoFor = (path: string) => `${siteAssetsBase}/${path}`;
const logo = { url: `${siteAssetsBase}/assets/brand/afra-logo.png` };
const hero = { url: photoFor(homepagePhoto) };
const serviceIcons = [Globe2, Search, Layers, FileCheck2, Truck];
const optionalFields = new Set(["part", "model", "destination", "notes"]);
const fieldMax: Partial<Record<keyof Rfq, number>> = {
  item: 200,
  part: 100,
  quantity: 30,
  model: 200,
  destination: 200,
  name: 100,
  contact: 200,
  notes: 3000,
};

export function AfraWebsite({
  locale,
  onLocale,
  categoryId,
  partId,
}: {
  locale: Locale;
  onLocale: (locale: Locale) => void;
  categoryId?: string;
  partId?: string;
}) {
  const fa = locale === "fa";
  const t = (persian: string, english: string) => (fa ? persian : english);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const detailPart = partId ? findPart(partId) : undefined;
  const detailCategory = findCategory(detailPart?.category ?? categoryId ?? "");
  const isDetail = Boolean(categoryId || partId);
  const [rfqOpen, setRfqOpen] = useState(false);
  const [review, setReview] = useState(false);
  const [draft, setDraft] = useState<Rfq>({ ...emptyRfq });
  const [errors, setErrors] = useState<Partial<Record<keyof Rfq, string>>>({});
  const [copyStatus, setCopyStatus] = useState("");
  const [showCredits, setShowCredits] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const rfqPanelRef = useRef<HTMLDivElement>(null);
  const categories = searchCategories(query);
  const selectedCategory = site.categories.find((c) => c.id === draft.category);
  const Arrow = fa ? ChevronLeft : ArrowRight;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = fa ? "rtl" : "ltr";
    setCopyStatus("");
  }, [locale, fa]);
  useEffect(() => {
    if (rfqOpen) {
      rfqPanelRef.current?.scrollTo({ top: 0 });
      rfqPanelRef.current?.querySelector<HTMLElement>("[data-rfq-title]")?.focus();
    }
  }, [review, rfqOpen]);
  const startRfq = (selected?: Category, part?: FeaturedPart) => {
    if (selected) {
      const prefill = sourcingPrefill(selected.id, part, locale);
      setDraft((previous) => ({ ...previous, category: prefill.category, item: prefill.item }));
    }
    setReview(false);
    setCopyStatus("");
    setRfqOpen(true);
  };
  const setField = (key: keyof Rfq, value: string) => {
    setDraft((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: "" }));
  };
  const reviewRfq = (event: React.FormEvent) => {
    event.preventDefault();
    const result = rfqSchema.safeParse(draft);
    if (!result.success) {
      const next: Partial<Record<keyof Rfq, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof Rfq;
        next[key] =
          key === "quantity"
            ? t("مقدار باید عددی بزرگ‌تر از صفر باشد.", "Enter a quantity greater than zero.")
            : key === "contact"
              ? t(
                  "ایمیل یا شماره تماس معتبر وارد کنید.",
                  "Enter a valid email address or phone number.",
                )
              : t(
                  "این قسمت را تکمیل کنید و محدودیت طول را رعایت کنید.",
                  "Complete this field within the length limit.",
                );
      }
      setErrors(next);
      requestAnimationFrame(() =>
        formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    setDraft(result.data);
    setErrors({});
    setReview(true);
  };
  const copyRfq = async () => {
    try {
      await navigator.clipboard.writeText(rfqText(draft, locale));
      setCopyStatus(
        t(
          "متن استعلام کپی شد؛ هنوز ارسال نشده است.",
          "Quote request copied. Nothing has been sent.",
        ),
      );
    } catch {
      setCopyStatus(
        t(
          "کپی انجام نشد؛ متن زیر را انتخاب و کپی کنید.",
          "Copy was unavailable. Select and copy the text below.",
        ),
      );
    }
  };
  const renderField = (key: keyof Rfq, type = "text") => (
    <div className={`field ${key === "notes" ? "full-field" : ""}`} key={key}>
      <label htmlFor={`rfq-${key}`}>
        {fieldLabels[key][locale]}{" "}
        {optionalFields.has(key) ? (
          <span className="optional">{t("(اختیاری)", "(optional)")}</span>
        ) : (
          <span aria-hidden="true">*</span>
        )}
      </label>
      {key === "notes" ? (
        <textarea
          id={`rfq-${key}`}
          value={draft[key]}
          maxLength={fieldMax[key]}
          onChange={(e) => setField(key, e.target.value)}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `error-${key}` : undefined}
        />
      ) : (
        <input
          id={`rfq-${key}`}
          value={draft[key]}
          type={type}
          inputMode={key === "quantity" ? "decimal" : undefined}
          maxLength={fieldMax[key]}
          required={!optionalFields.has(key)}
          onChange={(e) => setField(key, e.target.value)}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `error-${key}` : undefined}
        />
      )}
      {errors[key] && (
        <p className="field-error" id={`error-${key}`} role="alert">
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <div lang={locale} dir={fa ? "rtl" : "ltr"}>
      <a className="skip-link" href="#main">
        {t("رفتن به محتوای اصلی", "Skip to content")}
      </a>
      <header className="header">
        <div className="container header-inner">
          <Link
            className="brand"
            to="/"
            search={{ lang: locale }}
            aria-label={site.company.name[locale]}
          >
            <img src={logo.url} alt="" width={150} height={58} />
            <span>
              <strong>{site.company.name[locale]}</strong>
            </span>
          </Link>
          <nav
            aria-label={t("ناوبری اصلی", "Main navigation")}
            className={`nav ${menu ? "open" : ""}`}
          >
            {[
              ["categories", t("حوزه‌های تأمین", "Sourcing categories")],
              ["capabilities", t("توانمندی‌ها", "Capabilities")],
              ["process", t("فرآیند همکاری", "Our process")],
              ["contact", t("تماس با افرا", "Contact")],
            ].map(([id, label]) => (
              <a
                key={id}
                href={isDetail ? `${catalogueBase}?lang=${locale}#${id}` : `#${id}`}
                onClick={() => setMenu(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <Button
              variant="ghost"
              aria-label={t("Switch to English", "تغییر به فارسی")}
              onClick={() => onLocale(fa ? "en" : "fa")}
            >
              <Globe2 size={15} />
              <span>{fa ? "EN" : "فا"}</span>
            </Button>
            <Button className="header-quote" onClick={() => startRfq(detailCategory, detailPart)}>
              {t("استعلام قیمت", "Request a quote")}
              <Arrow size={14} />
            </Button>
            <Button
              className="mobile-menu-button"
              variant="ghost"
              size="icon"
              aria-expanded={menu}
              aria-label={t("فهرست", "Menu")}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>
      <main id="main">
        {isDetail ? (
          detailCategory && (!partId || detailPart) ? (
            <>
              <div className="container detail-heading">
                <nav className="breadcrumbs" aria-label={t("مسیر صفحه", "Breadcrumbs")}>
                  <Link to="/" search={{ lang: locale }}>
                    {t("افرا", "Afra")}
                  </Link>
                  <span aria-hidden="true">/</span>
                  {detailPart ? (
                    <>
                      <Link
                        to="/categories/$categoryId"
                        params={{ categoryId: detailCategory.id }}
                        search={{ lang: locale }}
                      >
                        {titleFor(detailCategory, locale)}
                      </Link>
                      <span aria-hidden="true">/</span>
                    </>
                  ) : null}
                  <span aria-current="page">
                    {detailPart?.title[locale] ?? titleFor(detailCategory, locale)}
                  </span>
                </nav>
                <div className="detail-layout">
                  <div className="detail-visual">
                    {detailPart ? (
                      <PartPhoto
                        kind={detailPart.illustration}
                        label={detailPart.title[locale]}
                      />
                    ) : (
                      <CategoryVisual category={detailCategory} locale={locale} />
                    )}
                    <span className="visual-caption">
                      {t("نمونه خانواده تأمین", "Illustrative sourcing family")}
                    </span>
                  </div>
                  <div className="detail-copy">
                    <span className="eyebrow">
                      {t("بررسی نیاز و مشخصات", "REQUIREMENT & SPECIFICATION")}
                    </span>
                    <h1>{detailPart?.title[locale] ?? titleFor(detailCategory, locale)}</h1>
                    <p>{detailPart?.description[locale] ?? detailCategory.description[locale]}</p>
                    <p className="family-notice">{familyNotice[locale]}</p>
                    <Button size="lg" onClick={() => startRfq(detailCategory, detailPart)}>
                      {t("استعلام این خانواده", "Request a sourcing review")}
                      <Arrow />
                    </Button>
                  </div>
                </div>
              </div>
              <section className="section specification-band">
                <div className="container specification-layout">
                  <div>
                    <span className="eyebrow">
                      {t("۰۱ / خانواده‌های مرتبط", "01 / COMPONENT FAMILIES")}
                    </span>
                    <h2>{t("از کاربرد تا قطعه", "From application to component")}</h2>
                    <ul className="family-list">
                      {(detailPart?.families[locale] ?? detailCategory.items[locale]).map(
                        (item) => (
                          <li key={item}>{item}</li>
                        ),
                      )}
                    </ul>
                  </div>
                  <div>
                    <span className="eyebrow">
                      {t("۰۲ / مشخصات موردنیاز", "02 / TECHNICAL INPUT")}
                    </span>
                    <h2>{t("مبنای بررسی فنی", "A basis for technical review")}</h2>
                    {detailPart ? (
                      <ul className="family-list">
                        {detailPart.requirements[locale].map((requirement) => (
                          <li key={requirement}>{requirement}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="specification-text">{detailCategory.requirements[locale]}</p>
                    )}
                    <Button variant="outline" onClick={() => startRfq(detailCategory, detailPart)}>
                      {t("آماده‌سازی استعلام", "Prepare an inquiry")}
                      <Arrow />
                    </Button>
                  </div>
                </div>
              </section>
              <section className="section container">
                <div className="section-heading">
                  <h2>{t("خانواده‌های مرتبط", "Related sourcing families")}</h2>
                  <Link className="hero-browse" to="/" search={{ lang: locale }}>
                    {t("همه حوزه‌ها", "All categories")}
                    <Arrow size={16} />
                  </Link>
                </div>
                <div className="related-grid">
                  {featuredParts
                    .filter(
                      (part) =>
                        part.id !== detailPart?.id &&
                        (part.category === detailCategory.id || Boolean(detailPart)),
                    )
                    .map((part) => (
                      <Link
                        className="related-family"
                        key={part.id}
                        to="/parts/$partId"
                        params={{ partId: part.id }}
                        search={{ lang: locale }}
                      >
                        <PartPhoto kind={part.illustration} label={part.title[locale]} />
                        <h3>
                          {part.title[locale]}
                          <Arrow size={18} />
                        </h3>
                      </Link>
                    ))}
                  {site.categories
                    .filter((c) => c.id !== detailCategory.id)
                    .slice(0, 3)
                    .map((c) => (
                      <Link
                        className="related-family"
                        key={c.id}
                        to="/categories/$categoryId"
                        params={{ categoryId: c.id }}
                        search={{ lang: locale }}
                      >
                        <CategoryVisual category={c} locale={locale} />
                        <h3>
                          {titleFor(c, locale)}
                          <Arrow size={18} />
                        </h3>
                      </Link>
                    ))}
                </div>
              </section>
            </>
          ) : (
            <section className="section container missing-family">
              <h1>{t("این خانواده یافت نشد.", "Sourcing family not found.")}</h1>
              <Button asChild>
                <Link to="/" search={{ lang: locale }}>
                  {t("بازگشت به افرا", "Return to Afra")}
                </Link>
              </Button>
            </section>
          )
        ) : (
          <>
            <section className="hero" aria-labelledby="hero-title">
              <div className="hero-copy">
                <span className="eyebrow">
                  {t("معدن · ریل · صنعت", "MINING · RAIL · INDUSTRY")}
                </span>
                <h1 id="hero-title">{t("افرا تجارت ماد", "Afra Tejarat Mad")}</h1>
                <h2 className="hero-subtitle">
                  {t(
                    "تأمین تجهیزات، قطعات یدکی و مواد صنعتی",
                    "Equipment, spare parts & industrial materials",
                  )}
                </h2>
                <p>{site.hero.description[locale]}</p>
                <div className="hero-actions">
                  <Button size="lg" className="rfq-primary" onClick={() => startRfq()}>
                    {t("درخواست استعلام قیمت", "Request a quote")}
                    <Arrow />
                  </Button>
                  <a className="hero-browse" href="#categories">
                    {t("مشاهده حوزه‌های تأمین", "Browse categories")}
                  </a>
                </div>
              </div>
              <div className="hero-media">
                <img
                  className="hero-photo"
                  src={hero.url}
                  alt={t(
                    "فرآیند ذوب فلز در کوره صنعتی؛ تصویر نمونه کاربرد",
                    "Metal melting in an industrial furnace; illustrative application",
                  )}
                  fetchPriority="high"
                />
              </div>
            </section>
            <section
              id="categories"
              className="section container"
              aria-labelledby="categories-title"
            >
              <div className="section-heading">
                <div>
                  <h2 id="categories-title">
                    {t(
                      "نیاز صنعتی شما، نقطه شروع ماست.",
                      "Your industrial requirement. Our starting point.",
                    )}
                  </h2>
                  <p>
                    {t(
                      "حوزه موردنظر را انتخاب کنید؛ اقلام و مشخصات لازم برای استعلام را بررسی کنید.",
                      "Explore a category, review typical items and define the specifications for your inquiry.",
                    )}
                  </p>
                </div>
                <div className="search">
                  <Search />
                  <label className="sr-only" htmlFor="category-search">
                    {t("جست‌وجوی دسته‌ها و قطعات", "Search categories and parts")}
                  </label>
                  <input
                    id="category-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t(
                      "جست‌وجوی کالا، قطعه یا کاربرد…",
                      "Search items, parts or applications…",
                    )}
                    maxLength={150}
                  />
                </div>
              </div>
              <div aria-live="polite" className="sr-only">
                {categories.length} {t("دسته یافت شد", "categories found")}
              </div>
              {categories.length ? (
                <div className="category-grid">
                  {categories.map((c) => (
                    <article className="category" key={c.id}>
                      <Link
                        className="category-card"
                        to="/categories/$categoryId"
                        params={{ categoryId: c.id }}
                        search={{ lang: locale }}
                      >
                        <CategoryVisual category={c} locale={locale} />
                        <div className="category-top">
                          <h3>{titleFor(c, locale)}</h3>
                          <span className="category-number" dir="ltr">
                            {String(site.categories.indexOf(c) + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <p>{c.description[locale]}</p>
                        <span className="category-link">
                          {t("بررسی خانواده‌ها", "Explore families")}
                          <Arrow size={17} />
                        </span>
                      </Link>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <h3>{t("دسته‌ای پیدا نشد.", "No matching categories.")}</h3>
                  <p className="form-note">
                    {t(
                      "واژه دیگری جست‌وجو کنید یا نیاز خاص خود را برای ما شرح دهید.",
                      "Try another term, or describe your specific requirement.",
                    )}
                  </p>
                  <div className="form-actions justify-center">
                    <Button variant="outline" onClick={() => setQuery("")}>
                      {t("پاک‌کردن جست‌وجو", "Clear search")}
                    </Button>
                    <Button onClick={() => startRfq()}>
                      {t("درخواست استعلام قیمت", "Request a quote")}
                    </Button>
                  </div>
                </div>
              )}
            </section>
            <section id="featured-parts" className="section featured-section">
              <div className="container">
                <div className="section-heading">
                  <div>
                    <span className="eyebrow">
                      {t("شناخت اجزا، بررسی دقیق‌تر", "COMPONENT FOCUS")}
                    </span>
                    <h2>{t("قطعه، در بستر کاربردش.", "The component. In context.")}</h2>
                  </div>
                  <p className="featured-note">{familyNotice[locale]}</p>
                </div>
                <div className="featured-grid">
                  {featuredParts.map((part, index) => (
                    <Link
                      className="featured-part"
                      key={part.id}
                      to="/parts/$partId"
                      params={{ partId: part.id }}
                      search={{ lang: locale }}
                    >
                      <div className="part-art">
                        <span className="part-index">0{index + 1}</span>
                        <PartPhoto kind={part.illustration} label={part.title[locale]} />
                      </div>
                      <div className="featured-copy">
                        <span className="eyebrow">
                          {site.categories.find((category) => category.id === part.category)?.title[
                            locale
                          ] ?? part.category}
                        </span>
                        <h3>
                          {part.title[locale]}
                          <Arrow size={20} />
                        </h3>
                        <p>{part.description[locale]}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <p className="illustration-credit">{t("عکس‌ها برای شناخت خانوادهٔ قطعه‌اند. منابع و مجوزها در پایین صفحه آمده‌اند.", "Photos illustrate the part families. See sources and licenses in the footer.")}</p>
              </div>
            </section>
            <section id="capabilities" className="section capabilities">
              <div className="container capability-layout">
                <div className="capability-intro">
                  <h2>
                    {t(
                      "پیوند نیاز صنعتی با گزینه‌های تأمین.",
                      "Connecting industrial needs with sourcing possibilities.",
                    )}
                  </h2>
                  <p>{site.about.description[locale]}</p>
                  <p>{site.about.approach[locale]}</p>
                  <div className="markets">
                    {site.markets.map((m) => (
                      <span key={m.id} title={m.description[locale]}>
                        {m.title[locale]}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  {site.services.map((s, i) => {
                    const Icon = serviceIcons[i] ?? Globe2;
                    return (
                      <div className="service" key={s.icon}>
                        <Icon />
                        <div>
                          <h3>{s.title[locale]}</h3>
                          <p>{s.description[locale]}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
            <section id="process" className="section container">
              <div className="section-heading">
                <div>
                  <h2>
                    {t("مسیر روشن از استعلام تا تحویل.", "A clear path from inquiry to delivery.")}
                  </h2>
                </div>
                <Button variant="outline" onClick={() => startRfq()}>
                  {t("شروع با یک استعلام", "Start with an inquiry")}
                  <Arrow />
                </Button>
              </div>
              <div className="process-grid">
                {site.process.map((step, i) => (
                  <article className="process-step" key={step.title.en}>
                    <span className="step-num" dir="ltr">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3>{step.title[locale]}</h3>
                    <p>{step.description[locale]}</p>
                  </article>
                ))}
              </div>
            </section>
            <section id="contact" className="section contact-band">
              <div className="container contact-inner">
                <div>
                  <h2>
                    {t(
                      "درباره نیاز پروژه‌تان صحبت کنیم.",
                      "Let’s discuss your project requirement.",
                    )}
                  </h2>
                  <p className="form-note">
                    {t(
                      "شرح کالا، مقدار و مشخصات فنی را آماده کنید.",
                      "Prepare the item description, quantity and technical specifications.",
                    )}
                  </p>
                  <Button size="lg" onClick={() => startRfq()}>
                    {t("درخواست استعلام قیمت", "Request a quote")}
                    <Arrow />
                  </Button>
                </div>
                <div className="contact-details">
                  <a href="mailto:info@afratejaratmad.com" dir="ltr">
                    <Mail size={18} />
                    info@afratejaratmad.com
                  </a>
                  <a href="tel:+982166932283" dir="ltr">
                    <Phone size={18} />
                    +98 21 6693 2283
                  </a>
                  <p>{site.company.address[locale]}</p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <span>© {site.company.name[locale]}</span>
          <span>
            {t(
              "تصاویر نمونه کاربرد صنعتی‌اند؛ نشان‌دهنده موجودی یا وابستگی به سازنده نیستند.",
              "Industry photos are illustrative, not evidence of inventory or manufacturer affiliation.",
            )}
          </span>
          <div className="footer-links">
            <Button variant="ghost" size="sm" onClick={() => setShowCredits(true)}>
              {t("منابع تصاویر", "Photo credits")}
            </Button>
          </div>
        </div>
      </footer>

      <Dialog open={rfqOpen} onOpenChange={setRfqOpen}>
        <DialogContent
          ref={rfqPanelRef}
          className="dialog-panel"
          closeLabel={t("بستن پنجره", "Close dialog")}
          dir={fa ? "rtl" : "ltr"}
        >
          <DialogTitle data-rfq-title tabIndex={-1}>
            {review
              ? t("بازبینی استعلام", "Review your quote request")
              : t("درخواست استعلام قیمت", "Request a quote")}
          </DialogTitle>
          <DialogDescription>
            {review
              ? t(
                  "اطلاعات را بررسی کنید، سپس روش ارسال را انتخاب کنید.",
                  "Check your details, then choose how to hand off the request.",
                )
              : t(
                  "کالا و اطلاعات تماس را وارد کنید؛ پیش از ارسال، امکان بازبینی دارید.",
                  "Enter your requirement and contact details. You can review everything before handoff.",
                )}
          </DialogDescription>
          {!review ? (
            <form ref={formRef} onSubmit={reviewRfq} noValidate>
              <div className="form-grid">
                <div className="field full-field">
                  <label htmlFor="rfq-category">{fieldLabels.category[locale]}</label>
                  <select
                    id="rfq-category"
                    value={draft.category}
                    onChange={(e) => setField("category", e.target.value)}
                  >
                    <option value="">
                      {t("انتخاب دسته (اختیاری)", "Select a category (optional)")}
                    </option>
                    {site.categories.map((c) => (
                      <option value={c.id} key={c.id}>
                        {titleFor(c, locale)}
                      </option>
                    ))}
                  </select>
                </div>
                {renderField("item")}
                {renderField("part")}
                <div className="quantity-fields">
                  {renderField("quantity")}
                  <div className="field">
                    <label htmlFor="rfq-unit">{fieldLabels.unit[locale]} *</label>
                    <select
                      id="rfq-unit"
                      value={draft.unit}
                      required
                      onChange={(e) => setField("unit", e.target.value)}
                    >
                      <option value="pcs">{t("عدد", "pcs")}</option>
                      <option value="kg">{t("کیلوگرم", "kg")}</option>
                      <option value="tonne">{t("تن", "tonne")}</option>
                      <option value="metre">{t("متر", "metre")}</option>
                      <option value="litre">{t("لیتر", "litre")}</option>
                      <option value="set">{t("ست", "set")}</option>
                    </select>
                  </div>
                </div>
                {renderField("model")}
                {renderField("destination")}
                {renderField("name")}
                {renderField("contact")}
                {renderField("notes")}
              </div>
              <p className="form-note">
                {t(
                  "فیلدهای * الزامی‌اند. اطلاعات با تغییر زبان حفظ می‌شود. این فرم تا انتخاب روش ارسال، چیزی ارسال نمی‌کند.",
                  "Fields marked * are required. Language changes keep your entries. Nothing is sent until you choose a handoff action.",
                )}
              </p>
              <div className="form-actions">
                <Button type="submit">
                  {t("بازبینی درخواست", "Review request")}
                  <Arrow />
                </Button>
                <Button type="button" variant="outline" onClick={() => setRfqOpen(false)}>
                  {t("بستن", "Close")}
                </Button>
                <Button type="button" variant="ghost" onClick={() => onLocale(fa ? "en" : "fa")}>
                  <Globe2 />
                  {fa ? "English" : "فارسی"}
                </Button>
              </div>
            </form>
          ) : (
            <>
              <dl className="review-list">
                {Object.entries(draft)
                  .filter(([, value]) => value.trim())
                  .map(([key, value]) => (
                    <div key={key} className={key === "notes" ? "full-field" : ""}>
                      <dt>{fieldLabels[key as keyof Rfq][locale]}</dt>
                      <dd>
                        {key === "category"
                          ? selectedCategory
                            ? titleFor(selectedCategory, locale)
                            : value
                          : key === "quantity"
                            ? normalizeDigits(value)
                            : value}
                      </dd>
                    </div>
                  ))}
              </dl>
              <p className="review-note">
                {t(
                  "هنوز چیزی ارسال نشده است. ایمیل یا واتس‌اپ فقط با انتخاب شما باز می‌شود؛ ارسال نهایی را خودتان انجام می‌دهید. فایل‌های فنی را در پیام نهایی پیوست کنید.",
                  "Nothing has been sent. Email or WhatsApp opens only when you choose it; you send the final message yourself. Attach technical files in your final message.",
                )}
              </p>
              <div className="form-actions">
                <Button
                  onClick={() => {
                    window.location.href = handoffLinks(draft, locale).email;
                  }}
                >
                  <Mail />
                  {t("بازکردن ایمیل", "Open email draft")}
                </Button>
                <Button variant="outline" asChild>
                  <a
                    href={handoffLinks(draft, locale).whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("بازکردن واتس‌اپ", "Open WhatsApp")}
                    <ArrowUpRight />
                  </a>
                </Button>
                <Button variant="outline" onClick={copyRfq}>
                  <Clipboard />
                  {t("کپی متن", "Copy request")}
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    setReview(false);
                    setCopyStatus("");
                  }}
                >
                  {fa ? <ChevronRight /> : <ChevronLeft />}
                  {t("ویرایش", "Edit")}
                </Button>
                <Button variant="ghost" onClick={() => onLocale(fa ? "en" : "fa")}>
                  <Globe2 />
                  {fa ? "English" : "فارسی"}
                </Button>
              </div>
              <p className="form-note" role="status">
                {copyStatus}
              </p>
              {copyStatus.includes("unavailable") || copyStatus.includes("انجام نشد") ? (
                <textarea
                  className="w-full min-h-40 border border-input p-3"
                  aria-label={t("متن استعلام", "Quote request text")}
                  readOnly
                  value={rfqText(draft, locale)}
                />
              ) : null}
            </>
          )}
        </DialogContent>
      </Dialog>
      <Dialog open={showCredits} onOpenChange={setShowCredits}>
        <DialogContent
          className="dialog-panel"
          closeLabel={t("بستن پنجره", "Close dialog")}
          dir={fa ? "rtl" : "ltr"}
        >
          <DialogTitle>{t("منابع و مجوز تصاویر", "Photo sources & licenses")}</DialogTitle>
          <DialogDescription>
            {t(
              "تصاویر کاربرد صنعتی؛ تغییر اندازه و تبدیل به WebP، با برش احتمالی در نمایش.",
              "Illustrative industry photography. Resized and converted to WebP; display may crop.",
            )}
          </DialogDescription>
          {credits.photos
            .filter(
              (p) =>
                p.file === homepagePhoto ||
                Object.values(partPhotos).some((photo) => photo === p.file) ||
                site.categories.some((c) => categoryPhoto(c) === p.file),
            )
            .map((p) => (
              <div className="credit-row" key={p.file}>
                <strong>{p.title}</strong>
                <br />
                {p.author} ·{" "}
                <a href={p.source_url} target="_blank" rel="noreferrer">
                  {t("منبع", "Source")}
                </a>{" "}
                ·{" "}
                <a href={p.license_url} target="_blank" rel="noreferrer">
                  {p.license}
                </a>
                <p>{p.changes}</p>
              </div>
            ))}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CategoryVisual({ category, locale }: { category: Category; locale: Locale }) {
  const photo = categoryPhoto(category);
  if (!photo) return <PartPhoto kind="drill-bit" label={titleFor(category, locale)} />;
  return (
    <img
      className="category-photo"
      src={photoFor(photo)}
      alt={titleFor(category, locale)}
      loading="lazy"
      width={1000}
      height={670}
    />
  );
}

function PartPhoto({ kind, label }: { kind: FeaturedPart["illustration"]; label: string }) {
  return (
    <img className="part-illustration" src={photoFor(partPhotos[kind])} alt={label}
      loading="lazy" decoding="async" width={960} height={640} />
  );
}
