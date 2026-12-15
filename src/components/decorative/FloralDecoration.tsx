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

interface FloralDecorationProps {
  variant?: "cluster" | "vine" | "corner";
  tone?: OrnamentTone;
  accentTone?: OrnamentTone;
  className?: string;
  size?: number;
}

/**
 * Traditional Bengali floral & lotus vine artwork for framing cards and headings.
 */
export function FloralDecoration({
  variant = "cluster",
  tone = "gold",
  accentTone = "red",
  className,
  size = 180,
}: FloralDecorationProps) {
  const stroke = TONE_MAP[tone];
  const accent = TONE_MAP[accentTone];

  if (variant === "vine") {
    return (
      <svg
        width={size}
        height={Math.round(size * 0.36)}
        viewBox="0 0 220 80"
        fill="none"
        aria-hidden="true"
        className={cn("pointer-events-none select-none", className)}
      >
        <path
          d="M10 42 C45 18 75 62 110 40 C145 18 175 62 210 42"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Leaves & buds along vine */}
        {[35, 70, 150, 185].map((cx, i) => (
          <g key={cx} transform={`translate(${cx}, ${i % 2 === 0 ? 31 : 49})`}>
            <path
              d="M0 0 C8 -10 18 -6 18 0 C18 6 8 10 0 0 Z"
              stroke={stroke}
              strokeWidth="1.15"
              fill={stroke}
              fillOpacity="0.14"
              transform={i % 2 === 0 ? "rotate(-28)" : "rotate(28)"}
            />
          </g>
        ))}
        {/* Center flower */}
        <g transform="translate(110, 40)">
          <path
            d="M0 -18 C6 -10 6 -2 0 4 C-6 -2 -6 -10 0 -18 Z"
            stroke={stroke}
            strokeWidth="1.3"
            fill={accent}
            fillOpacity="0.2"
          />
          <path
            d="M-15 -6 C-8 -10 -2 -6 0 4 C-8 4 -13 0 -15 -6 Z"
            stroke={stroke}
            strokeWidth="1.2"
            fill={accent}
            fillOpacity="0.14"
          />
          <path
            d="M15 -6 C8 -10 2 -6 0 4 C8 4 13 0 15 -6 Z"
            stroke={stroke}
            strokeWidth="1.2"
            fill={accent}
            fillOpacity="0.14"
          />
          <circle cx="0" cy="-2" r="2.2" fill={stroke} />
        </g>
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Curved floral spray */}
      <path
        d="M32 142 C48 104 82 78 136 58"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M68 106 C58 84 62 60 80 44"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Traditional lotus blossom */}
      <g transform="translate(90, 92)">
        <path
          d="M0 -34 C10 -20 10 -4 0 8 C-10 -4 -10 -20 0 -34 Z"
          stroke={stroke}
          strokeWidth="1.5"
          fill={accent}
          fillOpacity="0.22"
        />
        <path
          d="M-24 -18 C-10 -20 -2 -8 0 8 C-14 6 -22 -4 -24 -18 Z"
          stroke={stroke}
          strokeWidth="1.35"
          fill={accent}
          fillOpacity="0.15"
        />
        <path
          d="M24 -18 C10 -20 2 -8 0 8 C14 6 22 -4 24 -18 Z"
          stroke={stroke}
          strokeWidth="1.35"
          fill={accent}
          fillOpacity="0.15"
        />
        <path
          d="M-32 4 C-18 -2 -6 2 0 10 C-14 16 -26 12 -32 4 Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={stroke}
          fillOpacity="0.12"
        />
        <path
          d="M32 4 C18 -2 6 2 0 10 C14 16 26 12 32 4 Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={stroke}
          fillOpacity="0.12"
        />
        <circle cx="0" cy="-6" r="3" fill={stroke} />
      </g>
      {/* Jasmine / Shiuli buds */}
      <circle cx="140" cy="56" r="5" stroke={stroke} strokeWidth="1.2" fill={stroke} fillOpacity="0.15" />
      <circle cx="82" cy="40" r="4" stroke={stroke} strokeWidth="1.2" fill={stroke} fillOpacity="0.15" />
      <circle cx="48" cy="134" r="2.2" fill={stroke} />
      <circle cx="122" cy="70" r="2.2" fill={stroke} />
    </svg>
  );
}
