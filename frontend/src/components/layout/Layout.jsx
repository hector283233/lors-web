import { useEffect } from "react";
import { Outlet } from "react-router";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { fetchCategories } from "../../store/catalogSlice";
import { fetchSiteSettings } from "../../store/siteSlice";
import Header from "./Header";
import Footer from "./Footer";
import SnowBackground from "./SnowBackground";
import ScrollManager from "./ScrollManager";
import ProductModal from "../product/ProductModal";

export default function Layout() {
  const dispatch = useDispatch();
  const { i18n } = useTranslation();

  // Data used on every page: reload it when the language changes
  useEffect(() => {
    dispatch(fetchSiteSettings());
    dispatch(fetchCategories());
  }, [dispatch, i18n.language]);

  return (
    <div className="relative isolate flex min-h-screen flex-col overflow-x-clip">
      <SnowBackground />
      <ScrollManager />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ProductModal />
    </div>
  );
}