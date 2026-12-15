"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TRANSLATIONS } from "@/data/translations";
import { WEDDING_DATA } from "@/data/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { BilingualText } from "@/components/typography/BilingualText";

interface EnvelopeEntranceProps {
  isOpen: boolean;
  onOpenStart?: () => void;
  onOpenComplete: () => void;
}

/**
 * Interactive traditional Bengali wedding envelope opening experience.
 * Tapping the scalloped "শুভ পরিণয়" seal unfolds the flap and reveals the Hero section.
 */
export function EnvelopeEntrance({
  isOpen,
  onOpenStart,
  onOpenComplete,
}: EnvelopeEntranceProps) {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<"sealed" | "unsealing">("sealed");

  // Lock page scroll while the sealed envelope overlay is visible
  useEffect(() => {
    if (!isOpen) {
      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previousOverflow;
      };
    }
  }, [isOpen]);

  const handleOpen = () => {
    if (stage !== "sealed") return;
    // Start audio synchronously within the user tap gesture for mobile Safari/Chrome support
    onOpenStart?.();
    setStage("unsealing");
    const delayMs = prefersReducedMotion ? 160 : 880;
    window.setTimeout(() => {
      onOpenComplete();
    }, delayMs);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="envelope-overlay"
          initial={{ opacity: 1 }}
          animate={{
            opacity: stage === "unsealing" ? 0 : 1,
            scale: stage === "unsealing" && !prefersReducedMotion ? 1.03 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.55,
            delay: stage === "unsealing" && !prefersReducedMotion ? 0.35 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 py-6"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, #9B251E 0%, #7B1B17 48%, #470D0B 100%)",
          }}
        >
          {/* Light golden aurora shimmering across the maroon background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {/* Full-canvas warm golden aurora sweep */}
            <div
              className="animate-aurora-glow absolute -inset-24 opacity-80 blur-3xl"
              style={{
                background:
                  "radial-gradient(ellipse 65% 45% at 22% 24%, rgba(224, 188, 119, 0.24) 0%, transparent 65%), radial-gradient(ellipse 60% 48% at 80% 76%, rgba(224, 188, 119, 0.22) 0%, transparent 68%), radial-gradient(ellipse 52% 40% at 74% 20%, rgba(196, 154, 82, 0.16) 0%, transparent 62%)",
              }}
            />
            {/* Diagonal champagne-gold aurora ribbon */}
            <div
              className="animate-aurora-glow absolute -top-1/4 -left-1/4 h-[150%] w-[150%] -rotate-12 opacity-65 blur-3xl"
              style={{
                animationDelay: "-5s",
                background:
                  "linear-gradient(115deg, transparent 22%, rgba(224, 188, 119, 0.14) 44%, rgba(247, 240, 222, 0.12) 50%, rgba(196, 154, 82, 0.14) 56%, transparent 76%)",
              }}
            />
            {/* Center halo behind mandala & envelope */}
            <div
              className="absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl sm:h-[760px] sm:w-[760px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(224, 188, 119, 0.26) 0%, rgba(196, 154, 82, 0.10) 45%, transparent 72%)",
              }}
            />
          </div>

          {/* Top bar with language switcher */}
          <div className="absolute top-4 right-4 z-20 sm:top-6 sm:right-6">
            <LanguageSwitcher variant="onDark" />
          </div>

          <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
            {/* Top invitation whisper */}
            <BilingualText
              text={TRANSLATIONS.invitation.envelope.topLabel}
              as="p"
              variant="caption"
              className="relative z-10 mb-4 text-light-gold/95 drop-shadow-xs"
            />

            {/* Envelope wrapper with centered rotating mandala underneath */}
            <div className="relative flex w-full items-center justify-center">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-60"
              >
                <div className="animate-mandala-slow relative h-[430px] w-[430px] sm:h-[600px] sm:w-[600px] md:h-[680px] md:w-[680px]">
                  <Image
                    src="/images/envelope-mandala.png"
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 640px) 430px, (max-width: 768px) 600px, 680px"
                    className="object-contain drop-shadow-[0_0_24px_rgba(224,188,119,0.28)] select-none"
                  />
                </div>
              </div>

              {/* Interactive Envelope Button */}
              <button
                type="button"
                onClick={handleOpen}
                aria-label={t(TRANSLATIONS.invitation.envelope.openAriaLabel)}
                className="group relative z-10 w-[min(86vw,400px)] cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-light-gold"
                style={{ perspective: "1200px" }}
              >
              {/* Envelope Body */}
              <div className="relative aspect-[1.52/1] w-full overflow-visible rounded-xl bg-ivory shadow-[0_26px_60px_-12px_rgba(20,4,3,0.75)] transition-transform duration-300 group-hover:-translate-y-1 group-active:scale-[0.99]">
                {/* Inner invitation card peeking out during open */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    y: stage === "unsealing" && !prefersReducedMotion ? -26 : 0,
                  }}
                  transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
                  className="absolute inset-x-3 top-2 bottom-2 rounded-lg border border-antique-gold/60 bg-warm-cream"
                />

                {/* Envelope Left & Right Side Flaps */}
                <svg
                  viewBox="0 0 400 263"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full rounded-xl"
                >
                  {/* Base cream pocket */}
                  <rect width="400" height="263" rx="12" fill="#F7F0DE" />
                  {/* Left triangle */}
                  <polygon points="0,0 200,145 0,263" fill="#EFE4C9" />
                  {/* Right triangle */}
                  <polygon points="400,0 200,145 400,263" fill="#ECE0C2" />
                  {/* Bottom triangle with subtle warm shadow */}
                  <polygon points="0,263 200,126 400,263" fill="#F5ECD5" stroke="#DFD0AE" strokeWidth="1" />
                </svg>

                {/* Top Triangular Flap (rotates open on click) */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    rotateX:
                      stage === "unsealing" && !prefersReducedMotion ? 175 : 0,
                  }}
                  transition={{ duration: 0.62, ease: [0.4, 0, 0.2, 1] }}
                  style={{ transformOrigin: "top center", transformStyle: "preserve-3d" }}
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[56%]"
                >
                  <svg
                    viewBox="0 0 400 148"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_6px_10px_rgba(52,35,29,0.14)]"
                  >
                    <polygon
                      points="0,0 400,0 200,144"
                      fill="#FAF4E6"
                      stroke="#E2D2AF"
                      strokeWidth="1.2"
                    />
                  </svg>
                </motion.div>

                {/* Scalloped Vermilion Wax / Paper Seal Medallion */}
                <motion.div
                  animate={{
                    scale:
                      stage === "unsealing"
                        ? 0.8
                        : 1,
                    opacity: stage === "unsealing" ? 0 : 1,
                    y: stage === "unsealing" && !prefersReducedMotion ? -14 : 0,
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute top-[52%] left-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-28 sm:w-28"
                >
                  {/* Scalloped badge SVG */}
                  <svg
                    viewBox="0 0 120 120"
                    fill="none"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full drop-shadow-[0_8px_16px_rgba(52,35,29,0.38)] transition-transform duration-300 group-hover:scale-105"
                  >
                    {/* Outer ivory scalloped ring */}
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="#F7F0DE"
                      stroke="#C49A52"
                      strokeWidth="1.6"
                      strokeDasharray="6 4"
                    />
                    {/* Inner crimson wax core */}
                    <circle
                      cx="60"
                      cy="60"
                      r="44"
                      fill="#94211B"
                      stroke="#E0BC77"
                      strokeWidth="1.5"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="39"
                      stroke="#E0BC77"
                      strokeWidth="0.75"
                      strokeOpacity="0.65"
                    />
                  </svg>

                  <div className="relative z-10 flex flex-col items-center leading-tight text-ivory">
                    <span
                      lang={language}
                      className={cn(
                        language === "bn"
                          ? "font-bengali-serif text-sm font-semibold sm:text-base"
                          : "font-english-serif text-sm font-semibold tracking-wide sm:text-base"
                      )}
                    >
                      {t(TRANSLATIONS.invitation.envelope.sealLine1)}
                    </span>
                    <span
                      lang={language}
                      className={cn(
                        language === "bn"
                          ? "font-bengali-serif text-sm font-semibold sm:text-base"
                          : "font-english-serif text-sm font-semibold tracking-wide sm:text-base"
                      )}
                    >
                      {t(TRANSLATIONS.invitation.envelope.sealLine2)}
                    </span>
                  </div>
                </motion.div>
              </div>
            </button>
            </div>

            {/* Couple Caption & Tap Prompt below envelope */}
            <BilingualText
              text={TRANSLATIONS.invitation.envelope.coupleCaption}
              as="p"
              variant="subheading"
              className="mt-5 text-ivory drop-shadow-xs"
            />
            <BilingualText
              text={WEDDING_DATA.date}
              as="p"
              variant="caption"
              className="mt-1 text-light-gold/90"
            />

            <button
              type="button"
              onClick={handleOpen}
              className="mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border border-light-gold/45 bg-deep-red/70 px-4 py-1.5 text-ivory/95 transition-colors hover:border-light-gold hover:bg-vermilion"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-light-gold"
              />
              <BilingualText
                text={TRANSLATIONS.invitation.envelope.tapHint}
                as="span"
                variant="caption"
              />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
