import { useState } from "react";
import { useTranslation } from "react-i18next";
import Container from "../ui/Container";
import { ButtonLink } from "../ui/Button";
import { ArrowRight, Snowflake } from "../ui/Icons";

export default function Hero() {
  const { t } = useTranslation();
  const [imageOk, setImageOk] = useState(true);

  return (
    <section className="pb-12 pt-10 sm:pb-16 sm:pt-16 lg:pt-20">
      <Container className="flex flex-col gap-10 lg:gap-14">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="flex min-w-0 max-w-3xl flex-[1_1_560px] flex-col gap-5">
            <span className="flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-brand-dark">
              <span className="h-0.5 w-6 bg-brand" />
              {t("hero.eyebrow")}
            </span>
            <h1 className="font-display text-[clamp(2.5rem,5.6vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              {t("hero.title")}
            </h1>
          </div>
          <div className="flex min-w-0 max-w-md flex-[1_1_340px] flex-col gap-6">
            <p className="text-[17px] text-muted">{t("hero.text")}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink to="/products">
                {t("hero.ctaProducts")} <ArrowRight size={16} strokeWidth={2} />
              </ButtonLink>
              <ButtonLink to="/#contact" variant="secondary">
                {t("hero.ctaQuote")}
              </ButtonLink>
            </div>
          </div>
        </div>

        {/* Put a wide photo of your units at public/images/hero.jpg. Until then a snowflake panel shows. */}
        <div className="relative h-[300px] overflow-hidden rounded-3xl bg-ice-panel sm:h-[400px] lg:h-[460px]">
          {imageOk ? (
            <img
              src="/images/hero.jpg"
              alt={t("hero.imageAlt")}
              onError={() => setImageOk(false)}
              className="h-full w-full object-cover"
            />
          ) : (
            <Snowflake className="absolute -right-10 -top-10 h-72 w-72 text-brand opacity-15 sm:h-96 sm:w-96" strokeWidth={2.4} />
          )}
          <span className="absolute left-5 top-5 rounded-full border border-line bg-white px-3.5 py-2 text-[13px] font-medium">
            {t("hero.range")}
          </span>
        </div>
      </Container>
    </section>
  );
}