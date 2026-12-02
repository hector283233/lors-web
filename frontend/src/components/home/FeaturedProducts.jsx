import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { fetchFeatured } from "../../store/catalogSlice";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { ButtonLink } from "../ui/Button";
import { ArrowRight } from "../ui/Icons";
import { ErrorMessage, Loading } from "../ui/Status";
import ProductCard from "../product/ProductCard";

export default function FeaturedProducts() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.catalog.featured);

  useEffect(() => {
    dispatch(fetchFeatured());
  }, [dispatch, i18n.language]);

  return (
    <section aria-labelledby="featured-title" className="border-y border-line bg-white">
      <Container className="flex flex-col gap-9 py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="featured-title" eyebrow={t("featured.eyebrow")} title={t("featured.title")} />
          <ButtonLink to="/products" variant="secondary" className="h-11 px-5 text-sm">
            {t("common.allProducts")} <ArrowRight size={14} strokeWidth={2} />
          </ButtonLink>
        </div>

        {status === "loading" && items.length === 0 && <Loading />}
        {status === "failed" && <ErrorMessage onRetry={() => dispatch(fetchFeatured())} />}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}