import { SITE_CONFIG, type LocalizedText } from "@/config/site-config";

export interface CoupleProfile {
  role: "bride" | "groom";
  roleLabel: LocalizedText;
  fullName: LocalizedText;
  firstName: LocalizedText;
  surname: LocalizedText;
  photoStatus: "pending" | "ready";
  photoSrc: string | null;
  photoPlaceholder: LocalizedText;
}

export const WEDDING_DATA = {
  auspiciousInvocation: {
    bn: "॥ শ্রীশ্রীপ্রজাপতয়ে নমঃ ॥",
    en: "Shubho Bibaho — An Auspicious Union",
  },
  monogram: {
    bn: "প্র × সৌ",
    en: "P × S",
  },
  date: SITE_CONFIG.wedding.displayDate,
  isoDate: SITE_CONFIG.wedding.isoDate,
  venue: SITE_CONFIG.wedding.venue,
  couple: {
    bride: {
      role: "bride",
      roleLabel: { bn: "শুভ কনে", en: "The Bride" },
      fullName: SITE_CONFIG.couple.bride.fullName,
      firstName: SITE_CONFIG.couple.bride.firstName,
      surname: SITE_CONFIG.couple.bride.lastName,
      photoStatus: SITE_CONFIG.couple.bride.photo.status,
      photoSrc: SITE_CONFIG.couple.bride.photo.src,
      photoPlaceholder: SITE_CONFIG.couple.bride.photo.placeholderLabel,
    } satisfies CoupleProfile,
    groom: {
      role: "groom",
      roleLabel: { bn: "শুভ বর", en: "The Groom" },
      fullName: SITE_CONFIG.couple.groom.fullName,
      firstName: SITE_CONFIG.couple.groom.firstName,
      surname: SITE_CONFIG.couple.groom.lastName,
      photoStatus: SITE_CONFIG.couple.groom.photo.status,
      photoSrc: SITE_CONFIG.couple.groom.photo.src,
      photoPlaceholder: SITE_CONFIG.couple.groom.photo.placeholderLabel,
    } satisfies CoupleProfile,
  },
} as const;
