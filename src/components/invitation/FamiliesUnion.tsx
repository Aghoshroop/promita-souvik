"use client";

import React from "react";
import Image from "next/image";
import { FAMILY_DATA } from "@/data/families";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";
import { BilingualText } from "@/components/typography/BilingualText";

/**
 * Section 4 (Ivory): Two Families United Today (Ghosh & Chowdhuri).
 * Flanked symmetrically by faint golden mandala edges and separated by a heritage hairline.
 */
export function FamiliesUnion() {
  const { language, t } = useLanguage();
  const [brideFamily, groomFamily] = FAMILY_DATA;

  return (
    <section
      id="families"
      className="wedding-texture-overlay relative z-20 flex min-h-[82svh] w-full items-center overflow-x-clip bg-ivory px-4 py-20 text-dark-brown sm:px-6 lg:px-8"
    >
      {/* Left & Right edge decorative mandala watermarks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-32 -translate-y-1/2 opacity-22 sm:-left-40 md:-left-44"
      >
        <div className="js-parallax-up">
          <div className="js-parallax-rotate">
            <div className="animate-mandala-slow h-[260px] w-[260px] sm:h-[340px] sm:w-[340px] md:h-[400px] md:w-[400px]">
              <Image
                src="/images/hero-mandala.png"
                alt=""
                width={295}
                height={295}
                sizes="400px"
                className="h-full w-full object-contain select-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-32 -translate-y-1/2 opacity-22 sm:-right-40 md:-right-44"
      >
        <div className="js-parallax-down">
          <div className="js-parallax-rotate">
            <div
              className="animate-mandala-slow h-[260px] w-[260px] sm:h-[340px] sm:w-[340px] md:h-[400px] md:w-[400px]"
              style={{ animationDirection: "reverse" }}
            >
              <Image
                src="/images/hero-mandala.png"
                alt=""
                width={295}
                height={295}
                sizes="400px"
                className="h-full w-full object-contain select-none"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="js-families-content relative z-10 mx-auto w-full max-w-4xl text-center">
        <div className="js-reveal-item">
          <BilingualText
            text={TRANSLATIONS.invitation.familiesSection.title}
            as="h2"
            variant="heading"
            className="text-vermilion"
          />

          {/* Subtle three-dot antique-gold accent */}
          <div
            aria-hidden="true"
            className="mt-3 mb-10 flex items-center justify-center gap-2"
          >
            <span className="h-1 w-1 rounded-full bg-antique-gold" />
            <span className="h-1.5 w-1.5 rotate-45 bg-antique-gold" />
            <span className="h-1 w-1 rounded-full bg-antique-gold" />
          </div>
        </div>

        {/* 2-Column Family Showcase */}
        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-0">
          {/* Center vertical hairline + diamond pin on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-antique-gold/55 to-transparent md:block"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 hidden h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-antique-gold bg-ivory md:block"
          />

          {/* Bride's Family (Left) */}
          <div className="js-reveal-item flex flex-col items-center px-4 md:px-10">
            <BilingualText
              text={TRANSLATIONS.invitation.familiesSection.brideSideLabel}
              as="span"
              variant="caption"
              className="text-antique-gold"
            />
            <h3
              lang={language}
              className={cn(
                "mt-2 text-dark-brown",
                language === "bn"
                  ? "font-bengali-serif text-2xl font-bold sm:text-3xl"
                  : "font-english-serif text-3xl font-semibold sm:text-4xl"
              )}
            >
              {t(brideFamily.surnameTitle)}
            </h3>
            <BilingualText
              text={brideFamily.relationNote}
              as="p"
              variant="caption"
              className="mt-1.5 text-vermilion/85"
            />
            {brideFamily.father && brideFamily.mother ? (
              <div className="mt-5 space-y-2.5">
                <div>
                  <BilingualText
                    text={TRANSLATIONS.invitation.familiesSection.fatherLabel}
                    as="span"
                    variant="caption"
                    className="block text-[11px] text-text-brown/80"
                  />
                  <BilingualText
                    text={brideFamily.father}
                    as="p"
                    variant="subheading"
                    className="mt-0.5 text-dark-brown"
                  />
                </div>

                <BilingualText
                  text={TRANSLATIONS.invitation.familiesSection.andLabel}
                  as="span"
                  variant="caption"
                  className="block text-antique-gold"
                />

                <div>
                  <BilingualText
                    text={TRANSLATIONS.invitation.familiesSection.motherLabel}
                    as="span"
                    variant="caption"
                    className="block text-[11px] text-text-brown/80"
                  />
                  <BilingualText
                    text={brideFamily.mother}
                    as="p"
                    variant="subheading"
                    className="mt-0.5 text-dark-brown"
                  />
                </div>

                {brideFamily.brother && (
                  <div className="border-t border-antique-gold/30 pt-2.5">
                    <BilingualText
                      text={TRANSLATIONS.invitation.familiesSection.brotherLabel}
                      as="span"
                      variant="caption"
                      className="block text-[11px] text-text-brown/80"
                    />
                    <BilingualText
                      text={brideFamily.brother}
                      as="p"
                      variant="subheading"
                      className="mt-0.5 text-dark-brown"
                    />
                  </div>
                )}
              </div>
            ) : (
              <p
                lang={language}
                className={cn(
                  "mt-3 max-w-xs text-sm text-text-brown/85",
                  language === "bn"
                    ? "font-bengali-sans leading-[1.7]"
                    : "font-english-sans leading-relaxed"
                )}
              >
                {t(TRANSLATIONS.invitation.familiesSection.pendingMembers)}
              </p>
            )}
          </div>

          {/* Mobile Horizontal Hairline */}
          <div
            aria-hidden="true"
            className="mx-auto h-px w-36 bg-antique-gold/45 md:hidden"
          />

          {/* Groom's Family (Right) */}
          <div className="js-reveal-item flex flex-col items-center px-4 md:px-10">
            <BilingualText
              text={TRANSLATIONS.invitation.familiesSection.groomSideLabel}
              as="span"
              variant="caption"
              className="text-antique-gold"
            />
            <h3
              lang={language}
              className={cn(
                "mt-2 text-dark-brown",
                language === "bn"
                  ? "font-bengali-serif text-2xl font-bold sm:text-3xl"
                  : "font-english-serif text-3xl font-semibold sm:text-4xl"
              )}
            >
              {t(groomFamily.surnameTitle)}
            </h3>
            <BilingualText
              text={groomFamily.relationNote}
              as="p"
              variant="body"
              className="mt-2 font-medium text-vermilion/90"
            />
            <p
              lang={language}
              className={cn(
                "mt-3 max-w-xs text-sm text-text-brown/85",
                language === "bn"
                  ? "font-bengali-sans leading-[1.7]"
                  : "font-english-sans leading-relaxed"
              )}
            >
              {t(TRANSLATIONS.invitation.familiesSection.pendingMembers)}
            </p>
          </div>
        </div>

        <div className="js-reveal-item">
          <OrnamentalDivider
            variant="filigree"
            tone="gold"
            className="mx-auto mt-12 max-w-xs"
          />
        </div>
      </div>
    </section>
  );
}
