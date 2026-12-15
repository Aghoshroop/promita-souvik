import React from "react";
import { cn } from "@/lib/utils";

type EnglishVariant = "display" | "heading" | "subheading" | "body" | "caption";
type ElementTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

interface EnglishTextProps {
  children: React.ReactNode;
  as?: ElementTag;
  variant?: EnglishVariant;
  italic?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<EnglishVariant, string> = {
  display:
    "font-english-serif text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.12] tracking-[0.02em]",
  heading:
    "font-english-serif text-2xl sm:text-3xl md:text-4xl font-semibold leading-[1.2] tracking-[0.015em]",
  subheading:
    "font-english-serif text-xl sm:text-2xl font-medium leading-[1.35] tracking-[0.01em]",
  body:
    "font-english-sans text-[0.95rem] sm:text-base font-normal leading-[1.7]",
  caption:
    "font-english-sans text-xs sm:text-sm font-medium leading-[1.5] tracking-[0.08em] uppercase",
};

/**
 * Renders English copy with Cormorant Garamond (editorial serif) or Inter (supporting sans).
 */
export function EnglishText({
  children,
  as: Tag = "p",
  variant = "body",
  italic = false,
  className,
}: EnglishTextProps) {
  return (
    <Tag
      lang="en"
      className={cn(VARIANT_CLASSES[variant], italic && "italic", className)}
    >
      {children}
    </Tag>
  );
}
