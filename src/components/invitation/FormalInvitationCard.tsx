"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TRANSLATIONS } from "@/data/translations";
import { WEDDING_DATA } from "@/data/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";
import { BilingualText } from "@/components/typography/BilingualText";

/**
 * Section 6 (Ivory): Formal Invitation Card ("নিমন্ত্রণপত্র").
 * Features the crimson sealed envelope framed by bottom-left & bottom-right brass kalash urlis,
 * opening interactively into the formal wedding letter.
 */
export function FormalInvitationCard() {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <section
      id="invitation-letter"
      className="wedding-texture-overlay relative z-20 flex min-h-[86svh] w-full items-center overflow-hidden bg-ivory px-4 pt-20 pb-36 text-dark-brown sm:px-6 sm:pb-28 md:py-24 lg:px-8"
    >
      {/* Bottom-left & Bottom-right brass kalash & marigold urlis */}
      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute bottom-2 left-2 z-[5] sm:bottom-4 sm:left-6 lg:left-12"
      >
        <div className="js-parallax-up w-[82px] sm:w-[120px] md:w-[140px]">
          <Image
            src="/images/bride-urli.png"
            alt=""
            width={342}
            height={600}
            sizes="(max-width: 640px) 82px, (max-width: 768px) 120px, 140px"
            className="h-auto w-full drop-shadow-[0_10px_20px_rgba(52,35,29,0.22)] select-none"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute right-2 bottom-2 z-[5] sm:right-6 sm:bottom-4 lg:right-12"
      >
        <div className="js-parallax-up w-[82px] sm:w-[120px] md:w-[140px]">
          <Image
            src="/images/bride-urli.png"
            alt=""
            width={342}
            height={600}
            sizes="(max-width: 640px) 82px, (max-width: 768px) 120px, 140px"
            className="h-auto w-full drop-shadow-[0_10px_20px_rgba(52,35,29,0.22)] select-none"
          />
        </div>
      </div>

      <div className="js-letter-content relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <div className="js-reveal-item">
          <BilingualText
            text={TRANSLATIONS.invitation.formalInvitationSection.title}
            as="h2"
            variant="heading"
            className="text-dark-brown"
          />
        </div>

        <div className="js-reveal-item mt-8 w-full">
          <AnimatePresence mode="wait">
            {!isLetterOpen ? (
              <motion.div
                key="sealed-red-envelope"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => setIsLetterOpen(true)}
                  aria-label={t(
                    TRANSLATIONS.invitation.formalInvitationSection.openAriaLabel
                  )}
                  className="group relative w-[min(86vw,380px)] cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-vermilion"
                >
                  <div className="relative aspect-[1.52/1] w-full overflow-hidden rounded-xl bg-deep-red shadow-[0_24px_50px_-14px_rgba(52,35,29,0.52)] transition-transform duration-300 group-hover:-translate-y-1 group-active:scale-[0.99]">
                    {/* Crimson Folded Envelope SVG */}
                    <svg
                      viewBox="0 0 400 263"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <defs>
                        <linearGradient id="redEnvGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#9A241D" />
                          <stop offset="100%" stopColor="#6D1713" />
                        </linearGradient>
                      </defs>
                      <rect width="400" height="263" rx="12" fill="url(#redEnvGrad)" />
                      {/* Side & bottom triangular folds */}
                      <polygon
                        points="0,0 200,145 0,263"
                        fill="#811F1A"
                        stroke="#C49A52"
                        strokeOpacity="0.45"
                        strokeWidth="1"
                      />
                      <polygon
                        points="400,0 200,145 400,263"
                        fill="#771B17"
                        stroke="#C49A52"
                        strokeOpacity="0.45"
                        strokeWidth="1"
                      />
                      <polygon
                        points="0,263 200,130 400,263"
                        fill="#8C221C"
                        stroke="#E0BC77"
                        strokeOpacity="0.5"
                        strokeWidth="1"
                      />
                      {/* Top flap */}
                      <polygon
                        points="0,0 400,0 200,142"
                        fill="#9E261F"
                        stroke="#E0BC77"
                        strokeOpacity="0.65"
                        strokeWidth="1.2"
                      />
                    </svg>

                    {/* Centered Antique Gold Wax Seal */}
                    <div className="absolute top-[52%] left-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ivory/75 bg-gradient-to-br from-light-gold via-antique-gold to-[#9E7532] shadow-[0_8px_18px_rgba(20,4,3,0.5)] transition-transform duration-300 group-hover:scale-108 sm:h-20 sm:w-20">
                      <span
                        lang={language}
                        className={cn(
                          "text-xs font-bold text-deep-red sm:text-sm",
                          language === "bn"
                            ? "font-bengali-serif"
                            : "font-english-serif tracking-wide"
                        )}
                      >
                        {t(WEDDING_DATA.monogram)}
                      </span>
                    </div>
                  </div>
                </button>

                <BilingualText
                  text={TRANSLATIONS.invitation.formalInvitationSection.tapHint}
                  as="p"
                  variant="caption"
                  className="mt-4 text-vermilion"
                />
              </motion.div>
            ) : (
              <motion.div
                key="opened-formal-letter"
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto w-full max-w-lg rounded-2xl border-2 border-antique-gold/70 bg-warm-cream/90 p-6 text-center shadow-[0_24px_55px_-16px_rgba(52,35,29,0.35)] sm:p-9"
              >
                <BilingualText
                  text={WEDDING_DATA.auspiciousInvocation}
                  as="p"
                  variant="caption"
                  className="text-vermilion"
                />

                <BilingualText
                  text={
                    TRANSLATIONS.invitation.formalInvitationSection
                      .letterHeading
                  }
                  as="h3"
                  variant="subheading"
                  className="mt-2 text-dark-brown"
                />

                <OrnamentalDivider
                  variant="lotus"
                  tone="gold"
                  className="my-2 max-w-xs"
                />

                <BilingualText
                  text={
                    TRANSLATIONS.invitation.formalInvitationSection.letterBody
                  }
                  as="p"
                  variant="body"
                  className="mt-2 text-dark-brown"
                />

                <div className="mt-4 rounded-xl border border-antique-gold/45 bg-ivory/85 px-4 py-3">
                  <BilingualText
                    text={WEDDING_DATA.date}
                    as="p"
                    variant="subheading"
                    className="text-vermilion"
                  />
                  <BilingualText
                    text={
                      TRANSLATIONS.invitation.formalInvitationSection
                        .letterPendingNote
                    }
                    as="p"
                    variant="caption"
                    className="mt-1 text-text-brown"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setIsLetterOpen(false)}
                  className="mt-6 inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-vermilion/45 bg-ivory px-5 py-1.5 text-xs font-medium text-vermilion transition-colors hover:bg-vermilion hover:text-ivory"
                >
                  <BilingualText
                    text={
                      TRANSLATIONS.invitation.formalInvitationSection.closeLabel
                    }
                    as="span"
                    variant="caption"
                  />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
