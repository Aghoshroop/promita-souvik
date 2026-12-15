import type { LocalizedText } from "./site-config";

export interface NavItem {
  id: string;
  href: string;
  label: LocalizedText;
}

/**
 * Navigation anchor structure for the Phase 01 design system preview
 * and scalable anchor mapping for upcoming wedding invitation sections.
 */
export const NAVIGATION_ITEMS: NavItem[] = [
  {
    id: "overview",
    href: "#overview",
    label: { bn: "পরিচিতি", en: "Overview" },
  },
  {
    id: "palette",
    href: "#palette",
    label: { bn: "রঙের বিন্যাস", en: "Palette" },
  },
  {
    id: "typography",
    href: "#typography",
    label: { bn: "অক্ষরশৈলী", en: "Typography" },
  },
  {
    id: "ornaments",
    href: "#ornaments",
    label: { bn: "আলপনা ও প্রতীক", en: "Ornaments" },
  },
  {
    id: "components",
    href: "#components",
    label: { bn: "উপাদান", en: "Components" },
  },
  {
    id: "surfaces",
    href: "#surfaces",
    label: { bn: "পটভূমি নমুনা", en: "Surfaces" },
  },
];
