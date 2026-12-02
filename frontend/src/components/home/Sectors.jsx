import { useTranslation } from "react-i18next";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { BottleIcon, CartIcon, CupIcon, StoreIcon } from "../ui/Icons";

const ICONS = [CartIcon, StoreIcon, BottleIcon, CupIcon];

export default function Sectors() {
  const { t } = useTranslation();
  const items = t("sectors.items", { returnObjects: true });

  return (
    <section aria-labelledby="sectors-title">
      <Container className="flex flex-col gap-9 py-16 sm:py-24">
        <SectionHeading id="sectors-title" eyebrow={t("sectors.eyebrow")} title={t("sectors.title")} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.isArray(items) &&
            items.map((item, index) => {
              const Icon = ICONS[index % ICONS.length];
              return (
                <div key={item.title} className="flex flex-col gap-3.5 rounded-2xl border border-line bg-white/60 p-7">
                  <Icon size={32} strokeWidth={1.6} className="text-brand-dark" />
                  <h3 className="font-display text-[19px] font-semibold">{item.title}</h3>
                  <p className="text-[15px] text-muted">{item.text}</p>
                </div>
              );
            })}
        </div>
      </Container>
    </section>
  );
}