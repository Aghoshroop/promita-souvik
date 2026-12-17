"use client";

import React from "react";
import Image from "next/image";
import { COUPLE_GALLERY, type CoupleMomentItem } from "@/data/gallery";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { BilingualText } from "@/components/typography/BilingualText";

function WoodenClothespin() {
  return (
    <svg
      width="20"
      height="46"
      viewBox="0 0 20 46"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none drop-shadow-[0_4px_6px_rgba(52,35,29,0.35)]"
    >
      <rect
        x="4.5"
        y="1"
        width="11"
        height="17"
        rx="2"
        fill="#C9995A"
        stroke="#7A5226"
        strokeWidth="0.9"
      />
      <rect
        x="3.5"
        y="16.5"
        width="13"
        height="4.5"
        rx="1.2"
        fill="#9B7542"
        stroke="#593B19"
        strokeWidth="0.8"
      />
      <rect
        x="5"
        y="20.5"
        width="10"
        height="24"
        rx="1.8"
        fill="#D6A96E"
        stroke="#7A5226"
        strokeWidth="0.9"
      />
      <line
        x1="10"
        y1="22"
        x2="10"
        y2="43"
        stroke="#8C5F2C"
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
    </svg>
  );
}

interface GalleryRowProps {
  items: CoupleMomentItem[];
  wirePath: string;
}

function GalleryRow({ items, wirePath }: GalleryRowProps) {
  const { language, t } = useLanguage();
  const pairs = [items.slice(0, 2), items.slice(2, 4)];

  return (
    <div className="relative mx-auto w-full max-w-6xl lg:pt-6">
      {/* Desktop Curved Golden Rope spanning all 4 columns */}
      <div className="js-reveal-item pointer-events-none absolute top-0 left-0 z-10 hidden h-[100px] w-full lg:block">
        <svg
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d={wirePath}
            fill="none"
            stroke="#B48740"
            strokeOpacity="0.9"
            strokeWidth="2.4"
          />
          <path
            d={wirePath}
            fill="none"
            stroke="#593B19"
            strokeOpacity="0.22"
            strokeWidth="4.2"
            strokeDasharray="6 6"
          />
        </svg>
      </div>

      {/* Mobile/Tablet: pairs of 2 sharing 1 curved rope per row. Desktop: flattened 4-column grid via lg:contents */}
      <div className="relative z-10 space-y-10 sm:space-y-12 lg:grid lg:grid-cols-4 lg:items-start lg:gap-6 lg:space-y-0">
        {pairs.map((pair, pairIdx) => (
          <div
            key={pair[0]?.id ?? pairIdx}
            className="relative pt-5 sm:pt-6 lg:contents"
          >
            {/* Mobile & Tablet Shared Curved Golden Rope spanning 2 images per row */}
            <div className="js-reveal-item pointer-events-none absolute top-0 left-0 z-10 h-[68px] w-full lg:hidden">
              <svg
                viewBox="0 0 600 68"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="h-full w-full"
              >
                <path
                  d="M -10,12 Q 300,60 610,12"
                  fill="none"
                  stroke="#B48740"
                  strokeOpacity="0.9"
                  strokeWidth="2.2"
                />
                <path
                  d="M -10,12 Q 300,60 610,12"
                  fill="none"
                  stroke="#593B19"
                  strokeOpacity="0.2"
                  strokeWidth="3.8"
                  strokeDasharray="5 5"
                />
              </svg>
            </div>

            <div className="relative z-10 grid grid-cols-2 justify-items-center gap-x-3.5 sm:gap-x-7 lg:contents">
              {pair.map((item, inPairIdx) => {
                const idx = pairIdx * 2 + inPairIdx;
                return (
                  <div
                    key={item.id}
                    className={cn(
                      "js-reveal-item relative mt-[18px] flex w-full max-w-[260px] flex-col items-center sm:mt-[16px] sm:max-w-none",
                      item.desktopOffsetClass
                    )}
                  >
                    {/* Left-Right Pendulum Swing driven by GSAP ScrollTrigger */}
                    <div className="js-polaroid-float w-full">
                      {/* Gentle ambient left-right breeze swing */}
                      <div
                        className="animate-pendulum-sway w-full"
                        style={{ animationDelay: `${-(idx * 1.15)}s` }}
                      >
                        {/* Tilted Polaroid with hover straighten */}
                        <div
                          className={cn(
                            "group relative w-full origin-top transition-transform duration-500 ease-out hover:rotate-0 hover:scale-[1.03]",
                            item.tiltClass
                          )}
                        >
                          {/* Wooden Clothespin clipped cleanly right onto the shared curved rope */}
                          <div className="absolute -top-6 left-1/2 z-20 -translate-x-1/2 scale-[0.78] sm:-top-7 sm:scale-100">
                            <WoodenClothespin />
                          </div>

                          {/* Classic White Polaroid Mat Frame */}
                          <figure className="relative overflow-hidden rounded-[4px] border border-antique-gold/30 bg-[#FCF9F1] p-2 pb-3 shadow-[0_18px_36px_-14px_rgba(52,35,29,0.34)] sm:p-3 sm:pb-5 sm:shadow-[0_22px_45px_-14px_rgba(52,35,29,0.34)]">
                            <div className="relative aspect-[4/4.65] w-full overflow-hidden rounded-[2px] bg-gradient-to-br from-[#7B1E19] via-[#5F1512] to-[#3B0B09]">
                              {item.photoSrc ? (
                                <Image
                                  src={item.photoSrc}
                                  alt={t(item.alt)}
                                  fill
                                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 280px, 260px"
                                  className={cn(
                                    "object-cover transition-transform duration-700 ease-out group-hover:scale-105",
                                    item.objectPositionClass ?? "object-center"
                                  )}
                                />
                              ) : (
                                <div className="relative flex h-full w-full flex-col items-center justify-center p-4 text-center text-ivory">
                                  <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-2.5 border border-light-gold/35"
                                  />
                                  <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute top-1/2 left-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 opacity-18"
                                  >
                                    <Image
                                      src="/images/hero-mandala.png"
                                      alt=""
                                      fill
                                      sizes="128px"
                                      className="object-contain select-none"
                                    />
                                  </div>

                                  <div className="relative z-10 flex flex-col items-center">
                                    <span
                                      lang={language}
                                      className={cn(
                                        "mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-gold/55 bg-deep-red/70 text-xs font-semibold text-light-gold",
                                        language === "bn"
                                          ? "font-bengali-serif"
                                          : "font-english-serif"
                                      )}
                                    >
                                      {t(item.badgeNumber)}
                                    </span>
                                    <BilingualText
                                      text={
                                        TRANSLATIONS.invitation.momentsSection
                                          .photoPending
                                      }
                                      as="p"
                                      variant="caption"
                                      className="max-w-[155px] text-[11px] leading-relaxed text-ivory/90"
                                    />
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Polaroid Caption Strip */}
                            <figcaption className="mt-2 text-center sm:mt-3">
                              <p
                                lang={language}
                                className={cn(
                                  "text-xs font-semibold text-dark-brown sm:text-sm",
                                  language === "bn"
                                    ? "font-bengali-serif"
                                    : "font-english-serif"
                                )}
                              >
                                {t(item.caption)}
                              </p>
                              <p
                                lang={language}
                                className={cn(
                                  "mt-0.5 text-[10px] italic text-text-brown/80 sm:text-[11px]",
                                  language === "bn"
                                    ? "font-bengali-sans not-italic"
                                    : "font-english-serif"
                                )}
                              >
                                {t(item.subCaption)}
                              </p>
                            </figcaption>
                          </figure>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Hanging Polaroid Couple Gallery ("আমাদের গল্প").
 * Two rows of 4 hanging columns floating smoothly with scroll.
 */
export function CoupleGallery() {
  const firstRow = COUPLE_GALLERY.slice(0, 4);
  const secondRow = COUPLE_GALLERY.slice(4, 8);

  return (
    <section
      id="moments"
      className="relative z-20 flex min-h-[100svh] w-full items-center overflow-hidden bg-warm-cream px-4 py-24 text-dark-brown sm:px-6 lg:px-8"
      style={{
        background:
          "linear-gradient(180deg, #EDE1C5 0%, #F2E8D1 60%, #F7F0DE 100%)",
      }}
    >
      {/* Subtle artisanal paper grain */}
      <div
        aria-hidden="true"
        className="wedding-texture-overlay pointer-events-none absolute inset-0"
      />
      {/* Subtle rotating corner mandala watermarks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 opacity-14"
      >
        <div className="js-parallax-rotate">
          <div className="animate-mandala-slow h-[220px] w-[220px] sm:h-[290px] sm:w-[290px]">
            <Image
              src="/images/hero-mandala.png"
              alt=""
              width={295}
              height={295}
              sizes="290px"
              className="h-full w-full object-contain select-none"
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 opacity-14"
      >
        <div className="js-parallax-rotate">
          <div
            className="animate-mandala-slow h-[220px] w-[220px] sm:h-[290px] sm:w-[290px]"
            style={{ animationDirection: "reverse" }}
          >
            <Image
              src="/images/hero-mandala.png"
              alt=""
              width={295}
              height={295}
              sizes="290px"
              className="h-full w-full object-contain select-none"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Centered Header */}
        <div className="js-reveal-item text-center">
          <BilingualText
            text={TRANSLATIONS.invitation.momentsSection.eyebrow}
            as="p"
            variant="caption"
            className="text-vermilion"
          />
          <BilingualText
            text={TRANSLATIONS.invitation.momentsSection.title}
            as="h2"
            variant="heading"
            className="mt-1.5 text-dark-brown"
          />
          <div
            aria-hidden="true"
            className="mt-3 mb-10 flex items-center justify-center gap-2 sm:mb-12"
          >
            <span className="h-1 w-1 rounded-full bg-antique-gold" />
            <span className="h-1.5 w-1.5 rotate-45 bg-antique-gold" />
            <span className="h-1 w-1 rounded-full bg-antique-gold" />
          </div>
        </div>

        {/* Two Curved Rope Hanging Rows (8 Polaroids total) */}
        <div className="space-y-11 sm:space-y-14 lg:space-y-20">
          <GalleryRow
            items={firstRow}
            wirePath="M -10,12 Q 500,84 1010,12"
          />
          <GalleryRow
            items={secondRow}
            wirePath="M -10,12 Q 500,84 1010,12"
          />
        </div>
      </div>
    </section>
  );
}
