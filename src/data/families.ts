import type { LocalizedText } from "@/config/site-config";

export interface FamilySection {
  id: "bride-family" | "groom-family";
  surnameTitle: LocalizedText;
  relationNote: LocalizedText;
  father?: LocalizedText;
  mother?: LocalizedText;
  brother?: LocalizedText;
  residence?: LocalizedText;
  inviter?: LocalizedText;
  detailsStatus: "pending" | "ready";
  placeholderMessage: LocalizedText;
}

/**
 * Centralized family structure sourced directly from the printed Bengali & English wedding cards
 * (including handwritten proof corrections).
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
      en: "Bride: Promita Ghosh",
    },
    father: {
      bn: "শ্রী প্রবীর ঘোষ",
      en: "Mr. Prabir Ghosh",
    },
    mother: {
      bn: "শ্রীমতী মিঠু ঘোষ",
      en: "Mrs. Mithu Ghosh",
    },
    brother: {
      bn: "প্রতিম ঘোষ",
      en: "Pratim Ghosh",
    },
    residence: {
      bn: "ঘোষপাড়া, বিবেকানন্দ পার্ক, সোদপুর, কলকাতা - ৭০০১১২",
      en: "Ghoshpara, Vivekananda Park, Sodepur, Kolkata - 700112",
    },
    inviter: {
      bn: "শ্রী প্রদীপ ঘোষ (বড় জেঠু)",
      en: "Shri Pradip Ghosh (Eldest paternal uncle of the bride)",
    },
    detailsStatus: "ready",
    placeholderMessage: {
      bn: "পিতা: শ্রী প্রবীর ঘোষ • মাতা: শ্রীমতী মিঠু ঘোষ • ভ্রাতা: প্রতিম ঘোষ",
      en: "Father: Mr. Prabir Ghosh • Mother: Mrs. Mithu Ghosh • Brother: Pratim Ghosh",
    },
  },
  {
    id: "groom-family",
    surnameTitle: {
      bn: "চৌধুরী পরিবার",
      en: "The Chowdhury Family",
    },
    relationNote: {
      bn: "বর সৌভিক চৌধুরীর পরিবার (একমাত্র পুত্র)",
      en: "Groom: Souvik Chowdhury (Only Son)",
    },
    father: {
      bn: "শ্রী তুষার চৌধুরী",
      en: "Mr. Tusar Choudhary",
    },
    mother: {
      bn: "শ্রীমতী শম্পা চৌধুরী",
      en: "Mrs. Shampa Chowdhury",
    },
    residence: {
      bn: "খড়কুশমা, গড়বেতা, পশ্চিম মেদিনীপুর, পশ্চিমবঙ্গ - ৭২১১২৭",
      en: "Kharkushma, Garhbeta, Paschim Medinipur, West Bengal - 721127",
    },
    detailsStatus: "ready",
    placeholderMessage: {
      bn: "পিতা: শ্রী তুষার চৌধুরী • মাতা: শ্রীমতী শম্পা চৌধুরী",
      en: "Father: Mr. Tusar Choudhary • Mother: Mrs. Shampa Chowdhury",
    },
  },
];
