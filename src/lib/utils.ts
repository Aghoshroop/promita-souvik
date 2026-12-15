import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS classes safely without style conflicts.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into localized Bengali or English display text.
 */
export function formatWeddingDate(isoDate: string, lang: "bn" | "en"): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }

  if (lang === "bn") {
    return new Intl.DateTimeFormat("bn-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(parsed);
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}
