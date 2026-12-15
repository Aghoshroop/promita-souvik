"use client";

import React from "react";
import { NAVIGATION_ITEMS } from "@/config/navigation";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

/**
 * Sticky heritage navigation bar optimized for both 320px WhatsApp mobile webviews and desktop.
 */
export function SiteHeader() {
  const { language, t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-light-gold/30 bg-deep-red/95 text-ivory backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#overview"
          className="flex min-w-0 items-center gap-2.5 rounded-md py-1 text-left transition-opacity hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-light-gold/60 bg-vermilion text-xs font-semibold text-light-gold shadow-inner sm:h-10 sm:w-10"
          >
            {language === "bn" ? "প্র×সৌ" : "P×S"}
          </span>

          <div className="min-w-0">
            <p
              lang={language}
              className={
                language === "bn"
                  ? "font-bengali-serif truncate text-sm font-semibold text-ivory sm:text-base"
                  : "font-english-serif truncate text-base font-semibold tracking-wide text-ivory sm:text-lg"
              }
            >
              {language === "bn" ? "প্রমিতা ও সৌভিক" : "Promita & Souvik"}
            </p>
            <p
              lang={language}
              className={
                language === "bn"
                  ? "font-bengali-sans hidden truncate text-[11px] text-light-gold/90 sm:block"
                  : "font-english-sans hidden truncate text-[11px] tracking-wider text-light-gold/90 uppercase sm:block"
              }
            >
              {t(TRANSLATIONS.header.brandSubtitle)}
            </p>
          </div>
        </a>

        {/* Desktop section links */}
        <nav
          aria-label="Primary sections"
          className="hidden items-center gap-5 lg:flex"
        >
          {NAVIGATION_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              lang={language}
              className={
                language === "bn"
                  ? "font-bengali-sans text-sm text-ivory/85 transition-colors hover:text-light-gold"
                  : "font-english-sans text-xs font-medium tracking-wider text-ivory/85 uppercase transition-colors hover:text-light-gold"
              }
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher variant="onDark" />
        </div>
      </div>
    </header>
  );
}
