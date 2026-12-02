import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

// Site settings field -> translation key for its label
const FIGURES = [
  ["years_in_production", "about.years"],
  ["units_per_year", "about.units"],
  ["models_in_range", "about.models"],
  ["retail_clients", "about.clients"],
];

export default function About() {
  const { t } = useTranslation();
  const site = useSelector((state) => state.site.data);
  const figures = FIGURES.filter(([field]) => site?.[field]);

  return (
    <section id="about" className="border-t border-line">
      <Container className="flex flex-wrap gap-10 py-16 sm:py-24 lg:gap-20">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
          <SectionHeading eyebrow={t("about.eyebrow")} title={t("about.title")} />
          <p className="max-w-xl text-muted">{t("about.text")}</p>
        </div>
        {figures.length > 0 && (
          <div className="grid min-w-0 flex-[1_1_420px] grid-cols-2 gap-px self-start overflow-hidden rounded-[20px] border border-line bg-line">
            {figures.map(([field, label]) => (
              <div key={field} className="flex flex-col gap-1 bg-ice p-7">
                <span className="font-display text-[clamp(1.9rem,3vw,2.5rem)] font-semibold">{site[field]}</span>
                <span className="text-sm text-muted">{t(label)}</span>
              </div>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}