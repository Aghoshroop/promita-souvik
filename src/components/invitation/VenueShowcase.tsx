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
  const resolvedEmbedUrl =
    SITE_CONFIG.wedding.venue.embedUrl ??
    (SITE_CONFIG.wedding.venue.mapQuery
      ? `https://maps.google.com/maps?q=${encodeURIComponent(SITE_CONFIG.wedding.venue.mapQuery)}&z=16&output=embed`
      : null);

  return (
    <section
      id="venue"
      className="wedding-texture-overlay relative z-20 flex min-h-[84svh] w-full items-center overflow-x-clip bg-ivory px-4 py-24 text-dark-brown sm:px-6 lg:px-8"
    >
      {/* Top-Left & Top-Right Symmetrical Marigold Garlands tucked cleanly behind solid Section 7 (#schedule z-30) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 left-0 z-[5] sm:-top-11 md:-top-14"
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
        className="pointer-events-none absolute -top-8 right-0 z-[5] sm:-top-11 md:-top-14"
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
            className="h-auto w-full -scale-x-100 drop-shadow-[0_10px_22px_rgba(52,35,29,0.2)] select-none"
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
        <div className="js-reveal-item">
          <div className="js-parallax-card grid grid-cols-1 overflow-hidden rounded-2xl border border-antique-gold/55 bg-warm-cream/60 shadow-[0_24px_60px_-18px_rgba(52,35,29,0.26)] md:grid-cols-12">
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

              <BilingualText
                text={SITE_CONFIG.wedding.venue.direction}
                as="p"
                variant="caption"
                className="mt-3 rounded-xl border border-antique-gold/40 bg-ivory/75 px-3.5 py-2 text-xs leading-relaxed text-vermilion/90"
              />
            </div>

            <div className="mt-6 pt-2">
              <a
                href={SITE_CONFIG.wedding.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-vermilion/45 bg-vermilion px-5 py-2 text-xs font-medium text-ivory shadow-xs transition-colors hover:bg-secondary-red"
              >
                <span aria-hidden="true">📍</span>
                <BilingualText
                  text={TRANSLATIONS.invitation.venueSection.directionsPending}
                  as="span"
                  variant="caption"
                />
              </a>
            </div>
          </div>

          {/* Right Live Map Embed or Click-to-Route Map Card */}
          {resolvedEmbedUrl ? (
            <div className="relative min-h-[280px] overflow-hidden border-t border-antique-gold/35 bg-[#EAE0C8] md:col-span-7 md:min-h-[340px] md:border-t-0 md:border-l">
              <iframe
                title={t(SITE_CONFIG.wedding.venue.name)}
                src={resolvedEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[280px] w-full border-0 md:min-h-[340px]"
              />
              <a
                href={SITE_CONFIG.wedding.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute right-3 bottom-3 z-10 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-antique-gold bg-ivory/95 px-3.5 py-1.5 text-xs font-medium text-vermilion shadow-md backdrop-blur-xs transition-colors hover:bg-vermilion hover:text-ivory"
              >
                <BilingualText
                  text={TRANSLATIONS.invitation.venueSection.openLiveMap}
                  as="span"
                  variant="caption"
                />
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          ) : (
            <a
              href={SITE_CONFIG.wedding.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t(TRANSLATIONS.invitation.venueSection.openLiveMap)}
              className="group relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden border-t border-antique-gold/35 bg-[#EAE0C8] text-center md:col-span-7 md:min-h-[340px] md:border-t-0 md:border-l"
            >
              <div className="relative flex h-full w-full flex-col items-center justify-center p-6">
                {/* Architectural map-style canvas with roads, blocks & central pin */}
                <svg
                  viewBox="0 0 420 300"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <rect width="420" height="300" fill="#EAE0C8" />
                  <rect x="28" y="24" width="84" height="58" rx="8" fill="#DDE2C6" />
                  <rect x="295" y="192" width="95" height="72" rx="8" fill="#DDE2C6" />
                  <path
                    d="M0 105 H420 M0 205 H420 M135 0 V300 M275 0 V300"
                    stroke="#F7F0DE"
                    strokeWidth="6"
                    fill="none"
                  />
                  <path
                    d="M0 64 Q140 36 250 92 T420 58"
                    stroke="#FAF4E6"
                    strokeWidth="10"
                    fill="none"
                  />
                  <path
                    d="M0 64 Q140 36 250 92 T420 58"
                    stroke="#C49A52"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    fill="none"
                  />
                  <path
                    d="M84 0 Q122 150 76 300"
                    stroke="#FAF4E6"
                    strokeWidth="9"
                    fill="none"
                  />
                  <path
                    d="M320 0 Q278 145 330 300"
                    stroke="#FAF4E6"
                    strokeWidth="9"
                    fill="none"
                  />
                  <circle
                    cx="210"
                    cy="145"
                    r="62"
                    stroke="#C49A52"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                    fill="rgba(196,154,82,0.08)"
                  />
                </svg>

                <div className="relative z-10 max-w-xs rounded-2xl border border-antique-gold/65 bg-ivory/95 px-5 py-4 shadow-lg backdrop-blur-xs transition-transform duration-200 group-hover:-translate-y-0.5">
                  <div className="relative mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-vermilion text-ivory shadow-sm">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-ping rounded-full bg-vermilion/30"
                    />
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="relative z-10"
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
                    text={
                      TRANSLATIONS.invitation.venueSection.mapPlaceholderTitle
                    }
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
                  <span className="mt-3.5 inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-antique-gold bg-warm-cream px-4 py-1 text-xs font-medium text-vermilion transition-colors group-hover:bg-vermilion group-hover:text-ivory">
                    <BilingualText
                      text={TRANSLATIONS.invitation.venueSection.openLiveMap}
                      as="span"
                      variant="caption"
                    />
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </div>
            </a>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
