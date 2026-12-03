import { Waypoints } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";

export default function Header({ showNewChat, onNewChat, disabled }) {
  const { t } = useLanguage();

  return (
    <header className="header">
      <div className="brand">
        <Waypoints className="logo" aria-hidden="true" />
        <h1>{t("appName")}</h1>
      </div>

      <LanguageSwitcher />

      <div className="header-end">
        {showNewChat && (
          <button
            type="button"
            className="cta"
            onClick={onNewChat}
            disabled={disabled}
          >
            <span className="cta-icon" aria-hidden="true">
              +
            </span>
            {t("newChat")}
          </button>
        )}
      </div>
    </header>
  );
}
