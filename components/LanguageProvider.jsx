"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import data from "@/lib/data";

const LanguageContext = createContext(null);
const STORAGE_KEY = "sarvottam.lang";

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState("en");

  // Remember the guest's choice. localStorage can throw in private modes.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "gu") setLangState(saved);
    } catch {
      /* storage unavailable — keep English */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next) => {
    if (next !== "en" && next !== "gu") return;
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable — session only */
    }
  }, []);

  const toggle = useCallback(() => {
    setLangState((current) => {
      const next = current === "en" ? "gu" : "en";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggle,
      t: data.copy[lang],
      dishCount: (count) => data.copy[lang].menu.dishCount.replace("{count}", count)
    }),
    [lang, setLang, toggle]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLang must be used inside LanguageProvider");
  return context;
}
