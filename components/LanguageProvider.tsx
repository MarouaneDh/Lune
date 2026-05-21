"use client";

import { createContext, useContext, useEffect, useState, useCallback, useMemo, ReactNode } from "react";
import { Locale, LOCALES } from "@/lib/content";

type LangCtx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggle: () => void;
  t: <T>(bi: Record<Locale, T>) => T;
};

const Ctx = createContext<LangCtx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("lune-lang");
      if (stored && (LOCALES as string[]).includes(stored)) {
        setLocaleState(stored as Locale);
      } else if (typeof navigator !== "undefined" && navigator.language?.toLowerCase().startsWith("fr")) {
        setLocaleState("fr");
      }
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try { window.localStorage.setItem("lune-lang", l); } catch {}
  }, []);

  const toggle = useCallback(() => {
    setLocale(locale === "en" ? "fr" : "en");
  }, [locale, setLocale]);

  const value = useMemo<LangCtx>(() => ({
    locale,
    setLocale,
    toggle,
    t: (bi) => bi[locale],
  }), [locale, setLocale, toggle]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLang must be inside LanguageProvider");
  return ctx;
}
