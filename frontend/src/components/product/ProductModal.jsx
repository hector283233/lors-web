import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import useProductModal from "../../hooks/useProductModal";
import { fetchProduct, productKey } from "../../store/productSlice";
import { Button, buttonClass } from "../ui/Button";
import { CloseIcon, DownloadIcon } from "../ui/Icons";
import { ErrorMessage, Loading } from "../ui/Status";
import TemperatureBadge from "../ui/TemperatureBadge";
import ProductImage from "./ProductImage";

export default function ProductModal() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { slug, close } = useProductModal();
  const lang = i18n.resolvedLanguage || i18n.language;
  const key = slug ? productKey(lang, slug) : null;
  const product = useSelector((state) => (key ? state.product.byKey[key] : null));
  const status = useSelector((state) => (key ? state.product.status[key] : null));
  const [activeImage, setActiveImage] = useState(0);
  const closeButton = useRef(null);

  // Always call the latest close() from the keyboard handler
  const closeRef = useRef(close);
  closeRef.current = close;

  // Load the product (skipped if it is already cached for this language)
  useEffect(() => {
    if (slug) dispatch(fetchProduct({ slug, lang }));
  }, [dispatch, slug, lang]);

  useEffect(() => {
    setActiveImage(0);
  }, [slug]);

  // While open: stop the page behind from scrolling, close on Escape, focus the close button
  useEffect(() => {
    if (!slug) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [slug]);

  if (!slug) return null;

  const images = product?.images ?? [];
  const current = images[activeImage];
  const highlights = product
    ? [
        ...(product.temperature ? [{ name: t("product.temperature"), display: product.temperature }] : []),
        ...product.key_properties,
      ]
    : [];
  const propertyCount = product
    ? product.property_groups.reduce((sum, group) => sum + group.properties.length, 0)
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(4,12,18,0.62)] sm:p-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close(); // click on the dark area closes
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-title"
        className="flex h-full w-full max-w-[1120px] flex-col overflow-hidden bg-white shadow-2xl sm:h-[min(860px,calc(100vh-4rem))] sm:rounded-[20px]"
      >
        {/* Top bar */}
        <div className="flex h-16 flex-none items-center justify-between gap-4 border-b border-line pl-6 pr-4">
          <span className="truncate text-[13px] text-muted">
            {t("nav.products")}
            {product && (
              <>
                {" / "}
                {product.category.name}
                {" / "}
                <span className="font-medium text-ink">{product.model_code}</span>
              </>
            )}
          </span>
          <button
            ref={closeButton}
            type="button"
            onClick={close}
            aria-label={t("product.close")}
            className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-line hover:bg-ice"
          >
            <CloseIcon size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Scrolling content */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          {status === "failed" && (
            <div className="p-6">
              <ErrorMessage onRetry={() => dispatch(fetchProduct({ slug, lang }))} />
            </div>
          )}
          {!product && status !== "failed" && <Loading className="justify-center" />}

          {product && (
            <div className="flex flex-wrap gap-8 p-5 sm:p-7">
              {/* Gallery */}
              <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3">
                <div className="relative">
                  <ProductImage
                    src={current?.image}
                    alt={current?.alt || product.name}
                    className="h-[300px] w-full rounded-2xl p-6 sm:h-[440px]"
                    iconSize={80}
                  />
                  <TemperatureBadge
                    value={product.temperature}
                    temperatureClass={product.temperature_class}
                    className="absolute left-4 top-4"
                  />
                </div>
                {images.length > 1 && (
                  <div role="group" aria-label={t("product.gallery")} className="grid grid-cols-4 gap-2.5">
                    {images.map((image, index) => (
                      <button
                        key={image.id}
                        type="button"
                        onClick={() => setActiveImage(index)}
                        aria-label={t("product.photo", { n: index + 1 })}
                        aria-pressed={index === activeImage}
                        className={`h-[68px] overflow-hidden rounded-[10px] border-2 bg-ice-panel ${
                          index === activeImage ? "border-brand-dark" : "border-transparent"
                        }`}
                      >
                        <img src={image.image} alt="" className="h-full w-full object-contain" />
                      </button>
                    ))}
                  </div>
                )}
                {images.length === 0 && <p className="text-center text-[13px] text-muted">{t("product.noPhoto")}</p>}
              </div>

              {/* Details */}
              <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
                <div className="flex flex-col gap-2.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-dark">
                    {product.category.name}
                  </span>
                  <h2 id="product-title" className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold leading-tight tracking-tight">
                    {product.name}
                  </h2>
                  <span className="self-start rounded-md bg-ice-panel px-2.5 py-1 font-mono text-[13px]">
                    {t("product.model")} {product.model_code}
                  </span>
                  {(product.description || product.short_description) && (
                    <p className="mt-1 whitespace-pre-line text-[15px] text-muted">
                      {product.description || product.short_description}
                    </p>
                  )}
                </div>

                {highlights.length > 0 && (
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {highlights.map((item) => (
                      <div key={item.name} className="flex flex-col gap-1 rounded-xl border border-line px-4 py-3.5">
                        <span className="font-display text-lg font-semibold leading-tight">{item.display}</span>
                        <span className="text-xs text-muted">{item.name}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-baseline justify-between gap-3 pt-2">
                  <h3 className="font-display text-xl font-semibold">{t("product.specs")}</h3>
                  <span className="text-[13px] text-muted">{t("product.properties", { count: propertyCount })}</span>
                </div>

                {/* Only the groups and properties this product has */}
                <div className="flex flex-col gap-5">
                  {product.property_groups.map((group) => (
                    <div key={group.name}>
                      <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-muted">{group.name}</h4>
                      <dl className="border-t border-line">
                        {group.properties.map((prop) => (
                          <div key={prop.name} className="flex justify-between gap-5 border-b border-line py-2.5 text-sm">
                            <dt className="text-muted">{prop.name}</dt>
                            <dd className="text-right font-semibold">{prop.display}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        {product && (
          <div className="flex flex-none flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-3.5">
            <span className="hidden text-[13px] text-muted sm:block">{t("product.custom")}</span>
            <div className="flex w-full flex-wrap gap-2.5 sm:w-auto">
              {product.spec_sheet && (
                <a
                  href={product.spec_sheet}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonClass("secondary", "h-11 flex-1 px-4 text-sm sm:flex-none")}
                >
                  <DownloadIcon size={16} strokeWidth={2} />
                  {t("product.specSheet")}
                </a>
              )}
              <Button className="h-11 flex-1 px-5 text-sm sm:flex-none" onClick={() => navigate(`/?quote=${product.slug}#contact`)}>
                {t("product.quote")}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}