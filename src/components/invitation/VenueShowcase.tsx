"use client";

import React from "react";
import Image from "next/image";
import { SITE_CONFIG } from "@/config/site-config";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { BilingualText } from "@/components/typography/BilingualText";

/**
 * Section 8 (Ivory): The Wedding Venue & Map Placeholder.
 * Flanked symmetrically on top-left and top-right by marigold garlands.
 */
export function VenueShowcase() {
  const { language, t } = useLanguage();

  return (
    <section
      id="venue"
      className="wedding-texture-overlay relative z-20 flex min-h-[84svh] w-full items-center overflow-x-clip bg-ivory px-4 py-24 text-dark-brown sm:px-6 lg:px-8"
    >
      {/* Top-Left & Top-Right Symmetrical Marigold Garlands */}
      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute top-0 left-0 z-[5]"
      >
        <div className="animate-garland-sway w-[96px] sm:w-[145px] md:w-[175px]">
          <Image
            src="/images/bride-garland.png"
            alt=""
            width={384}
            height={600}
            sizes="(max-width: 640px) 96px, (max-width: 768px) 145px, 175px"
            className="h-auto w-full drop-shadow-[0_10px_22px_rgba(52,35,29,0.2)] select-none"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute top-0 right-0 z-[5] -scale-x-100"
      >
        <div
          className="animate-garland-sway w-[96px] sm:w-[145px] md:w-[175px]"
          style={{ animationDelay: "-2s" }}
        >
          <Image
            src="/images/bride-garland.png"
            alt=""
            width={384}
            height={600}
            sizes="(max-width: 640px) 96px, (max-width: 768px) 145px, 175px"
            className="h-auto w-full drop-shadow-[0_10px_22px_rgba(52,35,29,0.2)] select-none"
          />
        </div>
      </div>

      <div className="js-venue-content relative z-10 mx-auto w-full max-w-4xl">
        {/* Centered Section Header */}
        <div className="js-reveal-item text-center">
          <BilingualText
            text={TRANSLATIONS.invitation.venueSection.eyebrow}
            as="p"
            variant="caption"
            className="text-vermilion"
          />
          <BilingualText
            text={TRANSLATIONS.invitation.venueSection.title}
            as="h2"
            variant="heading"
            className="mt-1.5 text-dark-brown"
          />
          <div
            aria-hidden="true"
            className="mt-3 mb-10 flex items-center justify-center gap-2"
          >
            <span className="h-1 w-1 rounded-full bg-antique-gold" />
            <span className="h-1.5 w-1.5 rotate-45 bg-antique-gold" />
            <span className="h-1 w-1 rounded-full bg-antique-gold" />
          </div>
        </div>

        {/* Split Venue Info + Map Placeholder Card */}
        <div className="js-reveal-item grid grid-cols-1 overflow-hidden rounded-2xl border border-antique-gold/55 bg-warm-cream/60 shadow-[0_24px_60px_-18px_rgba(52,35,29,0.26)] md:grid-cols-12">
          {/* Left Venue Details */}
          <div className="flex flex-col justify-between p-6 text-left sm:p-8 md:col-span-5">
            <div>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-antique-gold/60 bg-ivory text-vermilion shadow-xs">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 21s7-6.2 7-11.5A7 7 0 1 0 5 9.5C5 14.8 12 21 12 21Z"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <circle cx="12" cy="9.5" r="2.5" fill="currentColor" />
                </svg>
              </div>

              <BilingualText
                text={TRANSLATIONS.invitation.venueSection.cardEyebrow}
                as="span"
                variant="caption"
                className="text-antique-gold"
              />

              <h3
                lang={language}
                className={cn(
                  "mt-2 text-vermilion",
                  language === "bn"
                    ? "font-bengali-serif text-2xl font-bold leading-[1.35] sm:text-3xl"
                    : "font-english-serif text-3xl font-semibold leading-[1.2]"
                )}
              >
                {t(SITE_CONFIG.wedding.venue.name)}
              </h3>

              <BilingualText
                text={SITE_CONFIG.wedding.venue.address}
                as="p"
                variant="body"
                className="mt-3 text-sm text-text-brown"
              />
            </div>

            <div className="mt-6 pt-2">
              <span className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-antique-gold/65 bg-ivory px-4 py-1.5 text-xs font-medium text-text-brown">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-antique-gold"
                />
                <BilingualText
                  text={TRANSLATIONS.invitation.venueSection.directionsPending}
                  as="span"
                  variant="caption"
                />
              </span>
            </div>
          </div>

          {/* Right Architectural Map Placeholder */}
          <div className="relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden border-t border-antique-gold/35 bg-[#EDE2C8] p-6 text-center md:col-span-7 md:min-h-[320px] md:border-t-0 md:border-l">
            {/* Subtle cartographic grid lines */}
            <svg
              viewBox="0 0 400 280"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
            >
              <path
                d="M0 72 Q120 45 240 88 T400 66"
                stroke="#C49A52"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M0 190 Q160 220 280 165 T400 198"
                stroke="#C49A52"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M95 0 Q125 140 88 280"
                stroke="#C49A52"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M285 0 Q255 130 302 280"
                stroke="#C49A52"
                strokeWidth="2"
                fill="none"
              />
              <circle
                cx="200"
                cy="140"
                r="66"
                stroke="#C49A52"
                strokeWidth="1"
                strokeDasharray="4 4"
                fill="none"
              />
            </svg>

            <div className="relative z-10 max-w-xs rounded-2xl border border-antique-gold/60 bg-ivory/95 px-5 py-4 shadow-md backdrop-blur-xs">
              <div className="mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full bg-vermilion text-ivory">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M12 21s7-6.2 7-11.5A7 7 0 1 0 5 9.5C5 14.8 12 21 12 21Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <circle cx="12" cy="9.5" r="2.2" fill="currentColor" />
                </svg>
              </div>
              <BilingualText
                text={TRANSLATIONS.invitation.venueSection.mapPlaceholderTitle}
                as="p"
                variant="subheading"
                className="text-base text-vermilion sm:text-lg"
              />
              <BilingualText
                text={
                  TRANSLATIONS.invitation.venueSection.mapPlaceholderSubtitle
                }
                as="p"
                variant="caption"
                className="mt-1 text-text-brown"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
