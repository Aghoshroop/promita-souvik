import type { LocalizedText } from "@/config/site-config";

export interface FamilySection {
  id: "bride-family" | "groom-family";
  surnameTitle: LocalizedText;
  relationNote: LocalizedText;
  detailsStatus: "pending" | "ready";
  placeholderMessage: LocalizedText;
}

/**
 * Centralized family structure.
 * Only supplied surnames (Ghosh & Chowdhuri) are represented in Phase 01;
 * individual family member names remain pending until provided.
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
    detailsStatus: "pending",
    placeholderMessage: {
      bn: "পরিবারের সদস্যদের নাম ও শুভেচ্ছা বার্তা পরবর্তী পর্যায়ে যুক্ত করা হবে।",
      en: "Family members' names and blessings will be added once confirmed.",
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
