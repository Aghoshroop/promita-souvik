import type { LocalizedText } from "@/config/site-config";

export interface CoupleMomentItem {
  id: string;
  caption: LocalizedText;
  subCaption: LocalizedText;
  photoSrc: string | null;
  alt: LocalizedText;
  tiltClass: string;
  desktopOffsetClass: string;
}

/**
 * Centralized couple photography Polaroid gallery ("আমাদের গল্প").
 * Replace `photoSrc: null` with `/images/gallery-1.jpg`, etc., when actual couple photos are ready.
 */
export const COUPLE_GALLERY: CoupleMomentItem[] = [
  {
    id: "moment-1",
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
    tiltClass: "-rotate-2 md:-rotate-[2.5deg]",
    desktopOffsetClass: "md:mt-14",
  },
  {
    id: "moment-2",
    caption: {
      bn: "মিষ্টি মুহূর্ত • ০২",
      en: "Cherished Frame • II",
    },
    subCaption: {
      bn: "২৯ জানুয়ারি, ২০২৭",
      en: "29 January 2027",
    },
    photoSrc: null,
    alt: {
      bn: "প্রমিতা ও সৌভিকের যুগল মুহূর্ত ২",
      en: "Promita and Souvik couple moment 2",
    },
    tiltClass: "rotate-1 md:rotate-[1.5deg]",
    desktopOffsetClass: "md:mt-7",
  },
  {
    id: "moment-3",
    caption: {
      bn: "মিষ্টি মুহূর্ত • ০৩",
      en: "Cherished Frame • III",
    },
    subCaption: {
      bn: "শুভ পরিণয়",
      en: "Shubho Porinoy",
    },
    photoSrc: null,
    alt: {
      bn: "প্রমিতা ও সৌভিকের যুগল মুহূর্ত ৩",
      en: "Promita and Souvik couple moment 3",
    },
    tiltClass: "-rotate-1 md:-rotate-[1.75deg]",
    desktopOffsetClass: "md:mt-0",
  },
];
