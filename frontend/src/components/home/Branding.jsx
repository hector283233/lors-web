import { useState } from "react";
import { useTranslation } from "react-i18next";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { ButtonLink } from "../ui/Button";
import { CheckIcon, Snowflake } from "../ui/Icons";

export default function Branding() {
  const { t } = useTranslation();
  const [imageOk, setImageOk] = useState(true);
  const items = t("branding.items", { returnObjects: true });

  return (
    <section id="branding" className="bg-ink text-white">
      <Container className="flex flex-wrap items-center gap-10 py-16 sm:py-24 lg:gap-20">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-6">
          <SectionHeading eyebrow={t("branding.eyebrow")} title={t("branding.title")} onDark />
          <p className="max-w-lg text-band-muted">{t("branding.text")}</p>
          <ul className="flex flex-col border-t border-band-line">
            {Array.isArray(items) &&
              items.map((item) => (
                <li key={item} className="flex items-center gap-3 border-b border-band-line py-3.5">
                  <CheckIcon size={18} strokeWidth={2} className="flex-none text-band-accent" />
                  {item}
                </li>
              ))}
          </ul>
          <div>
            <ButtonLink to="/#contact" variant="light">
              {t("branding.cta")}
            </ButtonLink>
          </div>
        </div>

        {/* Put a photo of a branded unit at public/images/branding.jpg */}
        <div className="relative h-80 min-w-0 flex-[1_1_420px] overflow-hidden rounded-3xl bg-[#13293a] sm:h-[460px]">
          {imageOk ? (
            <img
              src="/images/branding.jpg"
              alt={t("branding.imageAlt")}
              onError={() => setImageOk(false)}
              className="h-full w-full object-cover"
            />
          ) : (
            <Snowflake className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 text-band-accent opacity-25" strokeWidth={2} />
          )}
        </div>
      </Container>
    </section>
  );
}