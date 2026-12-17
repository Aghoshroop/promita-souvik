import type { LocalizedText } from "@/config/site-config";

export interface WeddingEventItem {
  id: string;
  stepNumber: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  date: LocalizedText;
  time: LocalizedText;
  venue: LocalizedText;
  description: LocalizedText;
  status: "confirmed" | "pending";
}

/**
 * Centralized ceremony schedule.
 * Primary wedding ceremony (29 January 2027 / 14 Magh 1433, 7:00 PM at Prabhasini Banquet) is confirmed;
 * pre/post ceremony timings remain pending until supplied.
 */
export const WEDDING_EVENTS: WeddingEventItem[] = [
  {
    id: "aiburo-bhaat",
    stepNumber: { bn: "০১", en: "01" },
    title: {
      bn: "আইবুড়ো ভাত",
      en: "Aiburo Bhaat",
    },
    subtitle: {
      bn: "ঐতিহ্যবাহী প্রীতিভোজ",
      en: "Traditional Pre-Wedding Feast",
    },
    date: {
      bn: "তারিখ — নির্ধারিত হবে",
      en: "Date — Pending",
    },
    time: {
      bn: "সময় — নির্ধারিত হবে",
      en: "Time — Pending",
    },
    venue: {
      bn: "স্থান — নির্ধারিত হবে",
      en: "Venue — Pending",
    },
    description: {
      bn: "বিবাহের পূর্বে প্রিয়জনদের স্নেহ, আশীর্বাদ ও হাসি-আনন্দে ভরপুর ঐতিহ্যবাহী মধ্যাহ্নভোজ।",
      en: "A warm pre-wedding traditional meal celebrated with family blessings, laughter, and timeless rituals.",
    },
    status: "pending",
  },
  {
    id: "gaye-holud",
    stepNumber: { bn: "০২", en: "02" },
    title: {
      bn: "গায়ে হলুদ",
      en: "Gaye Holud",
    },
    subtitle: {
      bn: "মঙ্গল স্নান ও তত্ত্ব",
      en: "Turmeric Blessing Ceremony",
    },
    date: {
      bn: "তারিখ — নির্ধারিত হবে",
      en: "Date — Pending",
    },
    time: {
      bn: "সময় — নির্ধারিত হবে",
      en: "Time — Pending",
    },
    venue: {
      bn: "স্থান — নির্ধারিত হবে",
      en: "Venue — Pending",
    },
    description: {
      bn: "সোনা হলুদ, কাঁচা ফুলের গয়না, শঙ্খধ্বনি ও উলুধ্বনিতে মুখরিত এক মাঙ্গলিক সকাল।",
      en: "An auspicious morning filled with sacred turmeric blessings, marigold blooms, and conch calls.",
    },
    status: "pending",
  },
  {
    id: "shubho-bibaho",
    stepNumber: { bn: "০৩", en: "03" },
    title: {
      bn: "শুভ বিবাহ",
      en: "Shubho Bibaho",
    },
    subtitle: {
      bn: "সপ্তপদী ও মালাবদল",
      en: "The Wedding Ceremony",
    },
    date: {
      bn: "২৯ জানুয়ারি, ২০২৭ (১৪ই মাঘ)",
      en: "29 January 2027 (14 Magh)",
    },
    time: {
      bn: "সন্ধ্যা ৭ ঘটিকায়",
      en: "7:00 PM (Evening)",
    },
    venue: {
      bn: "প্রভাসিনী ব্যাঙ্কোয়েট, এইচ বি টাউন, সোদপুর",
      en: "Prabhasini Banquet, HB Town, Sodepur",
    },
    description: {
      bn: "সানাইয়ের সুরে শুভদৃষ্টি, মালাবদল, সাতপাক ও সিঁদুরদানের মাধ্যমে দুটি হৃদয়ের পবিত্র মিলন।",
      en: "The sacred union through Shubho Drishti, Mala Badal, Saat Paak, and Sindoor Daan accompanied by Shehnai.",
    },
    status: "confirmed",
  },
  {
    id: "bou-bhaat",
    stepNumber: { bn: "০৪", en: "04" },
    title: {
      bn: "বৌভাত",
      en: "Bou Bhaat",
    },
    subtitle: {
      bn: "প্রীতি ও অভ্যর্থনা",
      en: "Wedding Reception",
    },
    date: {
      bn: "তারিখ — নির্ধারিত হবে",
      en: "Date — Pending",
    },
    time: {
      bn: "সময় — নির্ধারিত হবে",
      en: "Time — Pending",
    },
    venue: {
      bn: "স্থান — নির্ধারিত হবে",
      en: "Venue — Pending",
    },
    description: {
      bn: "নববধূ বরণ ও পরিবার-পরিজন, বন্ধুবান্ধব সকলের সাথে আনন্দঘন প্রীতিসম্মিলন।",
      en: "Warmly welcoming the bride and celebrating together with family and dear friends.",
    },
    status: "pending",
  },
];
