"use client";

import React from "react";
import type { LocalizedText } from "@/config/site-config";
import { useLanguage } from "@/context/LanguageContext";
import { BengaliText } from "./BengaliText";
import { EnglishText } from "./EnglishText";

type TextVariant = "display" | "heading" | "subheading" | "body" | "caption";
type ElementTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

interface BilingualTextProps {
  text: LocalizedText;
  as?: ElementTag;
  variant?: TextVariant;
  className?: string;
  englishItalic?: boolean;
}

/**
 * Automatically switches between BengaliText and EnglishText based on the active language
 * while guaranteeing each script renders with its dedicated font family.
 */
export function BilingualText({
  text,
  as = "p",
  variant = "body",
  className,
  englishItalic = false,
}: BilingualTextProps) {
  const { language } = useLanguage();

  if (language === "bn") {
    return (
      <BengaliText as={as} variant={variant} className={className}>
        {text.bn}
      </BengaliText>
    );
  }

  return (
    <EnglishText
      as={as}
      variant={variant}
      italic={englishItalic}
      className={className}
    >
      {text.en}
    </EnglishText>
  );
}
