import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import Hero from "../components/home/Hero";
import ProductLines from "../components/home/ProductLines";
import FeaturedProducts from "../components/home/FeaturedProducts";
import Sectors from "../components/home/Sectors";
import Branding from "../components/home/Branding";
import WhyLors from "../components/home/WhyLors";
import About from "../components/home/About";
import QuoteForm from "../components/QuoteForm";

export default function HomePage() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = `LORS — ${t("hero.eyebrow")}`;
  }, [t]);

  return (
    <>
      <Hero />
      <ProductLines />
      <FeaturedProducts />
      <Sectors />
      <Branding />
      <WhyLors />
      <About />
      <QuoteForm />
    </>
  );
}