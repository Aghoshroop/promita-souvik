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
 * Ivory Bride Showcase section: arched portrait card on left, editorial Bengali/English typography on right.
 */
export function BrideShowcase() {
  const { language, t } = useLanguage();

  return (
    <section
      id="bride"
      className="wedding-texture-overlay relative z-20 flex min-h-[92svh] w-full items-center overflow-x-clip bg-ivory px-4 pt-20 pb-36 text-dark-brown sm:px-6 sm:pb-28 md:pb-20 lg:px-8"
    >
      {/* Top-left marigold & jasmine garland swag */}
      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute top-0 left-0 z-[5]"
      >
        <div className="js-parallax-down">
          <div className="animate-garland-sway w-[108px] sm:w-[155px] md:w-[190px] lg:w-[220px]">
            <Image
              src="/images/bride-garland.png"
              alt=""
              width={384}
              height={600}
              sizes="(max-width: 640px) 108px, (max-width: 768px) 155px, (max-width: 1024px) 190px, 220px"
              className="h-auto w-full drop-shadow-[0_10px_22px_rgba(52,35,29,0.22)] select-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom-right ceremonial brass kalash & marigold urli */}
      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute right-2 bottom-2 z-[5] sm:right-8 sm:bottom-4 lg:right-12"
      >
        <div className="js-parallax-up w-[88px] sm:w-[130px] md:w-[155px] lg:w-[175px]">
          <Image
            src="/images/bride-urli.png"
            alt=""
            width={342}
            height={600}
            sizes="(max-width: 640px) 88px, (max-width: 768px) 130px, (max-width: 1024px) 155px, 175px"
            className="h-auto w-full drop-shadow-[0_12px_24px_rgba(52,35,29,0.28)] select-none"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
        {/* Arched Portrait Card */}
        <div className="js-reveal-item js-bride-card md:col-span-5">
          <div className="js-parallax-card">
            <ArchedPortraitCard
              role="bride"
              title={WEDDING_DATA.couple.bride.fullName}
              statusText={WEDDING_DATA.couple.bride.photoPlaceholder}
              src={WEDDING_DATA.couple.bride.photoSrc}
            />
          </div>
        </div>

        {/* Bride Editorial Details */}
        <div className="js-bride-text flex flex-col items-center text-center md:col-span-7 md:items-start md:text-left">
          <BilingualText
            text={TRANSLATIONS.invitation.brideSection.eyebrow}
            as="span"
            variant="caption"
            className="js-reveal-item text-vermilion"
          />

          <h2
            lang={language}
            className={cn(
              "js-reveal-item mt-2 text-dark-brown",
              language === "bn"
                ? "font-bengali-serif text-3xl font-bold leading-[1.35] sm:text-5xl"
                : "font-english-serif text-4xl font-semibold leading-[1.15] sm:text-5xl"
            )}
          >
            {t(TRANSLATIONS.invitation.brideSection.fullName)}
          </h2>

          <p
            lang={language === "bn" ? "en" : "bn"}
            className={cn(
              "js-reveal-item mt-1.5 text-text-brown",
              language === "bn"
                ? "font-english-serif text-xl italic sm:text-2xl"
                : "font-bengali-serif text-xl sm:text-2xl"
            )}
          >
            {t(TRANSLATIONS.invitation.brideSection.secondaryName)}
          </p>

          <div
            aria-hidden="true"
            className="js-reveal-item my-5 h-px w-24 bg-gradient-to-r from-vermilion/60 via-antique-gold to-transparent"
          />

          <BilingualText
            text={TRANSLATIONS.invitation.brideSection.description}
            as="p"
            variant="body"
            className="js-reveal-item max-w-lg text-text-brown"
          />
        </div>
      </div>
    </section>
  );
}
