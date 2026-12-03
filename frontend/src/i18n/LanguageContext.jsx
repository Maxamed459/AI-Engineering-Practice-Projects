import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "./translations.js";

const STORAGE_KEY = "somali-travel-chat:language";
const DEFAULT_LANGUAGE = "so";

const LanguageContext = createContext(null);

// 1) saved choice, 2) browser language (so or en), 3) Somali
function detectLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) return saved;
  } catch {
    // storage can be blocked; go to the next option
  }
  const browser = (navigator.language || "").toLowerCase();
  if (browser.startsWith("so")) return "so";
  if (browser.startsWith("en")) return "en";
  return DEFAULT_LANGUAGE;
}

// Find a text by path, for example t("itinerary.day").
function lookup(language, path) {
  const value = path
    .split(".")
    .reduce((obj, key) => (obj == null ? undefined : obj[key]), translations[language]);
  return value ?? path; // show the path if the text is missing (easy to see)
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(detectLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // the app still works without saving
    }
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      t: (path) => lookup(language, path),
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return context;
}
