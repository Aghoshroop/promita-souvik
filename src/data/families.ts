import type { LocalizedText } from "@/config/site-config";

export interface FamilySection {
  id: "bride-family" | "groom-family";
  surnameTitle: LocalizedText;
  relationNote: LocalizedText;
  father?: LocalizedText;
  mother?: LocalizedText;
  brother?: LocalizedText;
  detailsStatus: "pending" | "ready";
  placeholderMessage: LocalizedText;
}

/**
 * Centralized family structure.
 * Bride's family members (Prabir Ghosh, Mithu Ghosh & Pratim Ghosh) are confirmed;
 * Groom's family member names remain pending until provided.
 */
export const FAMILY_DATA: FamilySection[] = [
  {
    id: "bride-family",
    surnameTitle: {
      bn: "ঘোষ পরিবার",
      en: "The Ghosh Family",
    },
    relationNote: {
      bn: "কনে প্রমিতা ঘোষের পরিবার",
      en: "Family of the Bride, Promita Ghosh",
    },
    father: {
      bn: "প্রবীর ঘোষ",
      en: "Prabir Ghosh",
    },
    mother: {
      bn: "মিঠু ঘোষ",
      en: "Mithu Ghosh",
    },
    brother: {
      bn: "প্রতিম ঘোষ",
      en: "Pratim Ghosh",
    },
    detailsStatus: "ready",
    placeholderMessage: {
      bn: "পিতা: প্রবীর ঘোষ • মাতা: মিঠু ঘোষ • ভ্রাতা: প্রতিম ঘোষ",
      en: "Father: Prabir Ghosh • Mother: Mithu Ghosh • Brother: Pratim Ghosh",
    },
  },
  {
    id: "groom-family",
    surnameTitle: {
      bn: "চৌধুরী পরিবার",
      en: "The Chowdhuri Family",
    },
    relationNote: {
      bn: "বর সৌভিক চৌধুরীর পরিবার",
      en: "Family of the Groom, Souvik Chowdhuri",
    },
    detailsStatus: "pending",
    placeholderMessage: {
      bn: "পরিবারের সদস্যদের নাম ও শুভেচ্ছা বার্তা পরবর্তী পর্যায়ে যুক্ত করা হবে।",
      en: "Family members' names and blessings will be added once confirmed.",
    },
  },
];
