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

interface MandalaDecorationProps {
  tone?: OrnamentTone;
  animated?: boolean;
  className?: string;
  size?: number;
}

/**
 * Symmetrical 16-fold ceremonial Bengali Mandala SVG pattern.
 */
export function MandalaDecoration({
  tone = "gold",
  animated = true,
  className,
  size = 260,
}: MandalaDecorationProps) {
  const stroke = TONE_MAP[tone];
  const spokes16 = Array.from({ length: 16 }, (_, i) => i * 22.5);
  const spokes8 = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none",
        animated && "animate-mandala-slow",
        className
      )}
    >
      <circle cx="130" cy="130" r="122" stroke={stroke} strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="130" cy="130" r="112" stroke={stroke} strokeWidth="1.4" />
      <circle cx="130" cy="130" r="88" stroke={stroke} strokeWidth="1.1" />
      <circle cx="130" cy="130" r="56" stroke={stroke} strokeWidth="1.2" />
      <circle cx="130" cy="130" r="24" stroke={stroke} strokeWidth="1.3" />

      {spokes16.map((angle) => (
        <g key={`m16-${angle}`} transform={`rotate(${angle} 130 130)`}>
          {/* Outer scalloped crown */}
          <path
            d="M122 18 Q130 5 138 18"
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="130" cy="12" r="1.8" fill={stroke} />
          {/* Mid filigree diamond */}
          <path
            d="M130 42 L136 58 L130 74 L124 58 Z"
            stroke={stroke}
            strokeWidth="1"
            fill={stroke}
            fillOpacity="0.08"
          />
        </g>
      ))}

      {spokes8.map((angle) => (
        <g key={`m8-${angle}`} transform={`rotate(${angle} 130 130)`}>
          <path
            d="M130 76 C140 88 140 100 130 112 C120 100 120 88 130 76 Z"
            stroke={stroke}
            strokeWidth="1.25"
            fill={stroke}
            fillOpacity="0.12"
          />
          <line x1="130" y1="22" x2="130" y2="40" stroke={stroke} strokeWidth="1" />
        </g>
      ))}

      <circle cx="130" cy="130" r="10" stroke={stroke} strokeWidth="1.2" />
      <circle cx="130" cy="130" r="4.5" fill={stroke} />
    </svg>
  );
}
