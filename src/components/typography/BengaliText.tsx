import React from "react";
import { cn } from "@/lib/utils";

type BengaliVariant = "display" | "heading" | "subheading" | "body" | "caption";
type ElementTag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

interface BengaliTextProps {
  children: React.ReactNode;
  as?: ElementTag;
  variant?: BengaliVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BengaliVariant, string> = {
  display:
    "font-bengali-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.35] tracking-[0.01em]",
  heading:
    "font-bengali-serif text-2xl sm:text-3xl md:text-4xl font-semibold leading-[1.45] tracking-[0.005em]",
  subheading:
    "font-bengali-serif text-lg sm:text-xl md:text-2xl font-medium leading-[1.55]",
  body:
    "font-bengali-sans text-base sm:text-[1.0625rem] font-normal leading-[1.8]",
  caption:
    "font-bengali-sans text-xs sm:text-sm font-medium leading-[1.65] tracking-[0.01em]",
};

/**
 * Renders Bengali script exclusively with Bengali-native fonts
 * and generous line heights so conjuncts and vowel signs never clip.
 */
export function BengaliText({
  children,
  as: Tag = "p",
  variant = "body",
  className,
}: BengaliTextProps) {
  return (
    <Tag lang="bn" className={cn(VARIANT_CLASSES[variant], className)}>
      {children}
    </Tag>
  );
}
