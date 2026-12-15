"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  SITE_CONFIG,
  type Language,
  type LocalizedText,
} from "@/config/site-config";

const STORAGE_KEY = "promita-souvik-lang";
const LANG_EVENT = "promita-souvik-lang-change";

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (entry: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readClientLanguage(): Language {
  if (typeof window === "undefined") {
    return SITE_CONFIG.i18n.defaultLanguage;
  }
  try {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "bn" || urlLang === "en") {
      return urlLang;
    }
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "bn" || saved === "en") {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted webviews
  }
  return SITE_CONFIG.i18n.defaultLanguage;
}

function getServerLanguage(): Language {
  return SITE_CONFIG.i18n.defaultLanguage;
}

function subscribeLanguage(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  window.addEventListener(LANG_EVENT, callback);
  window.addEventListener("storage", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener(LANG_EVENT, callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener("popstate", callback);
  };
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    readClientLanguage,
    getServerLanguage
  );

  // Keep <html lang> synchronized for screen readers and script typography
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((nextLang: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", nextLang);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Safe fallback if storage/history API is restricted
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(language === "bn" ? "en" : "bn");
  }, [language, setLanguage]);

  const t = useCallback(
    (entry: LocalizedText) => entry[language],
    [language]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
    }),
    [language, setLanguage, toggleLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside a LanguageProvider");
  }
  return ctx;
}
