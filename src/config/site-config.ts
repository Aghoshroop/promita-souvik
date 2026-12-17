import { TYPOGRAPHY_CONFIG, WEDDING_COLORS } from "./theme";

export type Language = "bn" | "en";

export interface LocalizedText {
  bn: string;
  en: string;
}

export const SITE_CONFIG = {
  couple: {
    bride: {
      firstName: { bn: "প্রমিতা", en: "Promita" },
      lastName: { bn: "ঘোষ", en: "Ghosh" },
      fullName: { bn: "প্রমিতা ঘোষ", en: "Promita Ghosh" },
      photo: {
        status: "ready" as "pending" | "ready",
        src: "/images/bride-portrait.jpg" as string | null,
        placeholderLabel: {
          bn: "কনের আলোকচিত্র শীঘ্রই যুক্ত হবে",
          en: "Bride photograph — Pending upload",
        },
      },
    },
    groom: {
      firstName: { bn: "সৌভিক", en: "Souvik" },
      lastName: { bn: "চৌধুরী", en: "Chowdhury" },
      fullName: { bn: "সৌভিক চৌধুরী", en: "Souvik Chowdhury" },
      photo: {
        status: "ready" as "pending" | "ready",
        src: "/images/groom-portrait.webp" as string | null,
        placeholderLabel: {
          bn: "বরের আলোকচিত্র শীঘ্রই যুক্ত হবে",
          en: "Groom photograph — Pending upload",
        },
      },
    },
  },
  wedding: {
    isoDate: "2027-01-29",
    displayDate: {
      bn: "২৯ জানুয়ারি, ২০২৭",
      en: "29 January 2027",
    },
    bengaliCalendarDate: {
      bn: "১৪ই মাঘ, ১৪৩৩ (শুক্রবার)",
      en: "14 Magh 1433 (Friday)",
    },
    ceremonyTime: {
      bn: "সন্ধ্যা ৭ ঘটিকায়",
      en: "7:00 PM (Evening)",
    },
    venue: {
      status: "confirmed" as "pending" | "confirmed",
      name: {
        bn: "প্রভাসিনী ব্যাঙ্কোয়েট",
        en: "Prabhasini Banquet",
      },
      address: {
        bn: "ইন্দ্রলোক, এইচ বি টাউন, নাটাগড়, সোদপুর, পানিহাটি, পশ্চিমবঙ্গ - ৭০০১১০",
        en: "Indraloke, HB Town, Natagarh, Sodepur, Panihati, West Bengal - 700110",
      },
      direction: {
        bn: "পথনির্দেশ: সোদপুর স্টেশন থেকে অটো ধরে এইচ বি টাউন স্টপেজ।",
        en: "Direction: From Sodepur Station, take an auto up to the HB Town stoppage.",
      },
      mapsUrl: "https://maps.app.goo.gl/ktVL64GVZWuUDnb29?g_st=aw",
      mapQuery: "Prabhasini Banquet, Indraloke, HB Town, Natagarh, Sodepur, Kolkata, West Bengal 700110" as
        | string
        | null,
      embedUrl: null as string | null,
    },
    otherEventsStatus: "confirmed" as const,
    familyInfoStatus: "ready" as const,
  },
  i18n: {
    defaultLanguage: "bn" as Language,
    availableLanguages: ["bn", "en"] as const,
    labels: {
      bn: "বাংলা",
      en: "English",
    },
  },
  features: {
    backgroundMusic: {
      enabled: true,
      trackStatus: "ready" as "pending" | "ready",
      audioPath: "/audio/wedding-theme.mp3",
    },
    rsvp: {
      enabled: true,
      backendStatus: "pending" as const,
    },
  },
  theme: {
    colors: WEDDING_COLORS,
    typography: TYPOGRAPHY_CONFIG,
  },
  seo: {
    title: "প্রমিতা ও সৌভিক | শুভ বিবাহ | Promita & Souvik Wedding",
    shortTitle: "প্রমিতা × সৌভিক",
    description: {
      bn: "আগামী ২৯ জানুয়ারি, ২০২৭ (১৪ই মাঘ, ১৪৩৩, শুক্রবার) প্রমিতা ঘোষ ও সৌভিক চৌধুরীর শুভ বিবাহের সনাতন বাঙালি ডিজিটাল আমন্ত্রণপত্র।",
      en: "Traditional Bengali digital wedding invitation for Promita Ghosh and Souvik Chowdhury on Friday, 29 January 2027.",
    },
    ogImage: "/images/og-wedding-placeholder.png",
    favicon: "/favicon.ico",
    themeColor: WEDDING_COLORS.vermilionRed,
  },
} as const;
