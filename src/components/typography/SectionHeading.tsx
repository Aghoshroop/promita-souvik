"use client";

import React from "react";
import type { LocalizedText } from "@/config/site-config";
import { cn } from "@/lib/utils";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";
import { BilingualText } from "./BilingualText";

interface SectionHeadingProps {
  eyebrow?: LocalizedText;
  title: LocalizedText;
  description?: LocalizedText;
  align?: "center" | "left";
  surface?: "light" | "dark";
  dividerVariant?: "lotus" | "kalash" | "filigree" | "none";
  className?: string;
}

/**
 * Editorial section header supporting both Bengali and English typography
 * with calibrated contrast for ivory/cream ("light") or red ("dark") backgrounds.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  surface = "light",
  dividerVariant = "lotus",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = surface === "dark";

  return (
    <div
      className={cn(
        "mx-auto max-w-3xl",
        isCentered ? "text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <BilingualText
          text={eyebrow}
          as="span"
          variant="caption"
          className={cn(
            "mb-2.5 inline-block",
            isDark ? "text-light-gold" : "text-vermilion"
          )}
        />
      )}

      <BilingualText
        text={title}
        as="h2"
        variant="heading"
        className={cn(isDark ? "text-ivory" : "text-dark-brown")}
      />

      {dividerVariant !== "none" && (
        <div className={cn("mt-3", !isCentered && "max-w-xs")}>
          <OrnamentalDivider
            variant={dividerVariant}
            tone={isDark ? "lightGold" : "gold"}
            className={isCentered ? "justify-center" : "justify-start"}
          />
        </div>
      )}

      {description && (
        <BilingualText
          text={description}
          as="p"
          variant="body"
          className={cn(
            "mt-3",
            isCentered && "mx-auto max-w-2xl",
            isDark ? "text-ivory/85" : "text-text-brown"
          )}
        />
      )}
    </div>
  );
}
