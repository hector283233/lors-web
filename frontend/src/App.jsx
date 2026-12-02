import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
// import { fetchProducts } from "./store/productsSlice";
import { fetchProducts } from "./store/productSlice";
import { LANGUAGES } from "./i18n";

export default function App() {
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();
  const { items, status, error } = useSelector((state) => state.products);

  // Reload products whenever the language changes
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch, i18n.language]);

  return (
    // <main className="mx-auto max-w-5xl px-6 py-12">
    //   <div className="flex items-center justify-between gap-4">
    //     <h1 className="font-display text-4xl font-semibold tracking-tight">{t("products")}</h1>
    //     <div className="flex gap-1 rounded-full border border-line bg-white p-1">
    //       <h1 className="sr-only">Language</h1>
    //       {LANGUAGES.map((lng) => (
    //         <button
    //           key={lng}
    //           onClick={() => i18n.changeLanguage(lng)}
    //           className={`h-9 min-w-10 rounded-full px-3 text-xs font-semibold uppercase ${
    //             i18n.language === lng ? "bg-ink text-white" : "text-muted"
    //           }`}
    //         >
    //           {lng}
    //         </button>
    //       ))}
    //     </div>
    //   </div>

    //   {status === "loading" && <p className="mt-8 text-muted">{t("loading")}</p>}
    //   {status === "failed" && (
    //     <p className="mt-8 text-red-700">
    //       {t("error")} {error}
    //     </p>
    //   )}

    //   <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    //     {items.map((product) => (
    //       <li key={product.id} className="rounded-2xl border border-line bg-white p-5">
    //         <p className="text-xs font-semibold uppercase tracking-wider text-muted">{product.category.name}</p>
    //         <h2 className="mt-1 font-display text-lg font-semibold">{product.name}</h2>
    //         <p className="font-mono text-sm text-muted">{product.model_code}</p>
    //         {product.temperature && (
    //           <span className="mt-3 inline-block rounded-full bg-ice px-3 py-1 text-xs font-semibold text-brand-dark">
    //             {product.temperature}
    //           </span>
    //         )}
    //       </li>
    //     ))}
    //   </ul>
    // </main>
    <main>
      <h1>Hello world</h1>
    </main>
  );
}