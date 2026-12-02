import i18n from "i18next";
import { initReactI18next } from "react-i18next";

export const LANGUAGES = ["tk", "ru", "en"];

const saved = localStorage.getItem("lang");

i18n.use(initReactI18next).init({
  lng: LANGUAGES.includes(saved) ? saved : "en",
  fallbackLng: "en",
  supportedLngs: LANGUAGES,
  interpolation: { escapeValue: false },
  resources: {
    en: { translation: { products: "Products", loading: "Loading…", error: "Could not load data." } },
    ru: { translation: { products: "Продукция", loading: "Загрузка…", error: "Не удалось загрузить данные." } },
    tk: { translation: { products: "Önümler", loading: "Ýüklenýär…", error: "Maglumatlary ýükläp bolmady." } },
  },
});

document.documentElement.lang = i18n.language;

i18n.on("languageChanged", (lng) => {
  localStorage.setItem("lang", lng);
  document.documentElement.lang = lng;
});

export default i18n;