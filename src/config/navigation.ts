import type { LocalizedText } from "./site-config";

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedText;
}

/**
 * Navigation anchor structure for the wedding invitation sections.
 */
export const NAVIGATION_ITEMS: NavItem[] = [
  {
    id: "hero",
    href: "#hero",
    label: { bn: "শুভ সূচনা", en: "Welcome" },
  },
  {
    id: "bride",
    href: "#bride",
    label: { bn: "কনে পরিচিতি", en: "The Bride" },
  },
  {
    id: "groom",
    href: "#groom",
    label: { bn: "বর পরিচিতি", en: "The Groom" },
  },
  {
    id: "families",
    href: "#families",
    label: { bn: "দুই পরিবার", en: "Families" },
  },
  {
    id: "schedule",
    href: "#schedule",
    label: { bn: "অনুষ্ঠান সূচি", en: "Schedule" },
  },
  {
    id: "venue",
    href: "#venue",
    label: { bn: "বিবাহ বাসর", en: "Venue" },
  },
];
