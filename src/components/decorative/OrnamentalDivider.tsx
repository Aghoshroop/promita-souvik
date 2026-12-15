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

interface OrnamentalDividerProps {
  variant?: "lotus" | "kalash" | "filigree";
  tone?: OrnamentTone;
  className?: string;
}

/**
 * Horizontal Bengali ornamental divider to separate sections with heritage filigree.
 */
export function OrnamentalDivider({
  variant = "lotus",
  tone = "gold",
  className,
}: OrnamentalDividerProps) {
  const stroke = TONE_MAP[tone];

  return (
    <div
      className={cn(
        "flex w-full items-center justify-center py-2",
        className
      )}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 420 44"
        fill="none"
        className="h-9 w-full max-w-md overflow-visible"
      >
        {/* Left filigree wing */}
        <line x1="16" y1="22" x2="158" y2="22" stroke={stroke} strokeWidth="1.15" strokeOpacity="0.7" />
        <line x1="48" y1="26" x2="148" y2="26" stroke={stroke} strokeWidth="0.7" strokeOpacity="0.45" />
        <path d="M12 22 L18 18 L24 22 L18 26 Z" fill={stroke} fillOpacity="0.75" />
        <circle cx="152" cy="22" r="2.2" fill={stroke} />

        {/* Right filigree wing */}
        <line x1="262" y1="22" x2="404" y2="22" stroke={stroke} strokeWidth="1.15" strokeOpacity="0.7" />
        <line x1="272" y1="26" x2="372" y2="26" stroke={stroke} strokeWidth="0.7" strokeOpacity="0.45" />
        <path d="M396 22 L402 18 L408 22 L402 26 Z" fill={stroke} fillOpacity="0.75" />
        <circle cx="268" cy="22" r="2.2" fill={stroke} />

        {/* Center motif */}
        {variant === "lotus" && (
          <g transform="translate(210, 22)">
            <path
              d="M0 -16 C6 -9 6 -1 0 6 C-6 -1 -6 -9 0 -16 Z"
              stroke={stroke}
              strokeWidth="1.35"
              fill={stroke}
              fillOpacity="0.18"
            />
            <path
              d="M-13 -9 C-6 -9 -2 -3 0 6 C-8 6 -12 0 -13 -9 Z"
              stroke={stroke}
              strokeWidth="1.2"
              fill={stroke}
              fillOpacity="0.12"
            />
            <path
              d="M13 -9 C6 -9 2 -3 0 6 C8 6 12 0 13 -9 Z"
              stroke={stroke}
              strokeWidth="1.2"
              fill={stroke}
              fillOpacity="0.12"
            />
            <path
              d="M-21 2 C-12 -1 -5 2 0 7 C-9 10 -17 8 -21 2 Z"
              stroke={stroke}
              strokeWidth="1.1"
            />
            <path
              d="M21 2 C12 -1 5 2 0 7 C9 10 17 8 21 2 Z"
              stroke={stroke}
              strokeWidth="1.1"
            />
            <circle cx="0" cy="11" r="2" fill={stroke} />
          </g>
        )}

        {variant === "kalash" && (
          <g transform="translate(210, 22)">
            <path
              d="M-8 -4 C-11 4 -8 12 0 13 C8 12 11 4 8 -4 Z"
              stroke={stroke}
              strokeWidth="1.3"
              fill={stroke}
              fillOpacity="0.16"
            />
            <path d="M-7 -6 H7" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="0" cy="-10" r="4" stroke={stroke} strokeWidth="1.2" fill={stroke} fillOpacity="0.2" />
            <path d="M-11 -9 C-6 -12 -3 -8 -2 -6" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
            <path d="M11 -9 C6 -12 3 -8 2 -6" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="0" cy="4" r="1.8" fill={stroke} />
          </g>
        )}

        {variant === "filigree" && (
          <g transform="translate(210, 22)">
            <path
              d="M-24 0 C-14 -10 -6 -10 0 0 C6 10 14 10 24 0 C14 -10 6 -10 0 0 C-6 10 -14 10 -24 0 Z"
              stroke={stroke}
              strokeWidth="1.25"
              fill={stroke}
              fillOpacity="0.12"
            />
            <circle cx="0" cy="0" r="3" fill={stroke} />
          </g>
        )}
      </svg>
    </div>
  );
}
