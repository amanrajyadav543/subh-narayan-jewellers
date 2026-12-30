import { createContext, useContext, useEffect, useState } from "react";

const LangContext = createContext(null);

const stored = () => {
  try { return localStorage.getItem("sn-lang") === "hi" ? "hi" : "en"; } catch { return "en"; }
};

export function LangProvider({ children }) {
  const [lang, setLang] = useState(stored);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("sn-lang", lang); } catch { /* private mode */ }
  }, [lang]);
  const t = (en, hi) => (lang === "hi" ? hi : en);
  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
