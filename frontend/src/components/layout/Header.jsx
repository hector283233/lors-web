import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { useTranslation } from "react-i18next";
import logo from "../../assets/lors-logo.png";
import { LANGUAGES } from "../../i18n";
import Container from "../ui/Container";
import { buttonClass } from "../ui/Button";
import { CloseIcon, MenuIcon } from "../ui/Icons";

const SECTION_LINKS = [
  { to: "/#branding", label: "nav.branding" },
  { to: "/#about", label: "nav.about" },
  { to: "/#contact", label: "nav.contact" },
];

function LanguageSwitch() {
  const { t, i18n } = useTranslation();
  return (
    <div role="group" aria-label={t("nav.language")} className="flex gap-0.5 rounded-full border border-line bg-white/70 p-[3px]">
      {LANGUAGES.map((lang) => {
        const active = i18n.resolvedLanguage === lang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => i18n.changeLanguage(lang.code)}
            aria-pressed={active}
            className={`h-8 min-w-9 rounded-full px-2 text-xs font-semibold tracking-wide transition-colors ${
              active ? "bg-ink text-white" : "text-muted hover:text-ink"
            }`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}

export default function Header() {
  const { t } = useTranslation();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu after moving to another page or section
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const productsLinkClass = ({ isActive }) =>
    `border-b-2 py-2.5 transition-colors ${
      isActive ? "border-brand-dark text-brand-dark" : "border-transparent hover:text-brand-dark"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ice/90 backdrop-blur">
      <Container className="flex h-20 items-center justify-between gap-6">
        <Link to="/" className="flex min-h-11 items-center">
          <img src={logo} alt="LORS" className="h-8 w-auto sm:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-medium lg:flex">
          <NavLink to="/products" className={productsLinkClass}>
            {t("nav.products")}
          </NavLink>
          {SECTION_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="border-b-2 border-transparent py-2.5 hover:text-brand-dark">
              {t(link.label)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch />
          <div className="ml-2 hidden md:block">
            <Link to="/#contact" className={buttonClass("primary", "h-11 px-5 text-sm")}>
              {t("nav.quote")}
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/70 lg:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-ice lg:hidden">
          <Container className="flex flex-col py-3">
            {[{ to: "/products", label: "nav.products" }, ...SECTION_LINKS].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line py-3.5 text-base font-medium"
              >
                {t(link.label)}
              </Link>
            ))}
            <Link
              to="/#contact"
              onClick={() => setMenuOpen(false)}
              className={buttonClass("primary", "mt-4 w-full md:hidden")}
            >
              {t("nav.quote")}
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
}