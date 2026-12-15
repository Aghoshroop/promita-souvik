import React from "react";
import { cn } from "@/lib/utils";
import type { OrnamentTone } from "./AlpanaDecoration";

const TONE_MAP: Record<OrnamentTone, string> = {
  gold: "#C49A52",
  lightGold: "#E0BC77",
  ivory: "#F7F0DE",
  red: "#811F1A",
  brown: "#34231D",
};

interface MotifProps {
  tone?: OrnamentTone;
  accentTone?: OrnamentTone;
  size?: number;
  className?: string;
}

/**
 * 1. Sacred Lotus (পদ্মফুল) — Bengali auspicious floral symbol
 */
export function LotusMotif({
  tone = "gold",
  accentTone = "red",
  size = 84,
  className,
}: MotifProps) {
  const stroke = TONE_MAP[tone];
  const accent = TONE_MAP[accentTone];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Center petal */}
      <path
        d="M48 16 C56 28 56 48 48 62 C40 48 40 28 48 16 Z"
        stroke={stroke}
        strokeWidth="1.6"
        fill={accent}
        fillOpacity="0.22"
      />
      {/* Mid petals */}
      <path
        d="M27 26 C39 28 45 42 46 61 C34 55 26 42 27 26 Z"
        stroke={stroke}
        strokeWidth="1.5"
        fill={accent}
        fillOpacity="0.16"
      />
      <path
        d="M69 26 C57 28 51 42 50 61 C62 55 70 42 69 26 Z"
        stroke={stroke}
        strokeWidth="1.5"
        fill={accent}
        fillOpacity="0.16"
      />
      {/* Outer petals */}
      <path
        d="M14 45 C27 42 38 49 44 63 C28 65 18 58 14 45 Z"
        stroke={stroke}
        strokeWidth="1.4"
        fill={stroke}
        fillOpacity="0.1"
      />
      <path
        d="M82 45 C69 42 58 49 52 63 C68 65 78 58 82 45 Z"
        stroke={stroke}
        strokeWidth="1.4"
        fill={stroke}
        fillOpacity="0.1"
      />
      {/* Base ripples & stem */}
      <path d="M24 72 Q48 80 72 72" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M34 79 Q48 84 62 79" stroke={stroke} strokeWidth="1" strokeLinecap="round" strokeOpacity="0.7" />
      <circle cx="48" cy="11" r="2" fill={stroke} />
    </svg>
  );
}

/**
 * 2. Sacred Shankha (শঙ্খ) — Auspicious conch blown in Bengali weddings
 */
export function ShankhaMotif({
  tone = "gold",
  accentTone = "ivory",
  size = 84,
  className,
}: MotifProps) {
  const stroke = TONE_MAP[tone];
  const fill = TONE_MAP[accentTone];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Conch body */}
      <path
        d="M20 56 C16 40 28 24 46 22 C63 20 77 32 80 47 C82 58 72 68 60 72 C47 76 24 70 20 56 Z"
        stroke={stroke}
        strokeWidth="1.6"
        fill={fill}
        fillOpacity="0.18"
      />
      {/* Tapered tip */}
      <path
        d="M78 44 L88 47 L78 55"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Spiral aperture */}
      <path
        d="M24 54 C28 42 38 35 50 36 C60 37 64 46 58 53 C53 59 44 58 43 51 C42 46 47 43 51 46"
        stroke={stroke}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Carved ceremonial ribs */}
      <path d="M40 24 C45 31 46 38 44 45" stroke={stroke} strokeWidth="1.1" strokeOpacity="0.75" />
      <path d="M55 23 C60 30 61 38 59 46" stroke={stroke} strokeWidth="1.1" strokeOpacity="0.75" />
      <path d="M68 28 C72 34 72 41 70 48" stroke={stroke} strokeWidth="1.1" strokeOpacity="0.75" />
      {/* Sacred sound waves */}
      <path d="M12 42 Q8 48 12 54" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M7 38 Q2 48 7 58" stroke={stroke} strokeWidth="1" strokeLinecap="round" strokeOpacity="0.65" />
    </svg>
  );
}

/**
 * 3. Mangal Ghat (মঙ্গল ঘট) — Sacred brass/earthen pot with mango leaves, coconut & sindoor mark
 */
export function MangalGhatMotif({
  tone = "gold",
  accentTone = "red",
  size = 84,
  className,
}: MotifProps) {
  const stroke = TONE_MAP[tone];
  const accent = TONE_MAP[accentTone];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* 5 Mango leaves (আম্রপল্লব) */}
      <path d="M48 34 C37 22 25 22 20 30 C27 33 38 34 48 34 Z" stroke={stroke} strokeWidth="1.3" fill={stroke} fillOpacity="0.16" />
      <path d="M48 34 C59 22 71 22 76 30 C69 33 58 34 48 34 Z" stroke={stroke} strokeWidth="1.3" fill={stroke} fillOpacity="0.16" />
      <path d="M48 34 C38 18 33 12 37 10 C42 12 46 22 48 34 Z" stroke={stroke} strokeWidth="1.25" fill={stroke} fillOpacity="0.12" />
      <path d="M48 34 C58 18 63 12 59 10 C54 12 50 22 48 34 Z" stroke={stroke} strokeWidth="1.25" fill={stroke} fillOpacity="0.12" />
      {/* Coconut (ডাব) */}
      <ellipse cx="48" cy="24" rx="9" ry="11" stroke={stroke} strokeWidth="1.45" fill={accent} fillOpacity="0.2" />
      <path d="M48 13 L48 9" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />

      {/* Pot rim */}
      <path
        d="M34 36 H62 C63 40 60 42 58 43 H38 C36 42 33 40 34 36 Z"
        stroke={stroke}
        strokeWidth="1.45"
        fill={stroke}
        fillOpacity="0.18"
      />
      {/* Pot belly */}
      <path
        d="M38 43 C25 50 24 68 35 77 H61 C72 68 71 50 58 43 Z"
        stroke={stroke}
        strokeWidth="1.6"
        fill={accent}
        fillOpacity="0.16"
      />
      {/* Base pedestal */}
      <path d="M33 77 H63 L66 82 H30 Z" stroke={stroke} strokeWidth="1.4" fill={stroke} fillOpacity="0.18" />
      {/* Sacred vermilion bindu & protective mark */}
      <circle cx="48" cy="59" r="3.8" fill={accent} stroke={stroke} strokeWidth="1" />
      <path d="M41 59 H55 M48 52 V66" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 4. Traditional Clay Diya (মাটির প্রদীপ) with warm animated flame
 */
export function DiyaMotif({
  tone = "gold",
  accentTone = "red",
  size = 84,
  className,
}: MotifProps) {
  const stroke = TONE_MAP[tone];
  const accent = TONE_MAP[accentTone];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Flame halo */}
      <circle cx="48" cy="30" r="14" fill="#E0BC77" fillOpacity="0.16" />
      {/* Animated flame */}
      <g className="animate-diya-flame">
        <path
          d="M48 14 C55 24 57 34 48 42 C39 34 41 24 48 14 Z"
          stroke={stroke}
          strokeWidth="1.35"
          fill="#E0BC77"
          fillOpacity="0.72"
        />
        <path
          d="M48 23 C51 28 52 34 48 39 C44 34 45 28 48 23 Z"
          fill={accent}
          fillOpacity="0.65"
        />
      </g>
      {/* Wick & lamp bowl */}
      <path d="M48 42 V48" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M18 51 C26 48 70 48 78 51 C74 66 62 74 48 74 C34 74 22 66 18 51 Z"
        stroke={stroke}
        strokeWidth="1.6"
        fill={accent}
        fillOpacity="0.2"
      />
      <path d="M24 55 Q48 61 72 55" stroke={stroke} strokeWidth="1.1" strokeDasharray="3 3" />
      <path d="M34 74 H62 L65 79 H31 Z" stroke={stroke} strokeWidth="1.35" fill={stroke} fillOpacity="0.18" />
    </svg>
  );
}

/**
 * 5. Traditional Bengali Dhunuchi (ধুনুচি) — Ceremonial incense censer
 */
export function DhunuchiMotif({
  tone = "gold",
  accentTone = "red",
  size = 84,
  className,
}: MotifProps) {
  const stroke = TONE_MAP[tone];
  const accent = TONE_MAP[accentTone];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Aromatic smoke curls */}
      <path d="M42 29 C38 22 45 18 41 11" stroke={stroke} strokeWidth="1.15" strokeLinecap="round" strokeOpacity="0.7" />
      <path d="M53 28 C57 21 50 16 54 10" stroke={stroke} strokeWidth="1.15" strokeLinecap="round" strokeOpacity="0.7" />
      <path d="M48 32 C48 24 44 21 48 14" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.85" />

      {/* Fluted incense bowl */}
      <path
        d="M25 36 H71 L62 56 H34 Z"
        stroke={stroke}
        strokeWidth="1.6"
        fill={accent}
        fillOpacity="0.2"
        strokeLinejoin="round"
      />
      {/* Traditional side handle */}
      <path
        d="M70 39 C81 39 81 52 67 52"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Scalloped rim accents */}
      <path d="M29 42 H67" stroke={stroke} strokeWidth="1" strokeDasharray="3 3" />
      {/* Pedestal stem & base */}
      <path d="M43 56 L40 72 H56 L53 56 Z" stroke={stroke} strokeWidth="1.4" fill={stroke} fillOpacity="0.12" />
      <path d="M30 72 H66 L69 78 H27 Z" stroke={stroke} strokeWidth="1.5" fill={stroke} fillOpacity="0.2" />
    </svg>
  );
}

/**
 * 6. Marigold Garland (গাঁদা ফুলের মালা) — Festive horizontal toran
 */
export function MarigoldGarland({
  tone = "gold",
  accentTone = "red",
  className,
}: {
  tone?: OrnamentTone;
  accentTone?: OrnamentTone;
  className?: string;
}) {
  const stroke = TONE_MAP[tone];
  const accent = TONE_MAP[accentTone];
  const blossoms = [40, 72, 105, 138, 170, 202, 235, 268, 300, 332];

  return (
    <svg
      viewBox="0 0 372 68"
      fill="none"
      aria-hidden="true"
      className={cn(
        "animate-garland-sway pointer-events-none w-full max-w-md select-none",
        className
      )}
    >
      {/* Draped garland cord */}
      <path
        d="M12 12 Q96 46 186 24 Q276 46 360 12"
        stroke={stroke}
        strokeWidth="1.35"
      />
      {/* Hanging tassels */}
      {[12, 186, 360].map((x) => (
        <g key={x} transform={`translate(${x}, ${x === 186 ? 24 : 12})`}>
          <line x1="0" y1="0" x2="0" y2="20" stroke={stroke} strokeWidth="1.3" />
          <circle cx="0" cy="24" r="4" fill={accent} stroke={stroke} strokeWidth="1.2" />
        </g>
      ))}
      {/* Marigold floral rosettes */}
      {blossoms.map((x, idx) => {
        const y = idx < 5 ? 20 + Math.sin((idx + 1) * 0.55) * 14 : 20 + Math.sin((10 - idx) * 0.55) * 14;
        return (
          <g key={x} transform={`translate(${x}, ${y.toFixed(1)})`}>
            <circle cx="0" cy="0" r="8.5" fill={stroke} fillOpacity="0.88" stroke={accent} strokeWidth="1" />
            <circle cx="0" cy="0" r="4" fill="#E0BC77" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * 7. Bengali Wedding Ornamental Border Frame wrapper
 */
export function OrnamentalBorderFrame({
  children,
  tone = "gold",
  className,
}: {
  children: React.ReactNode;
  tone?: "gold" | "lightGold" | "red";
  className?: string;
}) {
  const borderColor =
    tone === "lightGold"
      ? "border-light-gold/55"
      : tone === "red"
        ? "border-vermilion/35"
        : "border-antique-gold/50";

  const innerBorder =
    tone === "lightGold"
      ? "border-light-gold/30"
      : tone === "red"
        ? "border-vermilion/20"
        : "border-antique-gold/25";

  const cornerFill =
    tone === "lightGold"
      ? "text-light-gold"
      : tone === "red"
        ? "text-vermilion"
        : "text-antique-gold";

  return (
    <div
      className={cn(
        "relative rounded-2xl border p-1.5 sm:p-2",
        borderColor,
        className
      )}
    >
      <div
        className={cn(
          "relative rounded-xl border px-4 py-6 sm:px-8 sm:py-8",
          innerBorder
        )}
      >
        {/* Corner diamond filigree pins */}
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -top-1.5 -left-1.5 h-3 w-3 rotate-45 border border-current bg-inherit",
            cornerFill
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -top-1.5 -right-1.5 h-3 w-3 rotate-45 border border-current bg-inherit",
            cornerFill
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -bottom-1.5 -left-1.5 h-3 w-3 rotate-45 border border-current bg-inherit",
            cornerFill
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute -bottom-1.5 -right-1.5 h-3 w-3 rotate-45 border border-current bg-inherit",
            cornerFill
          )}
        />
        {children}
      </div>
    </div>
  );
}
