"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { TRANSLATIONS } from "@/data/translations";
import { WEDDING_DATA } from "@/data/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { BilingualText } from "@/components/typography/BilingualText";
import { PetalShower } from "./PetalShower";

interface InvitationHeroProps {
  isActive?: boolean;
  onScrollToBride?: () => void;
}

/**
 * Full-screen heritage Hero section revealed after opening the invitation envelope.
 * Warm bronze-crimson mandap atmosphere with top-left slide-in lanterns & rotating gold mandala.
 */
export function InvitationHero({
  isActive = true,
  onScrollToBride,
}: InvitationHeroProps) {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  const scrollToBride = () => {
    if (onScrollToBride) {
      onScrollToBride();
      return;
    }
    const el = document.getElementById("bride");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative z-30 flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-4 py-20 text-center text-ivory sm:px-6 lg:px-8"
      style={{
        background:
          "radial-gradient(circle at 52% 45%, #8D551F 0%, #6D3D17 34%, #4D1D14 72%, #34110C 100%)",
      }}
    >
      {/* Subtle heritage depth vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(224,188,119,0.16)_0%,transparent_62%)]"
      />

      {/* Celebratory red, maroon, gold & marigold floral petal shower on Hero entry */}
      <PetalShower isActive={isActive} />

      {/* Top-Left Single Golden Diya Lamp: slides in on entry and attaches flush to top-left */}
      <motion.div
        aria-hidden="true"
        initial={
          prefersReducedMotion ? { x: 0, y: 0, opacity: 1 } : { x: -40, y: -150, opacity: 0 }
        }
        animate={
          isActive
            ? { x: 0, y: 0, opacity: 1 }
            : prefersReducedMotion
              ? { x: 0, y: 0, opacity: 1 }
              : { x: -40, y: -150, opacity: 0 }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 1.0,
          delay: prefersReducedMotion ? 0 : 0.12,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute -top-4 left-2 z-[5] sm:-top-5 sm:left-7 lg:left-14"
      >
        <div className="animate-garland-sway w-[74px] sm:w-[104px] md:w-[122px] lg:w-[136px]">
          <Image
            src="/images/hero-diya-lamp.png"
            alt=""
            width={248}
            height={576}
            priority
            sizes="(max-width: 640px) 74px, (max-width: 768px) 104px, (max-width: 1024px) 122px, 136px"
            className="h-auto w-full drop-shadow-[0_12px_26px_rgba(255,210,115,0.34)] select-none"
          />
        </div>
      </motion.div>

      {/* Top-Right Dual Golden Diya Lamps: staggered pair sliding in on entry */}
      <motion.div
        aria-hidden="true"
        initial={
          prefersReducedMotion ? { x: 0, y: 0, opacity: 1 } : { x: 40, y: -150, opacity: 0 }
        }
        animate={
          isActive
            ? { x: 0, y: 0, opacity: 1 }
            : prefersReducedMotion
              ? { x: 0, y: 0, opacity: 1 }
              : { x: 40, y: -150, opacity: 0 }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 1.05,
          delay: prefersReducedMotion ? 0 : 0.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute -top-4 right-1 z-[5] flex items-start sm:-top-5 sm:right-6 lg:right-12"
      >
        {/* Inner slightly higher lamp */}
        <div
          className="animate-garland-sway -mt-8 -mr-3 w-[56px] sm:-mt-12 sm:-mr-4 sm:w-[82px] md:w-[96px] lg:w-[108px]"
          style={{ animationDelay: "-1.5s" }}
        >
          <Image
            src="/images/hero-diya-lamp.png"
            alt=""
            width={248}
            height={576}
            priority
            sizes="(max-width: 640px) 56px, (max-width: 768px) 82px, (max-width: 1024px) 96px, 108px"
            className="h-auto w-full drop-shadow-[0_10px_22px_rgba(255,210,115,0.3)] select-none"
          />
        </div>

        {/* Outer primary hanging lamp */}
        <div
          className="animate-garland-sway w-[72px] sm:w-[104px] md:w-[122px] lg:w-[136px]"
          style={{ animationDelay: "-2.8s" }}
        >
          <Image
            src="/images/hero-diya-lamp.png"
            alt=""
            width={248}
            height={576}
            priority
            sizes="(max-width: 640px) 72px, (max-width: 768px) 104px, (max-width: 1024px) 122px, 136px"
            className="h-auto w-full drop-shadow-[0_12px_26px_rgba(255,210,115,0.34)] select-none"
          />
        </div>
      </motion.div>

      {/* Glowing rotating gold Mandala behind typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-35"
      >
        <div className="js-hero-mandala-parallax">
          <div className="animate-mandala-slow relative h-[360px] w-[360px] sm:h-[500px] sm:w-[500px] lg:h-[580px] lg:w-[580px]">
            <Image
              src="/images/hero-mandala.png"
              alt=""
              fill
              priority
              sizes="(max-width: 640px) 360px, (max-width: 1024px) 500px, 580px"
              className="object-contain drop-shadow-[0_0_24px_rgba(224,188,119,0.25)] select-none"
            />
          </div>
        </div>
      </div>

      {/* Center Typography Stack: hidden until entering from envelope, then revealed once */}
      <div className="js-hero-exit-parallax relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }
          }
          animate={
            isActive
              ? { opacity: 1, y: 0 }
              : prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 22 }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <BilingualText
            text={TRANSLATIONS.invitation.hero.invocation}
            as="p"
            variant="subheading"
            className="text-light-gold drop-shadow-xs"
          />
        </motion.div>

        <motion.h1
          lang={language}
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }
          }
          animate={
            isActive
              ? { opacity: 1, y: 0 }
              : prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 26 }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 1.05,
            delay: prefersReducedMotion ? 0 : 0.3,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={cn(
            "mt-4 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 text-ivory drop-shadow-[0_4px_18px_rgba(20,8,4,0.55)] sm:gap-x-5",
            language === "bn"
              ? "font-bengali-serif text-4xl font-bold leading-[1.3] sm:text-6xl md:text-7xl"
              : "font-english-serif text-5xl font-semibold leading-[1.1] tracking-wide sm:text-7xl md:text-8xl"
          )}
        >
          <span>{t(TRANSLATIONS.invitation.hero.brideFirst)}</span>
          <span className="font-english-serif text-3xl font-normal italic text-light-gold sm:text-5xl md:text-6xl">
            &amp;
          </span>
          <span>{t(TRANSLATIONS.invitation.hero.groomFirst)}</span>
        </motion.h1>

        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
          }
          animate={
            isActive
              ? { opacity: 1, y: 0 }
              : prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 0.95,
            delay: prefersReducedMotion ? 0 : 0.52,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <BilingualText
            text={TRANSLATIONS.invitation.hero.subtitle}
            as="p"
            variant="body"
            className="mt-5 max-w-xl text-ivory/90 drop-shadow-xs"
          />
        </motion.div>

        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
          }
          animate={
            isActive
              ? { opacity: 1, y: 0 }
              : prefersReducedMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 18 }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-light-gold/45 bg-dark-brown/35 px-5 py-1.5 backdrop-blur-xs"
        >
          <BilingualText
            text={WEDDING_DATA.date}
            as="span"
            variant="caption"
            className="text-light-gold"
          />
        </motion.div>
      </div>

      {/* Bottom Scroll Down Cue */}
      <motion.button
        type="button"
        onClick={scrollToBride}
        initial={
          prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
        }
        animate={
          isActive
            ? { opacity: 1, y: 0 }
            : prefersReducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 14 }
        }
        transition={{
          duration: prefersReducedMotion ? 0 : 0.85,
          delay: prefersReducedMotion ? 0 : 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="group absolute bottom-7 left-1/2 z-10 flex min-h-[44px] -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 rounded-full px-4 py-1 text-ivory/85 transition-colors hover:text-light-gold"
      >
        <BilingualText
          text={TRANSLATIONS.invitation.hero.scrollHint}
          as="span"
          variant="caption"
          className="text-[11px] sm:text-xs"
        />
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-y-1"
        >
          <path
            d="M12 5v14m0 0l-6-6m6 6l6-6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </motion.button>
    </section>
  );
}
