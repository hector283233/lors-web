import { useTranslation } from "react-i18next";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

export default function WhyLors() {
  const { t } = useTranslation();
  const items = t("why.items", { returnObjects: true });

  return (
    <section aria-labelledby="why-title">
      <Container className="flex flex-col gap-10 py-16 sm:py-24">
        <SectionHeading id="why-title" eyebrow={t("why.eyebrow")} title={t("why.title")} />
        <div className="grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {Array.isArray(items) &&
            items.map((item, index) => (
              <div key={item.title} className="flex flex-col gap-3 bg-ice p-8">
                <span className="font-display text-sm text-brand-dark">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-[19px] font-semibold">{item.title}</h3>
                <p className="text-[15px] text-muted">{item.text}</p>
              </div>
            ))}
        </div>
      </Container>
    </section>
  );
}