import { Link } from "react-router";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import logo from "../../assets/lors-logo.png";
import Container from "../ui/Container";

export default function Footer() {
  const { t } = useTranslation();
  const site = useSelector((state) => state.site.data);
  const categories = useSelector((state) => state.catalog.categories.items);

  return (
    <footer className="border-t border-line bg-ice">
      <Container className="flex flex-col gap-12 pb-8 pt-16">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <img src={logo} alt="LORS" className="h-10 w-auto self-start" />
            <p className="max-w-64 text-sm text-muted">{t("footer.tagline")}</p>
          </div>

          <nav aria-label={t("footer.products")} className="flex flex-col gap-2.5 text-sm">
            <span className="font-semibold">{t("footer.products")}</span>
            {categories.map((category) => (
              <Link key={category.slug} to={`/products?category=${category.slug}`} className="text-muted hover:text-ink">
                {category.name}
              </Link>
            ))}
          </nav>

          <nav aria-label={t("footer.company")} className="flex flex-col gap-2.5 text-sm">
            <span className="font-semibold">{t("footer.company")}</span>
            <Link to="/#about" className="text-muted hover:text-ink">{t("nav.about")}</Link>
            <Link to="/#branding" className="text-muted hover:text-ink">{t("nav.branding")}</Link>
            <Link to="/#contact" className="text-muted hover:text-ink">{t("nav.quote")}</Link>
          </nav>

          <div className="flex flex-col gap-2.5 text-sm">
            <span className="font-semibold">{t("footer.contacts")}</span>
            {site?.phone && (
              <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="text-muted hover:text-ink">
                {site.phone}
              </a>
            )}
            {site?.email && (
              <a href={`mailto:${site.email}`} className="text-muted hover:text-ink">
                {site.email}
              </a>
            )}
            {site?.address && <span className="text-muted">{site.address}</span>}
            {site?.working_hours && <span className="text-muted">{site.working_hours}</span>}
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-[13px] text-muted">
          <span>
            © {new Date().getFullYear()} LORS. {t("footer.rights")}
          </span>
          <div className="flex gap-5">
            {site?.instagram_url && (
              <a href={site.instagram_url} target="_blank" rel="noreferrer" className="hover:text-ink">
                Instagram
              </a>
            )}
            {site?.telegram_url && (
              <a href={site.telegram_url} target="_blank" rel="noreferrer" className="hover:text-ink">
                Telegram
              </a>
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}