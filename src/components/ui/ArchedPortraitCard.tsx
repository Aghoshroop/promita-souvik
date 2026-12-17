"use client";

import React from "react";
import Image from "next/image";
import type { LocalizedText } from "@/config/site-config";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import { BilingualText } from "@/components/typography/BilingualText";
import {
  BridalCrestEmblem,
  GroomCrestEmblem,
} from "@/components/decorative/CeremonialAccents";

interface ArchedPortraitCardProps {
  role: "bride" | "groom";
  title: LocalizedText;
  statusText: LocalizedText;
  src?: string | null;
  alt?: string;
  className?: string;
}

/**
 * Traditional Bengali wedding card framing the Bride or Groom portrait
 * with an inner portrait border surrounded by the ceremonial crimson frame image.
 */
export function ArchedPortraitCard({
  role,
  title,
  statusText,
  src = null,
  alt,
  className,
}: ArchedPortraitCardProps) {
  const { t } = useLanguage();

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[300px] sm:max-w-[340px]",
        className
      )}
    >
      {/* Ivory physical card container */}
      <div className="relative overflow-hidden rounded-2xl border border-antique-gold/55 bg-ivory p-3.5 pt-6 shadow-[0_18px_45px_-16px_rgba(52,35,29,0.45)] sm:p-4 sm:pt-7">
        {/* Top marigold garland swag across card top */}
        <svg
          viewBox="0 0 280 34"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-full select-none"
        >
          <path d="M12 0 Q72 24 140 8 Q208 24 268 0" stroke="#C49A52" strokeWidth="1.4" />
          {[32, 54, 78, 102, 178, 202, 226, 248].map((x, idx) => {
            const y =
              idx < 4
                ? 7 + Math.sin((idx + 1) * 0.65) * 8
                : 7 + Math.sin((8 - idx) * 0.65) * 8;
            return (
              <g key={x} transform={`translate(${x}, ${y.toFixed(1)})`}>
                <circle cx="0" cy="0" r="5.5" fill="#E0BC77" stroke="#C49A52" strokeWidth="1" />
                <circle cx="0" cy="0" r="2.2" fill="#811F1A" />
              </g>
            );
          })}
        </svg>

        {/* Outer Ceremonial Frame (338x489) wrapping the bordered portrait */}
        <div className="relative w-full">
          {/* Inner Portrait with its own clean border */}
          <div
            className="absolute inset-x-[3%] top-[2%] bottom-[5.4%] z-0 overflow-hidden rounded-b-xs border-2 border-vermilion/75 bg-ivory shadow-inner"
            style={{
              borderTopLeftRadius: "24% 16%",
              borderTopRightRadius: "24% 16%",
            }}
          >
            {src ? (
              <Image
                src={src}
                alt={alt ?? t(title)}
                fill
                sizes="(max-width: 640px) 270px, 310px"
                className={cn(
                  "object-cover",
                  role === "groom" ? "object-[50%_62%]" : "object-[50%_18%]"
                )}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-warm-cream/60 via-ivory to-warm-cream/80 px-4 py-6 text-center">
                {role === "bride" ? (
                  <BridalCrestEmblem className="mb-3 h-24 w-24 sm:h-28 sm:w-28" />
                ) : (
                  <GroomCrestEmblem className="mb-3 h-24 w-24 sm:h-28 sm:w-28" />
                )}

                <BilingualText
                  text={title}
                  as="p"
                  variant="subheading"
                  className="text-dark-brown"
                />

                <BilingualText
                  text={statusText}
                  as="span"
                  variant="caption"
                  className="mt-2.5 rounded-full border border-antique-gold/60 bg-ivory px-3 py-1 text-vermilion"
                />
              </div>
            )}
          </div>

          {/* Traditional Bengali Crimson Frame Image overlaid outside the portrait border */}
          <Image
            src="/images/portrait-frame.png"
            alt=""
            width={338}
            height={489}
            aria-hidden="true"
            sizes="(max-width: 640px) 280px, 320px"
            className="pointer-events-none relative z-10 block h-auto w-full select-none"
          />
        </div>
      </div>
    </div>
  );
}
