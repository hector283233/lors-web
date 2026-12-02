import { useState } from "react";
import { useSearchParams } from "react-router";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { sendQuote } from "../api/catalog";
import Container from "./ui/Container";
import { Button } from "./ui/Button";
import { CheckIcon, CloseIcon } from "./ui/Icons";

const EMPTY = { name: "", company: "", phone: "", email: "", category: "", quantity: "", message: "", website: "" };

const inputClass = (hasError) =>
  `w-full rounded-[10px] border bg-white px-3.5 text-[15px] text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20 ${
    hasError ? "border-red-600" : "border-line-strong"
  }`;

function Field({ label, error, className = "", children }) {
  return (
    <label className={`flex flex-col gap-1.5 text-[13px] font-semibold ${className}`}>
      {label}
      {children}
      {error && <span className="font-medium text-red-700">{error}</span>}
    </label>
  );
}

export default function QuoteForm() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const productSlug = searchParams.get("quote"); // set by "Request a quote" in the product pop-up
  const categories = useSelector((state) => state.catalog.categories.items);
  const site = useSelector((state) => state.site.data);

  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error | throttled

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const removeProduct = () =>
    setSearchParams((params) => {
      params.delete("quote");
      return params;
    });

  const handleSubmit = async (event) => {
    event.preventDefault();

    const missing = {};
    if (!form.name.trim()) missing.name = t("quote.required");
    if (!form.phone.trim()) missing.phone = t("quote.required");
    if (Object.keys(missing).length > 0) {
      setErrors(missing);
      return;
    }

    setStatus("sending");
    try {
      await sendQuote({
        name: form.name.trim(),
        company: form.company.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        category: form.category || null,
        product: productSlug || null,
        quantity: form.quantity ? Number(form.quantity) : null,
        message: form.message.trim(),
        website: form.website, // spam trap, stays empty for real visitors
      });
      setForm(EMPTY);
      setErrors({});
      setStatus("sent");
      if (productSlug) removeProduct();
    } catch (error) {
      const response = error.response;
      if (response?.status === 429) {
        setStatus("throttled");
        return;
      }
      // Show Django's messages next to the matching fields
      if (response?.status === 400 && response.data && typeof response.data === "object") {
        const fieldErrors = {};
        Object.entries(response.data).forEach(([field, messages]) => {
          fieldErrors[field] = Array.isArray(messages) ? messages.join(" ") : String(messages);
        });
        setErrors(fieldErrors);
      }
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="pb-16 sm:pb-24">
      <Container>
        <div className="flex flex-wrap gap-10 rounded-3xl bg-ice-panel p-7 sm:p-12 lg:gap-16">
          <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-4">
            <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{t("quote.title")}</h2>
            <p className="text-muted">{t("quote.text")}</p>
            <div className="flex flex-col gap-2 pt-2 text-[15px]">
              {site?.phone && (
                <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="font-semibold hover:text-brand-dark">
                  {site.phone}
                </a>
              )}
              {site?.email && (
                <a href={`mailto:${site.email}`} className="text-muted hover:text-ink">
                  {site.email}
                </a>
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="relative grid min-w-0 flex-[2_1_480px] gap-3.5 sm:grid-cols-2">
            {productSlug && (
              <div className="flex items-center justify-between gap-3 rounded-[10px] border border-line-strong bg-white px-3.5 py-2.5 text-sm sm:col-span-2">
                <span>
                  {t("quote.product")}: <strong className="font-mono">{productSlug.toUpperCase()}</strong>
                  {errors.product && <span className="ml-2 text-red-700">{errors.product}</span>}
                </span>
                <button type="button" onClick={removeProduct} aria-label={t("quote.removeProduct")} className="text-muted hover:text-ink">
                  <CloseIcon size={16} strokeWidth={2} />
                </button>
              </div>
            )}

            <Field label={`${t("quote.name")} *`} error={errors.name}>
              <input name="name" value={form.name} onChange={update} autoComplete="name" className={`h-12 ${inputClass(errors.name)}`} />
            </Field>
            <Field label={t("quote.company")} error={errors.company}>
              <input name="company" value={form.company} onChange={update} autoComplete="organization" className={`h-12 ${inputClass(errors.company)}`} />
            </Field>
            <Field label={`${t("quote.phone")} *`} error={errors.phone}>
              <input name="phone" type="tel" value={form.phone} onChange={update} autoComplete="tel" className={`h-12 ${inputClass(errors.phone)}`} />
            </Field>
            <Field label={t("quote.email")} error={errors.email}>
              <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" className={`h-12 ${inputClass(errors.email)}`} />
            </Field>
            <Field label={t("quote.category")} error={errors.category}>
              <select name="category" value={form.category} onChange={update} className={`h-12 ${inputClass(errors.category)}`}>
                <option value="">{t("quote.anyCategory")}</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.slug}>
                    {category.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={t("quote.quantity")} error={errors.quantity}>
              <input name="quantity" type="number" min="1" value={form.quantity} onChange={update} className={`h-12 ${inputClass(errors.quantity)}`} />
            </Field>
            <Field label={t("quote.message")} error={errors.message} className="sm:col-span-2">
              <textarea name="message" rows={3} value={form.message} onChange={update} className={`resize-y py-3 ${inputClass(errors.message)}`} />
            </Field>

            {/* Spam trap: hidden from people, bots fill it in */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
              <span className="text-[13px] text-muted">{t("quote.privacy")}</span>
              <Button type="submit" disabled={status === "sending"}>
                {status === "sending" ? t("quote.sending") : t("quote.send")}
              </Button>
            </div>

            <div aria-live="polite" className="sm:col-span-2">
              {status === "sent" && (
                <p className="flex items-center gap-2.5 rounded-[10px] bg-white p-4 text-[15px] font-medium text-frost">
                  <CheckIcon size={18} strokeWidth={2.2} />
                  {t("quote.success")}
                </p>
              )}
              {status === "error" && <p className="rounded-[10px] bg-white p-4 text-[15px] text-red-700">{t("quote.error")}</p>}
              {status === "throttled" && <p className="rounded-[10px] bg-white p-4 text-[15px] text-red-700">{t("quote.tooMany")}</p>}
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}