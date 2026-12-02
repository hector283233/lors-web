import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { fetchCategories } from "../../store/catalogSlice";
import Container from "../ui/Container";
import { ArrowRight } from "../ui/Icons";
import { ErrorMessage, Loading } from "../ui/Status";
import ProductImage from "../product/ProductImage";

export default function ProductLines() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.catalog.categories);

  return (
    <section aria-labelledby="lines-title" className="pb-16 pt-6 sm:pb-24">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="lines-title" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {t("lines.title")}
          </h2>
          <Link to="/products" className="flex min-h-11 items-center gap-2 text-[15px] font-semibold text-brand-dark hover:underline">
            {t("lines.browse")} <ArrowRight size={16} strokeWidth={2} />
          </Link>
        </div>

        {status === "loading" && items.length === 0 && <Loading />}
        {status === "failed" && <ErrorMessage onRetry={() => dispatch(fetchCategories())} />}

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {items.map((category) => (
            <Link
              key={category.slug}
              to={`/products?category=${category.slug}`}
              className="flex flex-col gap-3.5 rounded-2xl border border-line bg-white p-3 pb-4 transition hover:-translate-y-0.5 hover:border-line-strong"
            >
              <ProductImage src={category.image} className="h-36 w-full rounded-xl" iconSize={44} />
              <div className="flex flex-col px-1">
                <span className="text-[15px] font-semibold leading-snug">{category.name}</span>
                <span className="text-[13px] text-muted">{t("lines.models", { count: category.product_count })}</span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}