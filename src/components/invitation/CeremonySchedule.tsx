"use client";

import React from "react";
import Image from "next/image";
import { WEDDING_EVENTS } from "@/data/events";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { BilingualText } from "@/components/typography/BilingualText";

/**
 * Section 7 (Warm Ivory/Cream): Alternating Vertical Wedding Ceremony Timeline
 * flanked at the base by traditional Bengali Banana Plants (কলাগাছ).
 */
export function CeremonySchedule() {
  const { language, t } = useLanguage();

  return (
    <section
      id="schedule"
      className="relative z-30 overflow-hidden bg-warm-cream px-4 pt-20 pb-36 text-dark-brown sm:px-6 sm:pb-32 md:py-24 lg:px-8"
      style={{
        background:
          "linear-gradient(180deg, #F7F0DE 0%, #F7F0DE 55%, #EDE1C5 100%)",
      }}
    >
      {/* Subtle artisanal paper grain */}
      <div
        aria-hidden="true"
        className="wedding-texture-overlay pointer-events-none absolute inset-0"
      />
      {/* Subtle centered mandala watermark behind middle of timeline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-16"
      >
        <div className="js-parallax-rotate">
          <div className="animate-mandala-slow h-[300px] w-[300px] sm:h-[420px] sm:w-[420px]">
            <Image
              src="/images/hero-mandala.png"
              alt=""
              width={295}
              height={295}
              sizes="(max-width: 640px) 300px, 420px"
              className="h-full w-full object-contain select-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom-left & Bottom-right auspicious Banana Plants (কলাগাছ) */}
      <div
        aria-hidden="true"
        className="js-schedule-item pointer-events-none absolute bottom-0 left-1 z-[5] sm:left-4 lg:left-10"
      >
        <div className="w-[88px] sm:w-[126px] md:w-[150px] lg:w-[170px]">
          <Image
            src="/images/banana-plant.png"
            alt=""
            width={683}
            height={988}
            sizes="(max-width: 640px) 88px, (max-width: 768px) 126px, (max-width: 1024px) 150px, 170px"
            className="h-auto w-full drop-shadow-[0_10px_20px_rgba(52,35,29,0.2)] select-none"
          />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="js-schedule-item pointer-events-none absolute right-1 bottom-0 z-[5] sm:right-4 lg:right-10"
      >
        <div className="w-[88px] sm:w-[126px] md:w-[150px] lg:w-[170px]">
          <Image
            src="/images/banana-plant.png"
            alt=""
            width={683}
            height={988}
            sizes="(max-width: 640px) 88px, (max-width: 768px) 126px, (max-width: 1024px) 150px, 170px"
            className="h-auto w-full -scale-x-100 drop-shadow-[0_10px_20px_rgba(52,35,29,0.2)] select-none"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl">
        {/* Centered Header */}
        <div className="js-reveal-item text-center">
          <BilingualText
            text={TRANSLATIONS.invitation.scheduleSection.eyebrow}
            as="p"
            variant="caption"
            className="text-vermilion"
          />
          <BilingualText
            text={TRANSLATIONS.invitation.scheduleSection.title}
            as="h2"
            variant="heading"
            className="mt-1.5 text-dark-brown"
          />
          <div
            aria-hidden="true"
            className="mt-3 mb-12 flex items-center justify-center gap-2"
          >
            <span className="h-1 w-1 rounded-full bg-antique-gold" />
            <span className="h-1.5 w-1.5 rotate-45 bg-antique-gold" />
            <span className="h-1 w-1 rounded-full bg-antique-gold" />
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Vertical Spine (left-aligned on mobile, centered on md+) */}
          <div
            aria-hidden="true"
            className="js-timeline-spine pointer-events-none absolute top-2 bottom-2 left-5 w-px bg-gradient-to-b from-transparent via-antique-gold/75 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-8 md:space-y-10">
            {WEDDING_EVENTS.map((ev, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={ev.id}
                  data-side={isLeft ? "left" : "right"}
                  className="js-schedule-item relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-10"
                >
                  {/* Numbered Gold Node Badge */}
                  <div
                    aria-hidden="true"
                    className="absolute top-6 left-5 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-ivory bg-antique-gold text-xs font-bold text-dark-brown shadow-sm md:top-1/2 md:left-1/2 md:h-9 md:w-9 md:-translate-y-1/2"
                  >
                    <span
                      lang={language}
                      className={
                        language === "bn"
                          ? "font-bengali-sans"
                          : "font-english-sans"
                      }
                    >
                      {t(ev.stepNumber)}
                    </span>
                  </div>

                  {/* Card Container alternating left/right on desktop */}
                  <div
                    className={cn(
                      "pl-12 md:pl-0",
                      isLeft
                        ? "md:col-start-1 md:pr-6 md:text-right"
                        : "md:col-start-2 md:pl-6 md:text-left"
                    )}
                  >
                    <article
                      className={cn(
                        "rounded-2xl border bg-ivory/95 p-5 shadow-[0_14px_34px_-14px_rgba(52,35,29,0.25)] transition-transform duration-200 hover:-translate-y-0.5 sm:p-6",
                        ev.status === "confirmed"
                          ? "border-vermilion/45"
                          : "border-antique-gold/50"
                      )}
                    >
                      <div
                        className={cn(
                          "inline-flex flex-wrap items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium",
                          ev.status === "confirmed"
                            ? "bg-vermilion text-ivory"
                            : "bg-deep-red/90 text-ivory"
                        )}
                      >
                        <span
                          lang={language}
                          className={
                            language === "bn"
                              ? "font-bengali-sans"
                              : "font-english-sans"
                          }
                        >
                          {t(ev.date)}
                        </span>
                        <span aria-hidden="true" className="opacity-65">
                          •
                        </span>
                        <span
                          lang={language}
                          className={
                            language === "bn"
                              ? "font-bengali-sans"
                              : "font-english-sans"
                          }
                        >
                          {t(ev.time)}
                        </span>
                      </div>

                      <h3
                        lang={language}
                        className={cn(
                          "mt-3 text-dark-brown",
                          language === "bn"
                            ? "font-bengali-serif text-xl font-bold sm:text-2xl"
                            : "font-english-serif text-2xl font-semibold sm:text-3xl"
                        )}
                      >
                        {t(ev.title)}
                      </h3>

                      <BilingualText
                        text={ev.subtitle}
                        as="p"
                        variant="caption"
                        className="mt-0.5 text-antique-gold"
                      />

                      <BilingualText
                        text={ev.description}
                        as="p"
                        variant="body"
                        className="mt-2.5 text-sm text-text-brown"
                      />
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
