"use client";

import React from "react";
import Image from "next/image";
import type { LocalizedText } from "@/config/site-config";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import {
  LotusMotif,
  MangalGhatMotif,
} from "@/components/decorative/SacredMotifs";
import { BilingualText } from "@/components/typography/BilingualText";

interface ImagePlaceholderProps {
  title: LocalizedText;
  subtitle?: LocalizedText;
  statusText: LocalizedText;
  src?: string | null;
  alt?: string;
  motif?: "lotus" | "mangalGhat";
  aspectRatio?: "portrait" | "landscape" | "square";
  surface?: "light" | "dark";
  className?: string;
}

const ASPECT_CLASSES = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[16/10]",
  square: "aspect-square",
} as const;

/**
 * Dignified placeholder frame for pending Bride, Groom, and Venue photography.
 * Renders a real Next.js optimized <Image> once `src` is supplied, without faking identities.
 */
export function ImagePlaceholder({
  title,
  subtitle,
  statusText,
  src = null,
  alt,
  motif = "lotus",
  aspectRatio = "portrait",
  surface = "light",
  className,
}: ImagePlaceholderProps) {
  const { t } = useLanguage();
  const isDark = surface === "dark";

  return (
    <figure
      className={cn(
        "group relative overflow-hidden rounded-2xl border p-3 transition-colors",
        isDark
          ? "border-light-gold/45 bg-deep-red/65 text-ivory"
          : "border-antique-gold/55 bg-warm-cream/80 text-dark-brown",
        className
      )}
    >
      <div
        className={cn(
          "relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border",
          ASPECT_CLASSES[aspectRatio],
          isDark
            ? "border-light-gold/30 bg-vermilion/45"
            : "border-antique-gold/35 bg-ivory/85"
        )}
      >
        {src ? (
          <Image
            src={src}
            alt={alt ?? t(title)}
            fill
            sizes="(max-width: 768px) 92vw, 420px"
            className="object-cover object-top"
          />
        ) : (
          <div className="flex flex-col items-center justify-center px-5 py-6 text-center">
            {/* Traditional arch silhouette */}
            <div
              className={cn(
                "mb-4 flex h-24 w-24 items-center justify-center rounded-full border border-dashed sm:h-28 sm:w-28",
                isDark
                  ? "border-light-gold/50 bg-deep-red/50"
                  : "border-antique-gold/60 bg-warm-cream/65"
              )}
            >
              {motif === "mangalGhat" ? (
                <MangalGhatMotif
                  tone={isDark ? "lightGold" : "gold"}
                  accentTone={isDark ? "ivory" : "red"}
                  size={64}
                />
              ) : (
                <LotusMotif
                  tone={isDark ? "lightGold" : "gold"}
                  accentTone={isDark ? "ivory" : "red"}
                  size={64}
                />
              )}
            </div>

            <BilingualText
              text={statusText}
              as="span"
              variant="caption"
              className={cn(
                "rounded-full border px-3 py-1",
                isDark
                  ? "border-light-gold/45 bg-deep-red/70 text-light-gold"
                  : "border-antique-gold/50 bg-ivory text-vermilion"
              )}
            />
          </div>
        )}
      </div>

      <figcaption className="px-2 pt-3 pb-1 text-center">
        <BilingualText
          text={title}
          as="p"
          variant="subheading"
          className={isDark ? "text-ivory" : "text-dark-brown"}
        />
        {subtitle && (
          <BilingualText
            text={subtitle}
            as="p"
            variant="caption"
            className={cn(
              "mt-0.5",
              isDark ? "text-light-gold/85" : "text-text-brown"
            )}
          />
        )}
      </figcaption>
    </figure>
  );
}
