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
      lastName: { bn: "চৌধুরী", en: "Chowdhuri" },
      fullName: { bn: "সৌভিক চৌধুরী", en: "Souvik Chowdhuri" },
      photo: {
        status: "pending" as const,
        src: null as string | null,
        placeholderLabel: {
          bn: "বরের আলোকচিত্র শীঘ্রই যুক্ত হবে",
          en: "Groom photograph — Pending upload",
        },
      },
    },
  },
  wedding: {
    isoDate: "2027-01-25",
    displayDate: {
      bn: "২৫ জানুয়ারি, ২০২৭",
      en: "25 January 2027",
    },
    venue: {
      status: "confirmed" as "pending" | "confirmed",
      name: {
        bn: "প্রবাসিনী ব্যাঙ্কোয়েট",
        en: "Pravashini Banquet",
      },
      address: {
        bn: "সোদপুর, কলকাতা, পশ্চিমবঙ্গ",
        en: "Sodepur, Kolkata, West Bengal",
      },
      mapsUrl: "https://maps.app.goo.gl/ktVL64GVZWuUDnb29?g_st=aw",
      mapQuery: "Pravashini Banquet, Sodepur, Kolkata, West Bengal" as
        | string
        | null,
      embedUrl: null as string | null,
    },
    otherEventsStatus: "pending" as const,
    familyInfoStatus: "pending" as const,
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
      bn: "আগামী ২৫ জানুয়ারি, ২০২৭ তারিখে প্রমিতা ঘোষ ও সৌভিক চৌধুরীর শুভ বিবাহের সনাতন বাঙালি ডিজিটাল আমন্ত্রণপত্র।",
      en: "Traditional Bengali digital wedding invitation for Promita Ghosh and Souvik Chowdhuri on 25 January 2027.",
    },
    ogImage: "/images/og-wedding-placeholder.png",
    favicon: "/favicon.ico",
    themeColor: WEDDING_COLORS.vermilionRed,
  },
} as const;
