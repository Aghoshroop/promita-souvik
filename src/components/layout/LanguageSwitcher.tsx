"use client";

import React from "react";
import { SITE_CONFIG } from "@/config/site-config";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  variant?: "onLight" | "onDark";
  className?: string;
}

/**
 * Accessible Bengali | English switcher preserving selected language across views.
 */
export function LanguageSwitcher({
  variant = "onDark",
  className,
}: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();
  const isDark = variant === "onDark";

  return (
    <div
      role="group"
      aria-label={t(TRANSLATIONS.header.languageAriaLabel)}
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border p-0.5 transition-colors",
        isDark
          ? "border-light-gold/45 bg-deep-red/85"
          : "border-antique-gold/55 bg-warm-cream",
        className
      )}
    >
      <button
        type="button"
        lang="bn"
        aria-pressed={language === "bn"}
        onClick={() => setLanguage("bn")}
        className={cn(
          "font-bengali-sans min-h-[36px] cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all sm:min-h-[38px] sm:px-3.5 sm:text-sm",
          language === "bn"
            ? isDark
              ? "bg-ivory text-deep-red shadow-sm"
              : "bg-vermilion text-ivory shadow-sm"
            : isDark
              ? "text-ivory/85 hover:text-light-gold"
              : "text-text-brown hover:text-dark-brown"
        )}
      >
        {SITE_CONFIG.i18n.labels.bn}
      </button>

      <span
        aria-hidden="true"
        className={cn(
          "mx-0.5 text-xs select-none",
          isDark ? "text-light-gold/50" : "text-antique-gold/70"
        )}
      >
        |
      </span>

      <button
        type="button"
        lang="en"
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
        className={cn(
          "font-english-sans min-h-[36px] cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all sm:min-h-[38px] sm:px-3.5 sm:text-sm",
          language === "en"
            ? isDark
              ? "bg-ivory text-deep-red shadow-sm"
              : "bg-vermilion text-ivory shadow-sm"
            : isDark
              ? "text-ivory/85 hover:text-light-gold"
              : "text-text-brown hover:text-dark-brown"
        )}
      >
        {SITE_CONFIG.i18n.labels.en}
      </button>
    </div>
  );
}
