"use client";

import React from "react";
import Image from "next/image";
import { COUPLE_GALLERY } from "@/data/gallery";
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
      {/* Top grip */}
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
      {/* Metallic spring coil */}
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
      {/* Clamping prong */}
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

/**
 * Hanging Polaroid Couple Gallery ("আমাদের গল্প").
 * Suspends Polaroid photo frames along a warm golden twine cord with wooden clothespins.
 */
export function CoupleGallery() {
  const { language, t } = useLanguage();

  return (
    <section
      id="moments"
      className="wedding-texture-overlay relative z-20 flex min-h-[92svh] w-full items-center overflow-hidden bg-gradient-to-b from-warm-cream via-warm-cream/95 to-ivory px-4 py-24 text-dark-brown sm:px-6 lg:px-8"
    >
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

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        {/* Centered Header matching reference ("ছোট্ট মিষ্টি মুহূর্ত / আমাদের গল্প") */}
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

        {/* Hanging String + Polaroid Photo Frames */}
        <div className="relative mx-auto w-full max-w-4xl pt-4 md:pt-8">
          {/* Desktop Diagonal Curved Golden Twine Wire passing behind clothespins */}
          <svg
            viewBox="0 0 1000 112"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="js-reveal-item pointer-events-none absolute top-0 left-0 z-10 hidden h-[112px] w-full md:block"
          >
            <path
              d="M -20,92 Q 500,52 1020,8"
              fill="none"
              stroke="#B48740"
              strokeOpacity="0.88"
              strokeWidth="2.2"
            />
            <path
              d="M -20,93.5 Q 500,53.5 1020,9.5"
              fill="none"
              stroke="#593B19"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
          </svg>

          {/* 3 Hanging Polaroid Frames */}
          <div className="relative z-10 grid grid-cols-1 justify-items-center gap-12 md:grid-cols-3 md:items-start md:gap-8 lg:gap-10">
            {COUPLE_GALLERY.map((item, idx) => (
              <div
                key={item.id}
                className={cn(
                  "js-reveal-item relative flex w-[min(78vw,275px)] flex-col items-center md:w-full",
                  item.desktopOffsetClass
                )}
              >
                {/* Mobile individual hanging cord above clothespin */}
                <div
                  aria-hidden="true"
                  className="mb-[-14px] h-7 w-px bg-gradient-to-b from-transparent via-antique-gold to-[#9B7542] md:hidden"
                />

                {/* Clothespin + Tilted Swaying Polaroid */}
                <div
                  className={cn(
                    "group relative w-full origin-top transition-transform duration-500 ease-out hover:rotate-0 hover:scale-[1.03]",
                    item.tiltClass
                  )}
                >
                  {/* Wooden Clothespin clipped onto twine & top edge */}
                  <div className="absolute -top-7 left-1/2 z-20 -translate-x-1/2">
                    <WoodenClothespin />
                  </div>

                  {/* Classic White Polaroid Mat Frame */}
                  <figure className="relative overflow-hidden rounded-[4px] border border-antique-gold/30 bg-[#FCF9F1] p-3 pb-5 shadow-[0_22px_45px_-14px_rgba(52,35,29,0.34)] sm:p-3.5 sm:pb-6">
                    {/* Inner Photograph Viewport */}
                    <div className="relative aspect-[4/4.7] w-full overflow-hidden rounded-[2px] bg-gradient-to-br from-[#7B1E19] via-[#5F1512] to-[#3B0B09]">
                      {item.photoSrc ? (
                        <Image
                          src={item.photoSrc}
                          alt={t(item.alt)}
                          fill
                          sizes="(max-width: 768px) 275px, 280px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="relative flex h-full w-full flex-col items-center justify-center p-5 text-center text-ivory">
                          {/* Inner fine gold frame border */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-2.5 border border-light-gold/35"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute top-1/2 left-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 opacity-18"
                          >
                            <Image
                              src="/images/hero-mandala.png"
                              alt=""
                              fill
                              sizes="144px"
                              className="object-contain select-none"
                            />
                          </div>

                          <div className="relative z-10 flex flex-col items-center">
                            <span
                              lang={language}
                              className={cn(
                                "mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-gold/55 bg-deep-red/70 text-xs font-semibold text-light-gold",
                                language === "bn"
                                  ? "font-bengali-serif"
                                  : "font-english-serif"
                              )}
                            >
                              {idx === 0 ? "০১" : idx === 1 ? "০২" : "০৩"}
                            </span>
                            <BilingualText
                              text={TRANSLATIONS.invitation.momentsSection.photoPending}
                              as="p"
                              variant="caption"
                              className="max-w-[165px] text-xs leading-relaxed text-ivory/90"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Polaroid Caption Strip */}
                    <figcaption className="mt-3.5 text-center">
                      <p
                        lang={language}
                        className={cn(
                          "text-sm font-semibold text-dark-brown sm:text-base",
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
                          "mt-0.5 text-[11px] italic text-text-brown/80 sm:text-xs",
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
