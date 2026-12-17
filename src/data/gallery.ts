import type { LocalizedText } from "@/config/site-config";

export interface CoupleMomentItem {
  id: string;
  badgeNumber: LocalizedText;
  caption: LocalizedText;
  subCaption: LocalizedText;
  photoSrc: string | null;
  objectPositionClass?: string;
  alt: LocalizedText;
  tiltClass: string;
  desktopOffsetClass: string;
}

/**
 * Centralized 8-frame couple photography Polaroid gallery ("আমাদের গল্প").
 * Displayed as 2 hanging rows of 4 columns on desktop (2×2 on tablet, single cascade on mobile).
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
    photoSrc: "/images/gallery-1.jpg",
    objectPositionClass: "object-[50%_74%]",
    alt: {
      bn: "ভিক্টোরিয়া মেমোরিয়ালের সামনে প্রমিতা ও সৌভিক",
      en: "Promita and Souvik in front of Victoria Memorial",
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
    photoSrc: "/images/gallery-2.jpg",
    objectPositionClass: "object-[50%_52%]",
    alt: {
      bn: "হেরিটেজ ল্যাম্পপোস্টের পাশে প্রমিতা ও সৌভিক",
      en: "Promita and Souvik beside a vintage lamppost",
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
    photoSrc: "/images/gallery-3.jpg",
    objectPositionClass: "object-[50%_38%]",
    alt: {
      bn: "হাতে হাত রেখে হাঁটছেন প্রমিতা ও সৌভিক",
      en: "Promita and Souvik walking hand in hand",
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
    photoSrc: "/images/gallery-4.jpg",
    objectPositionClass: "object-[42%_40%]",
    alt: {
      bn: "সবুজ বেঞ্চে বসে প্রমিতা ও সৌভিক",
      en: "Promita and Souvik smiling together on a park bench",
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
    photoSrc: "/images/gallery-5.jpg",
    objectPositionClass: "object-[46%_42%]",
    alt: {
      bn: "বই হাতে হাস্যোজ্জ্বল প্রমিতা ও সৌভিক",
      en: "Promita and Souvik sharing a cheerful moment with a book",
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
    photoSrc: "/images/gallery-6.jpg",
    objectPositionClass: "object-[48%_48%]",
    alt: {
      bn: "সবুজ ঘাসে বসে প্রমিতা ও সৌভিক",
      en: "Promita and Souvik sitting together on the green lawn",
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
    photoSrc: "/images/gallery-7.jpg",
    objectPositionClass: "object-[48%_46%]",
    alt: {
      bn: "দিঘির ধারে গাছের ছায়ায় প্রমিতা ও সৌভিক",
      en: "Promita and Souvik seated along the lakeside stone wall",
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
    photoSrc: "/images/gallery-8.jpg",
    objectPositionClass: "object-[52%_46%]",
    alt: {
      bn: "সবুজ প্রাঙ্গণে পাশাপাশি প্রমিতা ও সৌভিক",
      en: "Promita and Souvik strolling across the green lawn",
    },
    tiltClass: "-rotate-1.5 lg:-rotate-[2deg]",
    desktopOffsetClass: "lg:mt-[14px]",
  },
];
