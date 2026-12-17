"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";
import { BilingualText } from "@/components/typography/BilingualText";

const TARGET_TIMESTAMP = new Date("2027-01-29T19:00:00+05:30").getTime();

const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toLocalizedDigits(num: number, lang: "bn" | "en", pad = 2): string {
  const str = String(Math.max(0, num)).padStart(pad, "0");
  if (lang === "en") return str;
  return str.replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)] ?? d);
}

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateRemaining(): CountdownParts {
  const diff = Math.max(0, TARGET_TIMESTAMP - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

/**
 * Section 5 (Vermilion Red): Save the Date Calendar Card & Live Wedding Countdown.
 */
export function WeddingDayCountdown() {
  const { language, t } = useLanguage();
  const [remaining, setRemaining] = useState<CountdownParts | null>(null);

  useEffect(() => {
    const update = () => setRemaining(calculateRemaining());
    const rafId = window.requestAnimationFrame(update);
    const intervalId = window.setInterval(update, 1000);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(intervalId);
    };
  }, []);

  const handleDownloadIcs = () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Promita & Souvik Wedding//EN",
      "BEGIN:VEVENT",
      "UID:promita-souvik-20270125@wedding",
      "DTSTAMP:20261215T000000Z",
      "DTSTART:20270129T190000",
      "DTEND:20270130T000000",
      "SUMMARY:Promita Ghosh & Souvik Chowdhury — Shubho Bibaho",
      "LOCATION:Prabhasini Banquet, Indraloke, HB Town, Natagarh, Sodepur, Panihati, West Bengal - 700110",
      "DESCRIPTION:Traditional Bengali Wedding of Promita Ghosh and Souvik Chowdhury at Prabhasini Banquet, HB Town, Sodepur (14 Magh 1433, 7:00 PM).",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Promita-Souvik-Wedding-29Jan2027.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const units = [
    {
      key: "days",
      label: TRANSLATIONS.invitation.weddingDaySection.units.days,
      value: remaining ? toLocalizedDigits(remaining.days, language, 2) : "--",
    },
    {
      key: "hours",
      label: TRANSLATIONS.invitation.weddingDaySection.units.hours,
      value: remaining ? toLocalizedDigits(remaining.hours, language, 2) : "--",
    },
    {
      key: "minutes",
      label: TRANSLATIONS.invitation.weddingDaySection.units.minutes,
      value: remaining ? toLocalizedDigits(remaining.minutes, language, 2) : "--",
    },
    {
      key: "seconds",
      label: TRANSLATIONS.invitation.weddingDaySection.units.seconds,
      value: remaining ? toLocalizedDigits(remaining.seconds, language, 2) : "--",
    },
  ];

  return (
    <section
      id="wedding-day"
      className="wedding-texture-overlay relative z-10 flex min-h-[92svh] w-full items-center overflow-x-clip px-4 pt-24 pb-24 text-ivory sm:px-6 md:py-24 lg:px-8"
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #A52A22 0%, #811F1A 55%, #681714 100%)",
      }}
    >
      {/* Top-left & Top-right hanging golden diya lamps tucked cleanly under Section 4 */}
      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute -top-4 left-2 z-[5] sm:-top-5 sm:left-8 lg:left-14"
      >
        <div className="js-parallax-down">
          <div className="animate-garland-sway w-[64px] sm:w-[92px] md:w-[106px]">
            <Image
              src="/images/hero-diya-lamp.png"
              alt=""
              width={248}
              height={576}
              sizes="(max-width: 640px) 64px, (max-width: 768px) 92px, 106px"
              className="h-auto w-full drop-shadow-[0_10px_22px_rgba(255,210,115,0.3)] select-none"
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute -top-4 right-2 z-[5] sm:-top-5 sm:right-8 lg:right-14"
      >
        <div className="js-parallax-down">
          <div
            className="animate-garland-sway w-[64px] sm:w-[92px] md:w-[106px]"
            style={{ animationDelay: "-2s" }}
          >
            <Image
              src="/images/hero-diya-lamp.png"
              alt=""
              width={248}
              height={576}
              sizes="(max-width: 640px) 64px, (max-width: 768px) 92px, 106px"
              className="h-auto w-full drop-shadow-[0_10px_22px_rgba(255,210,115,0.3)] select-none"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        {/* Centered Header */}
        <div className="js-reveal-item text-center">
          <BilingualText
            text={TRANSLATIONS.invitation.weddingDaySection.eyebrow}
            as="p"
            variant="caption"
            className="text-light-gold"
          />
          <BilingualText
            text={TRANSLATIONS.invitation.weddingDaySection.title}
            as="h2"
            variant="heading"
            className="mt-1.5 text-ivory"
          />
          <OrnamentalDivider
            variant="filigree"
            tone="lightGold"
            className="mx-auto mt-2 max-w-xs"
          />
        </div>

        {/* 2-Column Calendar Card + Live Countdown */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Ivory Save-the-Date Card */}
          <div className="js-reveal-item js-wedding-day-card relative flex justify-center md:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-22"
            >
              <div className="animate-mandala-slow h-72 w-72">
                <Image
                  src="/images/hero-mandala.png"
                  alt=""
                  width={295}
                  height={295}
                  sizes="288px"
                  className="h-full w-full object-contain select-none"
                />
              </div>
            </div>

            <div className="js-parallax-card relative w-full max-w-[300px] rounded-2xl border border-antique-gold/70 bg-ivory px-6 py-8 text-center text-dark-brown shadow-[0_24px_55px_-14px_rgba(20,4,3,0.65)] sm:px-8 sm:py-9">
              <BilingualText
                text={TRANSLATIONS.invitation.weddingDaySection.cardHeader}
                as="p"
                variant="caption"
                className="text-text-brown/85"
              />
              <BilingualText
                text={TRANSLATIONS.invitation.weddingDaySection.monthYear}
                as="p"
                variant="subheading"
                className="mt-1 text-antique-gold"
              />

              <p
                lang={language}
                className={cn(
                  "my-3 text-vermilion",
                  language === "bn"
                    ? "font-bengali-serif text-6xl font-bold leading-none sm:text-7xl"
                    : "font-english-serif text-7xl font-bold leading-none sm:text-8xl"
                )}
              >
                {t(TRANSLATIONS.invitation.weddingDaySection.dayNumber)}
              </p>

              <div className="mx-auto mt-3 inline-flex items-center rounded-full border border-antique-gold/55 bg-warm-cream px-4 py-1">
                <BilingualText
                  text={TRANSLATIONS.invitation.weddingDaySection.dayOfWeek}
                  as="span"
                  variant="caption"
                  className="text-vermilion"
                />
              </div>

              <BilingualText
                text={TRANSLATIONS.invitation.weddingDaySection.timingPending}
                as="p"
                variant="caption"
                className="mt-3 text-text-brown"
              />
            </div>
          </div>

          {/* Right Side: Live Countdown & Add to Calendar */}
          <div className="js-wedding-day-countdown flex flex-col items-center text-center md:col-span-7 md:items-start md:text-left">
            <div className="js-reveal-item">
              <BilingualText
                text={TRANSLATIONS.invitation.weddingDaySection.countingEyebrow}
                as="span"
                variant="caption"
                className="text-light-gold"
              />
              <BilingualText
                text={TRANSLATIONS.invitation.weddingDaySection.countingHeading}
                as="h3"
                variant="subheading"
                className="mt-1 text-ivory"
              />
            </div>

            <div className="js-reveal-item mt-5 grid w-full max-w-md grid-cols-4 gap-2.5 sm:gap-3.5">
              {units.map((unit) => (
                <div
                  key={unit.key}
                  className="flex flex-col items-center justify-center rounded-xl border border-light-gold/35 bg-deep-red/60 px-2 py-3.5 backdrop-blur-xs sm:py-4"
                >
                  <span
                    lang={language}
                    className={cn(
                      "text-2xl font-bold text-ivory tabular-nums sm:text-3xl",
                      language === "bn"
                        ? "font-bengali-serif"
                        : "font-english-serif"
                    )}
                  >
                    {unit.value}
                  </span>
                  <BilingualText
                    text={unit.label}
                    as="span"
                    variant="caption"
                    className="mt-1 text-[10px] text-light-gold/90 sm:text-xs"
                  />
                </div>
              ))}
            </div>

            <BilingualText
              text={TRANSLATIONS.invitation.weddingDaySection.venuePendingNote}
              as="p"
              variant="body"
              className="js-reveal-item mt-5 text-sm text-ivory/85"
            />

            <button
              type="button"
              onClick={handleDownloadIcs}
              className="js-reveal-item mt-5 inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-light-gold/60 bg-deep-red/50 px-5 py-2 text-xs font-medium text-light-gold transition-colors hover:bg-ivory hover:text-vermilion sm:text-sm"
            >
              <span aria-hidden="true">📅</span>
              <BilingualText
                text={TRANSLATIONS.invitation.weddingDaySection.addToCalendar}
                as="span"
                variant="caption"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
