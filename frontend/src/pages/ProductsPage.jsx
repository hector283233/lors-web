import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { fetchProducts } from "../store/catalogSlice";
import useDebounce from "../hooks/useDebounce";
import Container from "../components/ui/Container";
import { Button, ButtonLink, buttonClass } from "../components/ui/Button";
import { DownloadIcon, SearchIcon } from "../components/ui/Icons";
import { ErrorMessage, Loading } from "../components/ui/Status";
import ProductCard from "../components/product/ProductCard";

export default function ProductsPage() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filters live in the URL: /products?category=chest-freezers&search=400
  const category = searchParams.get("category") || "";
  const query = searchParams.get("search") || "";

  const [searchText, setSearchText] = useState(query);
  const debouncedSearch = useDebounce(searchText.trim());

  const categories = useSelector((state) => state.catalog.categories.items);
  const list = useSelector((state) => state.catalog.list);
  const site = useSelector((state) => state.site.data);

  useEffect(() => {
    document.title = `${t("products.title")} — LORS`;
  }, [t]);

  // Keep the search box in step when the URL changes (e.g. the Back button)
  useEffect(() => {
    setSearchText((current) => (current.trim() === query ? current : query));
  }, [query]);

  // Put the typed search into the URL once the visitor stops typing
  useEffect(() => {
    if (debouncedSearch === query) return;
    setSearchParams(
      (params) => {
        if (debouncedSearch) params.set("search", debouncedSearch);
        else params.delete("search");
        return params;
      },
      { replace: true }
    );
  }, [debouncedSearch]); // eslint-disable-line react-hooks/exhaustive-deps

  // Load the first page whenever the filters or the language change
  useEffect(() => {
    const request = dispatch(fetchProducts({ category, search: query, page: 1 }));
    return () => request.abort(); // ignore the old answer if filters change quickly
  }, [dispatch, category, query, i18n.language]);

  const selectCategory = (slug) =>
    setSearchParams((params) => {
      if (slug) params.set("category", slug);
      else params.delete("category");
      return params;
    });

  const loadMore = () => dispatch(fetchProducts({ category, search: query, page: list.page + 1 }));
  const retry = () => dispatch(fetchProducts({ category, search: query, page: 1 }));

  const chips = [
    { slug: "", name: t("products.all"), count: null },
    ...categories.map((item) => ({ slug: item.slug, name: item.name, count: item.product_count })),
  ];
  const refreshing = list.status === "loading" && !list.loadingMore;

  return (
    <>
      <section className="border-b border-line">
        <Container className="flex flex-wrap items-end justify-between gap-6 py-10 sm:py-14">
          <div className="flex min-w-0 max-w-2xl flex-col gap-3.5">
            <nav aria-label="Breadcrumb" className="flex gap-2 text-[13px] text-muted">
              <Link to="/" className="hover:text-ink">
                {t("nav.home")}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{t("products.title")}</span>
            </nav>
            <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{t("products.title")}</h1>
            <p className="text-muted">{t("products.intro")}</p>
          </div>
          {site?.catalogue_pdf && (
            <a href={site.catalogue_pdf} target="_blank" rel="noreferrer" className={buttonClass("secondary", "h-11 px-5 text-sm")}>
              <DownloadIcon size={16} strokeWidth={2} />
              {t("products.catalogue")}
            </a>
          )}
        </Container>
      </section>

      <section>
        <Container className="flex flex-col gap-6 pb-16 pt-8 sm:pb-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Category chips: scroll sideways on phones, wrap on larger screens */}
            <div
              role="group"
              aria-label={t("lines.title")}
              className="-mx-5 flex max-w-[calc(100%+2.5rem)] gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:max-w-full sm:flex-wrap sm:px-0"
            >
              {chips.map((chip) => {
                const active = chip.slug === category;
                return (
                  <button
                    key={chip.slug || "all"}
                    type="button"
                    onClick={() => selectCategory(chip.slug)}
                    aria-pressed={active}
                    className={`flex h-10 flex-none items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${
                      active ? "border-ink bg-ink text-white" : "border-line-strong hover:bg-white"
                    }`}
                  >
                    {chip.name}
                    {chip.count != null && <span className="text-xs opacity-70">{chip.count}</span>}
                  </button>
                );
              })}
            </div>

            <label className="flex h-11 w-full items-center gap-2.5 rounded-[10px] border border-line-strong bg-white px-3.5 sm:w-72">
              <SearchIcon size={16} className="flex-none text-muted" />
              <span className="sr-only">{t("products.search")}</span>
              <input
                type="search"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder={t("products.search")}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              />
            </label>
          </div>

          <p className="min-h-5 text-sm text-muted" aria-live="polite">
            {list.status === "succeeded" && t("products.count", { count: list.count })}
          </p>

          {list.status === "failed" && <ErrorMessage onRetry={retry} />}
          {refreshing && list.items.length === 0 && <Loading />}
          {list.status === "succeeded" && list.items.length === 0 && (
            <div className="rounded-2xl border border-dashed border-line-strong px-6 py-12 text-center text-muted">
              {t("products.empty")}
            </div>
          )}

          <div className={`grid gap-5 transition-opacity sm:grid-cols-2 lg:grid-cols-4 ${refreshing ? "opacity-60" : ""}`}>
            {list.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {list.hasMore && (
            <div className="flex justify-center pt-4">
              <Button variant="secondary" onClick={loadMore} disabled={list.loadingMore}>
                {list.loadingMore ? t("common.loading") : t("products.loadMore")}
              </Button>
            </div>
          )}
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] bg-ink p-7 text-white sm:p-11">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-2">
              <h2 className="font-display text-2xl font-semibold leading-snug sm:text-3xl">{t("products.customTitle")}</h2>
              <p className="text-band-muted">{t("products.customText")}</p>
            </div>
            <ButtonLink to="/#contact" variant="light">
              {t("products.customCta")}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}