import type { LocalizedText } from "@/config/site-config";

export interface CoupleMomentItem {
  id: string;
  badgeNumber: LocalizedText;
  caption: LocalizedText;
  subCaption: LocalizedText;
  photoSrc: string | null;
  alt: LocalizedText;
  tiltClass: string;
  desktopOffsetClass: string;
}

/**
 * Centralized 8-frame couple photography Polaroid gallery ("আমাদের গল্প").
 * Displayed as 2 hanging rows of 4 columns on desktop (2×2 on tablet, single cascade on mobile).
 * Replace `photoSrc: null` with `/images/gallery-1.jpg`, etc., when actual couple photos are ready.
 */
export const COUPLE_GALLERY: CoupleMomentItem[] = [
  {
    id: "moment-1",
    badgeNumber: { bn: "০১", en: "01" },
    caption: {
      bn: "মিষ্টি মুহূর্ত • ০১",
      en: "Cherished Frame • I",
    },
    subCaption: {
      bn: "প্রমিতা ও সৌভিক",
      en: "Promita & Souvik",
    },
    photoSrc: null,
    alt: {
      bn: "প্রমিতা ও সৌভিকের যুগল মুহূর্ত ১",
      en: "Promita and Souvik couple moment 1",
    },
    tiltClass: "-rotate-2 lg:-rotate-[2.5deg]",
    desktopOffsetClass: "lg:mt-[14px]",
  },
  {
    id: "moment-2",
    badgeNumber: { bn: "০২", en: "02" },
    caption: {
      bn: "মিষ্টি মুহূর্ত • ০২",
      en: "Cherished Frame • II",
    },
    subCaption: {
      bn: "ভালোবাসার গল্প",
      en: "A Timeless Bond",
    },
    photoSrc: null,
    alt: {
      bn: "প্রমিতা ও সৌভিকের যুগল মুহূর্ত ২",
      en: "Promita and Souvik couple moment 2",
    },
    tiltClass: "rotate-1.5 lg:rotate-[1.8deg]",
    desktopOffsetClass: "lg:mt-[32px]",
  },
  {
    id: "moment-3",
    badgeNumber: { bn: "০৩", en: "03" },
    caption: {
      bn: "মিষ্টি মুহূর্ত • ০৩",
      en: "Cherished Frame • III",
    },
    subCaption: {
      bn: "হাতে হাত রেখে",
      en: "Hand in Hand",
    },
    photoSrc: null,
    alt: {
      bn: "প্রমিতা ও সৌভিকের যুগল মুহূর্ত ৩",
      en: "Promita and Souvik couple moment 3",
    },
    tiltClass: "-rotate-1.5 lg:-rotate-[1.6deg]",
    desktopOffsetClass: "lg:mt-[32px]",
  },
  {
    id: "moment-4",
    badgeNumber: { bn: "০৪", en: "04" },
    caption: {
      bn: "মিষ্টি মুহূর্ত • ০৪",
      en: "Cherished Frame • IV",
    },
    subCaption: {
      bn: "শুভ পরিণয়",
      en: "Shubho Porinoy",
    },
    photoSrc: null,
    alt: {
      bn: "প্রমিতা ও সৌভিকের যুগল মুহূর্ত ৪",
      en: "Promita and Souvik couple moment 4",
    },
    tiltClass: "rotate-2 lg:rotate-[2.2deg]",
    desktopOffsetClass: "lg:mt-[14px]",
  },
  {
    id: "moment-5",
    badgeNumber: { bn: "০৫", en: "05" },
    caption: {
      bn: "মিষ্টি মুহূর্ত • ০৫",
      en: "Cherished Frame • V",
    },
    subCaption: {
      bn: "একসাথে পথচলা",
      en: "Together Forever",
    },
    photoSrc: null,
    alt: {
      bn: "প্রমিতা ও সৌভিকের যুগল মুহূর্ত ৫",
      en: "Promita and Souvik couple moment 5",
    },
    tiltClass: "rotate-1.5 lg:rotate-[2deg]",
    desktopOffsetClass: "lg:mt-[14px]",
  },
  {
    id: "moment-6",
    badgeNumber: { bn: "০৬", en: "06" },
    caption: {
      bn: "মিষ্টি মুহূর্ত • ০৬",
      en: "Cherished Frame • VI",
    },
    subCaption: {
      bn: "সানাইয়ের সুরে",
      en: "Echoes of Shehnai",
    },
    photoSrc: null,
    alt: {
      bn: "প্রমিতা ও সৌভিকের যুগল মুহূর্ত ৬",
      en: "Promita and Souvik couple moment 6",
    },
    tiltClass: "-rotate-2 lg:-rotate-[2.2deg]",
    desktopOffsetClass: "lg:mt-[32px]",
  },
  {
    id: "moment-7",
    badgeNumber: { bn: "০৭", en: "07" },
    caption: {
      bn: "মিষ্টি মুহূর্ত • ০৭",
      en: "Cherished Frame • VII",
    },
    subCaption: {
      bn: "১৪ই মাঘ, ১৪৩৩",
      en: "14 Magh 1433",
    },
    photoSrc: null,
    alt: {
      bn: "প্রমিতা ও সৌভিকের যুগল মুহূর্ত ৭",
      en: "Promita and Souvik couple moment 7",
    },
    tiltClass: "rotate-1.5 lg:rotate-[1.6deg]",
    desktopOffsetClass: "lg:mt-[32px]",
  },
  {
    id: "moment-8",
    badgeNumber: { bn: "০৮", en: "08" },
    caption: {
      bn: "মিষ্টি মুহূর্ত • ০৮",
      en: "Cherished Frame • VIII",
    },
    subCaption: {
      bn: "২৯ জানুয়ারি, ২০২৭",
      en: "29 January 2027",
    },
    photoSrc: null,
    alt: {
      bn: "প্রমিতা ও সৌভিকের যুগল মুহূর্ত ৮",
      en: "Promita and Souvik couple moment 8",
    },
    tiltClass: "-rotate-1.5 lg:-rotate-[2deg]",
    desktopOffsetClass: "lg:mt-[14px]",
  },
];
