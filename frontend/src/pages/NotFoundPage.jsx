import { useTranslation } from "react-i18next";
import Container from "../components/ui/Container";
import { ButtonLink } from "../components/ui/Button";

export default function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <Container className="flex flex-col items-start gap-5 py-24 sm:py-32">
      <span className="font-display text-6xl font-semibold text-brand">404</span>
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">{t("notFound.title")}</h1>
      <p className="text-muted">{t("notFound.text")}</p>
      <ButtonLink to="/">{t("notFound.back")}</ButtonLink>
    </Container>
  );
}