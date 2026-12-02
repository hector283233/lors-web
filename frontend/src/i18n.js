import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import ru from "./locales/ru.json";
import tk from "./locales/tk.json";

export const LANGUAGES = [
  { code: "tk", label: "TK" },
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
];

const codes = LANGUAGES.map((lang) => lang.code);
const saved = localStorage.getItem("lang");

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ru: { translation: ru },
    tk: { translation: tk },
  },
  lng: codes.includes(saved) ? saved : "en",
  fallbackLng: "en",
  supportedLngs: codes,
  interpolation: { escapeValue: false },
});

document.documentElement.lang = i18n.language;

i18n.on("languageChanged", (lng) => {
  localStorage.setItem("lang", lng);
  document.documentElement.lang = lng;
});

export default i18n;