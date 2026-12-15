import React from "react";
import { cn } from "@/lib/utils";

export type OrnamentTone = "gold" | "lightGold" | "ivory" | "red" | "brown";

const TONE_MAP: Record<OrnamentTone, string> = {
  gold: "#C49A52",
  lightGold: "#E0BC77",
  ivory: "#F7F0DE",
  red: "#811F1A",
  brown: "#34231D",
};

interface AlpanaDecorationProps {
  variant?: "full" | "corner" | "medallion";
  tone?: OrnamentTone;
  animated?: boolean;
  className?: string;
  size?: number;
}

/**
 * Handcrafted traditional Bengali Alpana vector ornament
 * inspired by rice-paste floor motifs (পটচিত্র ও আলপনা).
 */
export function AlpanaDecoration({
  variant = "full",
  tone = "gold",
  animated = false,
  className,
  size = 240,
}: AlpanaDecorationProps) {
  const stroke = TONE_MAP[tone];

  if (variant === "corner") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 160 160"
        fill="none"
        aria-hidden="true"
        className={cn("pointer-events-none select-none", className)}
      >
        <path
          d="M12 148 V26 C12 18 18 12 26 12 H148"
          stroke={stroke}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M22 136 V32 C22 26 26 22 32 22 H136"
          stroke={stroke}
          strokeWidth="1"
          strokeDasharray="3 4"
          strokeLinecap="round"
        />
        {/* Corner kalka / paisley curve */}
        <path
          d="M22 22 C44 22 58 36 58 58 C36 58 22 44 22 22 Z"
          stroke={stroke}
          strokeWidth="1.35"
          fill={stroke}
          fillOpacity="0.12"
        />
        <path
          d="M22 22 C36 22 44 30 44 44 C30 44 22 36 22 22 Z"
          stroke={stroke}
          strokeWidth="1"
        />
        {/* Scalloped petal edge along top and left */}
        <path
          d="M64 22 Q74 34 84 22 Q94 34 104 22 Q114 34 124 22"
          stroke={stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M22 64 Q34 74 22 84 Q34 94 22 104 Q34 114 22 124"
          stroke={stroke}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Rice-paste dots (ফোঁটা) */}
        <circle cx="74" cy="36" r="2" fill={stroke} />
        <circle cx="94" cy="36" r="2" fill={stroke} />
        <circle cx="114" cy="36" r="2" fill={stroke} />
        <circle cx="36" cy="74" r="2" fill={stroke} />
        <circle cx="36" cy="94" r="2" fill={stroke} />
        <circle cx="36" cy="114" r="2" fill={stroke} />
        <circle cx="48" cy="48" r="2.5" fill={stroke} />
      </svg>
    );
  }

  const outerAngles = Array.from({ length: 12 }, (_, idx) => idx * 30);
  const innerAngles = Array.from({ length: 8 }, (_, idx) => idx * 45);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none",
        animated && "animate-alpana-slow",
        className
      )}
    >
      {/* Concentric rhythmic rings */}
      <circle cx="120" cy="120" r="108" stroke={stroke} strokeWidth="1.1" strokeDasharray="2 5" />
      <circle cx="120" cy="120" r="96" stroke={stroke} strokeWidth="1.5" />
      <circle cx="120" cy="120" r="72" stroke={stroke} strokeWidth="1.15" />
      <circle cx="120" cy="120" r="44" stroke={stroke} strokeWidth="1.2" />

      {/* Outer 12-petal Bengali alpana arch ring */}
      {outerAngles.map((angle) => (
        <g key={`outer-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 16 C128 28 129 40 120 48 C111 40 112 28 120 16 Z"
            stroke={stroke}
            strokeWidth="1.25"
            fill={stroke}
            fillOpacity={variant === "medallion" ? "0.14" : "0.07"}
          />
          <circle cx="120" cy="10" r="2.2" fill={stroke} />
          <circle cx="132" cy="24" r="1.4" fill={stroke} />
        </g>
      ))}

      {/* Inner 8-fold lotus petals */}
      {innerAngles.map((angle) => (
        <g key={`inner-${angle}`} transform={`rotate(${angle} 120 120)`}>
          <path
            d="M120 52 C131 64 131 76 120 88 C109 76 109 64 120 52 Z"
            stroke={stroke}
            strokeWidth="1.3"
            fill={stroke}
            fillOpacity="0.1"
          />
          <path
            d="M120 82 C125 90 125 98 120 105 C115 98 115 90 120 82 Z"
            stroke={stroke}
            strokeWidth="1.1"
          />
        </g>
      ))}

      {/* Central bindu lotus core */}
      <circle cx="120" cy="120" r="13" stroke={stroke} strokeWidth="1.4" />
      <circle cx="120" cy="120" r="5" fill={stroke} />
    </svg>
  );
}
