import { useTranslation } from "react-i18next";
import useProductModal from "../../hooks/useProductModal";
import TemperatureBadge from "../ui/TemperatureBadge";
import { ArrowRight } from "../ui/Icons";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }) {
  const { t } = useTranslation();
  const { open } = useProductModal();

  return (
    // The button inside the title stretches over the whole card (after:absolute), so the card is clickable
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(11,27,38,0.45)] has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-brand">
      <div className="relative">
        <ProductImage src={product.main_image} alt={product.name} className="h-60 w-full p-4" />
        <TemperatureBadge
          value={product.temperature}
          temperatureClass={product.temperature_class}
          className="absolute left-3.5 top-3.5"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">{product.category?.name}</span>
        <h3 className="font-display text-lg font-semibold leading-snug">
          <button
            type="button"
            onClick={() => open(product.slug)}
            className="text-left after:absolute after:inset-0 focus-visible:outline-none"
          >
            {product.name}
          </button>
        </h3>
        <span className="font-mono text-[13px] text-muted">{product.model_code}</span>
        {product.key_properties.length > 0 && (
          <dl className="mt-2.5 border-t border-line">
            {product.key_properties.map((prop) => (
              <div key={prop.name} className="flex justify-between gap-3 border-b border-line py-2 text-[13px]">
                <dt className="text-muted">{prop.name}</dt>
                <dd className="text-right font-semibold">{prop.display}</dd>
              </div>
            ))}
          </dl>
        )}
        <span className="mt-auto flex items-center gap-1.5 pt-3 text-sm font-semibold text-brand-dark">
          {t("common.viewDetails")}
          <ArrowRight size={14} strokeWidth={2} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}