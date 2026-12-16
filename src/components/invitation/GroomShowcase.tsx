"use client";

import React from "react";
import Image from "next/image";
import { TRANSLATIONS } from "@/data/translations";
import { WEDDING_DATA } from "@/data/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { ArchedPortraitCard } from "@/components/ui/ArchedPortraitCard";
import { BilingualText } from "@/components/typography/BilingualText";

/**
 * Vermilion Red Groom Showcase section: editorial typography on left, arched portrait card on right.
 */
export function GroomShowcase() {
  const { language, t } = useLanguage();

  return (
    <section
      id="groom"
      className="wedding-texture-overlay relative z-10 flex min-h-[92svh] w-full items-center overflow-x-clip px-4 pt-24 pb-36 text-ivory sm:px-6 sm:pb-28 md:py-20 lg:px-8"
      style={{
        background:
          "radial-gradient(circle at 30% 45%, #A52A22 0%, #811F1A 52%, #681714 100%)",
      }}
    >
      {/* Top-right single golden hanging diya lamp */}
      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute -top-4 right-2 z-[5] sm:-top-5 sm:right-6 lg:right-10"
      >
        <div className="js-parallax-down">
          <div className="animate-garland-sway w-[70px] sm:w-[98px] md:w-[114px] lg:w-[128px]">
            <Image
              src="/images/hero-diya-lamp.png"
              alt=""
              width={248}
              height={576}
              sizes="(max-width: 640px) 70px, (max-width: 768px) 98px, (max-width: 1024px) 114px, 128px"
              className="h-auto w-full drop-shadow-[0_12px_26px_rgba(255,210,115,0.34)] select-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom-left ceremonial brass kalash & marigold urli */}
      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute bottom-2 left-2 z-[5] sm:bottom-4 sm:left-6 lg:left-10"
      >
        <div className="js-parallax-up w-[88px] sm:w-[128px] md:w-[150px] lg:w-[170px]">
          <Image
            src="/images/bride-urli.png"
            alt=""
            width={342}
            height={600}
            sizes="(max-width: 640px) 88px, (max-width: 768px) 128px, (max-width: 1024px) 150px, 170px"
            className="h-auto w-full drop-shadow-[0_12px_24px_rgba(20,4,3,0.45)] select-none"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
        {/* Groom Editorial Details (left on desktop, below portrait on mobile) */}
        <div className="js-groom-text order-2 flex flex-col items-center text-center md:order-1 md:col-span-7 md:items-start md:text-left">
          <BilingualText
            text={TRANSLATIONS.invitation.groomSection.eyebrow}
            as="span"
            variant="caption"
            className="js-reveal-item text-light-gold"
          />

          <h2
            lang={language}
            className={cn(
              "js-reveal-item mt-2 text-ivory",
              language === "bn"
                ? "font-bengali-serif text-3xl font-bold leading-[1.35] sm:text-5xl"
                : "font-english-serif text-4xl font-semibold leading-[1.15] sm:text-5xl"
            )}
          >
            {t(TRANSLATIONS.invitation.groomSection.fullName)}
          </h2>

          <p
            lang={language === "bn" ? "en" : "bn"}
            className={cn(
              "js-reveal-item mt-1.5 text-light-gold/90",
              language === "bn"
                ? "font-english-serif text-xl italic sm:text-2xl"
                : "font-bengali-serif text-xl sm:text-2xl"
            )}
          >
            {t(TRANSLATIONS.invitation.groomSection.secondaryName)}
          </p>

          <div
            aria-hidden="true"
            className="js-reveal-item my-5 h-px w-24 bg-gradient-to-r from-light-gold via-light-gold/50 to-transparent"
          />

          <BilingualText
            text={TRANSLATIONS.invitation.groomSection.description}
            as="p"
            variant="body"
            className="js-reveal-item max-w-lg text-ivory/90"
          />
        </div>

        {/* Arched Portrait Card (right on desktop, top on mobile) */}
        <div className="js-reveal-item js-groom-card order-1 md:order-2 md:col-span-5">
          <div className="js-parallax-card">
            <ArchedPortraitCard
              role="groom"
              title={WEDDING_DATA.couple.groom.fullName}
              statusText={WEDDING_DATA.couple.groom.photoPlaceholder}
              src={WEDDING_DATA.couple.groom.photoSrc}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
