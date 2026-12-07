import { useEffect, useRef, useState } from "react";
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

const photoFor = (path: string) => `../${path}`;
const logo = { url: "../assets/brand/afra-logo.png" };
const hero = { url: photoFor(site.hero.image) };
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
}: {
  locale: Locale;
  onLocale: (locale: Locale) => void;
}) {
  const fa = locale === "fa";
  const t = (persian: string, english: string) => (fa ? persian : english);
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | null>(null);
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
  const startRfq = (selected?: Category) => {
    if (selected) setDraft((previous) => ({ ...previous, category: selected.id }));
    setCategory(null);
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
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>
            {t("تأمین بین‌المللی برای معدن و صنعت", "INTERNATIONAL SOURCING FOR MINING & INDUSTRY")}
          </span>
          <a href="mailto:info@afratejaratmad.com" dir="ltr">
            <Mail size={12} /> info@afratejaratmad.com
          </a>
        </div>
      </div>
      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#main" aria-label={site.company.name[locale]}>
            <img src={logo.url} alt="" width={57} height={57} />
            <span>
              <strong>{site.company.name[locale]}</strong>
              <small>{fa ? "AFRA TEJARAT MAD" : "INDUSTRIAL SOURCING & PROCUREMENT"}</small>
            </span>
          </a>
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
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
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
            <Button className="header-quote" onClick={() => startRfq()}>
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
        <section className="hero" aria-labelledby="hero-title">
          <img
            className="hero-photo"
            src={hero.url}
            alt={site.hero.imageAlt[locale]}
            fetchPriority="high"
          />
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">{site.hero.eyebrow[locale]}</div>
              <h1 id="hero-title">{site.company.name[locale]}</h1>
              <h2>
                {t(
                  "تأمین تجهیزات، قطعات یدکی و مواد صنعتی",
                  "Industrial equipment, spare parts and materials sourcing",
                )}
              </h2>
              <p>{site.hero.description[locale]}</p>
              <div className="hero-actions">
                <Button size="lg" onClick={() => startRfq()}>
                  {t("درخواست استعلام قیمت", "Request a quote")}
                  <Arrow />
                </Button>
                <Button size="lg" variant="heroOutline" asChild>
                  <a href="#categories">
                    {t("کاوش حوزه‌های تأمین", "Explore categories")}
                    <ArrowUpRight />
                  </a>
                </Button>
              </div>
            </div>
          </div>
          <div className="hero-foot">
            {t("معدن و صنعت / تأمین و تدارکات", "MINING & INDUSTRY / SOURCING & PROCUREMENT")}
          </div>
        </section>
        <div className="scope-strip">
          <div className="container scope-inner">
            <strong>
              {t(
                "از نیاز فنی تا هماهنگی تحویل",
                "From technical requirements to delivery coordination",
              )}
            </strong>
            <div className="scope-tags">
              <span>{t("تجهیزات و ماشین‌آلات", "Equipment & machinery")}</span>
              <span>{t("قطعات یدکی", "Spare parts")}</span>
              <span>{t("مواد صنعتی", "Industrial materials")}</span>
            </div>
          </div>
        </div>
        <section id="categories" className="section container" aria-labelledby="categories-title">
          <div className="section-heading">
            <div>
              <div className="kicker">{t("۰۱ / حوزه‌های تأمین", "01 / SOURCING CATEGORIES")}</div>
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
                  <img
                    className="category-photo"
                    src={photoFor(c.image)}
                    alt={titleFor(c, locale)}
                    loading="lazy"
                    width={400}
                    height={250}
                  />
                  <div className="category-top">
                    <h3>{titleFor(c, locale)}</h3>
                    <span className="category-number" dir="ltr">
                      {String(site.categories.indexOf(c) + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p>{c.description[locale]}</p>
                  <Button variant="ghost" className="category-link" onClick={() => setCategory(c)}>
                    {t("جزئیات و استعلام", "Details & inquiry")}
                    <Arrow />
                  </Button>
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
        <section id="capabilities" className="section capabilities">
          <div className="container capability-layout">
            <div className="capability-intro">
              <div className="kicker">{t("۰۲ / توانمندی‌های افرا", "02 / AFRA CAPABILITIES")}</div>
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
              <div className="kicker">
                {t("۰۳ / فرآیند همکاری", "03 / OUR PROCUREMENT PROCESS")}
              </div>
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
              <div className="kicker">{t("۰۴ / تماس با افرا", "04 / CONTACT AFRA")}</div>
              <h2>
                {t("درباره نیاز پروژه‌تان صحبت کنیم.", "Let’s discuss your project requirement.")}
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
            <a
              href="../"
              target="_blank"
              rel="noreferrer"
            >
              {t("سایت مرجع", "Original site")}
            </a>
          </div>
        </div>
      </footer>

      <Dialog
        open={Boolean(category)}
        onOpenChange={(open) => {
          if (!open) setCategory(null);
        }}
      >
        <DialogContent
          className="dialog-panel"
          closeLabel={t("بستن پنجره", "Close dialog")}
          dir={fa ? "rtl" : "ltr"}
        >
          {category && (
            <>
              <img
                className="detail-photo"
                src={photoFor(category.image)}
                alt={titleFor(category, locale)}
              />
              <DialogTitle>{titleFor(category, locale)}</DialogTitle>
              <DialogDescription>{category.description[locale]}</DialogDescription>
              <ul className="detail-list">
                {category.items[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="requirements">
                <h3>{t("راهنمای مشخصات موردنیاز", "What to include in your inquiry")}</h3>
                <p>{category.requirements[locale]}</p>
              </div>
              <Button onClick={() => startRfq(category)}>
                {t("استعلام این دسته", "Request a quote for this category")}
                <Arrow />
              </Button>
            </>
          )}
        </DialogContent>
      </Dialog>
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
              (p) => p.file === site.hero.image || site.categories.some((c) => c.image === p.file),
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
