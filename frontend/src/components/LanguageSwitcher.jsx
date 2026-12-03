import { useLanguage } from "../i18n/LanguageContext.jsx";
import { SUPPORTED_LANGUAGES } from "../i18n/translations.js";

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label={t("languageLabel")}>
      {SUPPORTED_LANGUAGES.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          className={code === language ? "active" : ""}
          aria-pressed={code === language}
          lang={code}
          onClick={() => setLanguage(code)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
