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

/**
 * Hanging Bengali brass ceremonial lamp (ঝাড়বাতি / পিদিম) for Hero & Groom edges.
 */
export function HangingBrassLamp({
  className,
  size = 96,
  tone = "lightGold",
}: {
  className?: string;
  size?: number;
  tone?: OrnamentTone;
}) {
  const gold = TONE_MAP[tone];
  const height = Math.round(size * 1.65);

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 80 132"
      fill="none"
      aria-hidden="true"
      className={cn(
        "animate-garland-sway pointer-events-none select-none",
        className
      )}
    >
      {/* Suspension chain links */}
      <line x1="40" y1="0" x2="40" y2="54" stroke={gold} strokeWidth="1.6" strokeDasharray="3 2" />
      <circle cx="40" cy="57" r="4" stroke={gold} strokeWidth="1.4" fill={gold} fillOpacity="0.2" />

      {/* Upper crown canopy */}
      <path
        d="M27 68 C31 60 49 60 53 68 Z"
        stroke={gold}
        strokeWidth="1.4"
        fill={gold}
        fillOpacity="0.28"
      />
      <line x1="25" y1="68" x2="55" y2="68" stroke={gold} strokeWidth="1.5" strokeLinecap="round" />

      {/* Three side chains */}
      <line x1="26" y1="68" x2="18" y2="90" stroke={gold} strokeWidth="1.1" />
      <line x1="40" y1="68" x2="40" y2="88" stroke={gold} strokeWidth="1.1" />
      <line x1="54" y1="68" x2="62" y2="90" stroke={gold} strokeWidth="1.1" />

      {/* Warm diya flames */}
      <g className="animate-diya-flame">
        <ellipse cx="21" cy="85" rx="3" ry="5" fill="#FFE29A" fillOpacity="0.9" />
        <ellipse cx="40" cy="83" rx="3.4" ry="5.5" fill="#FFE29A" fillOpacity="0.95" />
        <ellipse cx="59" cy="85" rx="3" ry="5" fill="#FFE29A" fillOpacity="0.9" />
      </g>

      {/* Ornate lamp saucer & lower finial */}
      <path
        d="M14 91 H66 C61 102 52 106 40 106 C28 106 19 102 14 91 Z"
        stroke={gold}
        strokeWidth="1.5"
        fill={gold}
        fillOpacity="0.34"
      />
      <path
        d="M32 106 L40 120 L48 106 Z"
        stroke={gold}
        strokeWidth="1.3"
        fill={gold}
        fillOpacity="0.25"
      />
      <circle cx="40" cy="124" r="2.6" fill={gold} />
    </svg>
  );
}

/**
 * Traditional Bengali ceremonial Gachkouto / Mangal-Deep pillars (গাছকৌটো ও মঙ্গল প্রদীপ).
 */
export function GachkoutoPair({
  tone = "gold",
  accentTone = "red",
  size = 110,
  className,
}: {
  tone?: OrnamentTone;
  accentTone?: OrnamentTone;
  size?: number;
  className?: string;
}) {
  const stroke = TONE_MAP[tone];
  const accent = TONE_MAP[accentTone];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 112 112"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Taller pillar (left) */}
      <g transform="translate(34, 14)">
        <circle cx="0" cy="8" r="10" fill="#E0BC77" fillOpacity="0.18" />
        <circle cx="0" cy="8" r="6" stroke={stroke} strokeWidth="1.3" fill={accent} fillOpacity="0.45" />
        <path
          d="M-6 18 L0 12 L6 18 L9 68 H-9 Z"
          stroke={stroke}
          strokeWidth="1.4"
          fill={accent}
          fillOpacity="0.22"
        />
        <path d="M-7 36 H7 M-8 50 H8" stroke={stroke} strokeWidth="1" strokeDasharray="2 2" />
        <path d="M-13 68 H13 L15 76 H-15 Z" stroke={stroke} strokeWidth="1.4" fill={stroke} fillOpacity="0.26" />
      </g>

      {/* Shorter pillar (right) */}
      <g transform="translate(74, 34)">
        <circle cx="0" cy="8" r="9" fill="#E0BC77" fillOpacity="0.16" />
        <circle cx="0" cy="8" r="5" stroke={stroke} strokeWidth="1.3" fill={accent} fillOpacity="0.45" />
        <path
          d="M-5 16 L0 11 L5 16 L8 50 H-8 Z"
          stroke={stroke}
          strokeWidth="1.4"
          fill={accent}
          fillOpacity="0.22"
        />
        <path d="M-6 33 H6" stroke={stroke} strokeWidth="1" strokeDasharray="2 2" />
        <path d="M-11 50 H11 L13 57 H-13 Z" stroke={stroke} strokeWidth="1.4" fill={stroke} fillOpacity="0.26" />
      </g>

      {/* Base alpana arc */}
      <path d="M12 96 Q56 105 100 96" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Corner marigold floral swag draping gently from the top-left of ivory sections.
 */
export function CornerMarigoldSwag({ className }: { className?: string }) {
  const blossoms = [
    { x: 18, y: 122, r: 9 },
    { x: 32, y: 108, r: 10 },
    { x: 48, y: 94, r: 9.5 },
    { x: 66, y: 79, r: 10.5 },
    { x: 84, y: 63, r: 9.5 },
    { x: 102, y: 45, r: 10 },
    { x: 118, y: 24, r: 9 },
  ];

  return (
    <svg
      width="150"
      height="150"
      viewBox="0 0 150 150"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <path
        d="M6 132 C56 112 104 68 128 8"
        stroke="#C49A52"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M2 114 C46 95 88 58 110 4"
        stroke="#A52A22"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />
      {blossoms.map((b, i) => (
        <g key={i} transform={`translate(${b.x}, ${b.y})`}>
          <circle cx="0" cy="0" r={b.r} fill="#E0BC77" stroke="#C49A52" strokeWidth="1.4" />
          <circle cx="0" cy="0" r={b.r * 0.52} fill="#C49A52" />
          <circle cx="0" cy="0" r={b.r * 0.25} fill="#811F1A" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Respectful Bengali bridal crest emblem (নথ, কপাল-চন্দন ও পদ্ম) for pending Bride photo.
 */
export function BridalCrestEmblem({ className }: { className?: string }) {
  return (
    <svg
      width="110"
      height="110"
      viewBox="0 0 110 110"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <circle cx="55" cy="55" r="46" stroke="#C49A52" strokeWidth="1.2" strokeDasharray="3 4" />
      <circle cx="55" cy="55" r="38" stroke="#811F1A" strokeWidth="1.1" strokeOpacity="0.45" />
      {/* Bengali Shola Mukut / Crown */}
      <path
        d="M32 60 C35 42 45 30 55 24 C65 30 75 42 78 60 Z"
        stroke="#C49A52"
        strokeWidth="1.6"
        fill="#E0BC77"
        fillOpacity="0.22"
      />
      <path
        d="M42 60 C44 48 49 38 55 33 C61 38 66 48 68 60"
        stroke="#811F1A"
        strokeWidth="1.2"
      />
      {/* Central Sindoor Bindu & Chandan dots */}
      <circle cx="55" cy="52" r="4.5" fill="#811F1A" />
      <circle cx="43" cy="56" r="1.8" fill="#C49A52" />
      <circle cx="67" cy="56" r="1.8" fill="#C49A52" />
      {/* Paan-leaf & Lotus base */}
      <path
        d="M34 72 Q55 86 76 72"
        stroke="#811F1A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="55" cy="18" r="2.6" fill="#811F1A" />
    </svg>
  );
}

/**
 * Respectful Bengali groom crest emblem (টপর ও শঙ্খ) for pending Groom photo.
 */
export function GroomCrestEmblem({ className }: { className?: string }) {
  return (
    <svg
      width="110"
      height="110"
      viewBox="0 0 110 110"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <circle cx="55" cy="55" r="46" stroke="#C49A52" strokeWidth="1.2" strokeDasharray="3 4" />
      <circle cx="55" cy="55" r="38" stroke="#811F1A" strokeWidth="1.1" strokeOpacity="0.45" />
      {/* Traditional Bengali Shola Topor */}
      <path d="M55 16 L55 24" stroke="#C49A52" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="55" cy="14" r="2.6" fill="#811F1A" />
      <path
        d="M47 26 L55 18 L63 26 L68 54 H42 Z"
        stroke="#C49A52"
        strokeWidth="1.5"
        fill="#F7F0DE"
        fillOpacity="0.9"
      />
      <path
        d="M32 64 C32 54 42 52 55 52 C68 52 78 54 78 64 Z"
        stroke="#811F1A"
        strokeWidth="1.5"
        fill="#E0BC77"
        fillOpacity="0.28"
      />
      {/* Topor filigree bands */}
      <path d="M45 38 H65 M43 46 H67" stroke="#C49A52" strokeWidth="1.1" />
      {/* Lower floral garland arc */}
      <path
        d="M34 74 Q55 86 76 74"
        stroke="#811F1A"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Auspicious Bengali Banana Plant (কলাগাছ) flanking ceremony entrances & timelines.
 */
export function BananaPlantMotif({
  className,
  mirrored = false,
}: {
  className?: string;
  mirrored?: boolean;
}) {
  return (
    <svg
      width="120"
      height="180"
      viewBox="0 0 120 180"
      fill="none"
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none",
        mirrored && "-scale-x-100",
        className
      )}
    >
      {/* Trunk */}
      <path
        d="M57 176 L58 84 Q60 76 63 84 L64 176 Z"
        fill="#6D8E2E"
        stroke="#4D691B"
        strokeWidth="1.2"
      />
      {/* Left broad leaves */}
      <path
        d="M58 98 C34 98 16 86 10 68 C26 70 46 78 59 92 Z"
        fill="#7DA236"
        stroke="#4E6C1C"
        strokeWidth="1.2"
      />
      <path
        d="M59 88 C32 80 14 60 12 36 C30 44 48 60 60 82 Z"
        fill="#8CB43F"
        stroke="#4E6C1C"
        strokeWidth="1.2"
      />
      {/* Center upright shoot */}
      <path
        d="M60 84 C52 54 54 24 62 8 C68 24 70 54 62 84 Z"
        fill="#9BC44B"
        stroke="#577822"
        strokeWidth="1.2"
      />
      {/* Right broad leaves */}
      <path
        d="M62 88 C88 80 106 60 108 36 C90 44 72 60 61 82 Z"
        fill="#8CB43F"
        stroke="#4E6C1C"
        strokeWidth="1.2"
      />
      <path
        d="M62 100 C86 102 104 90 110 72 C94 74 74 82 61 94 Z"
        fill="#73972F"
        stroke="#4E6C1C"
        strokeWidth="1.2"
      />
      {/* Subtle leaf ribs */}
      <path d="M56 93 Q34 84 15 70" stroke="#A8D158" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M58 84 Q34 64 16 40" stroke="#B7DF66" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M62 84 Q86 64 104 40" stroke="#B7DF66" strokeWidth="0.9" strokeLinecap="round" />
      <path d="M63 95 Q86 86 105 74" stroke="#A8D158" strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Sacred Bengali Gathbandhan (গাটছড়া) — crimson bridal veil & ivory groom uttoriyo knotted together.
 */
export function GathbandhanMotif({ className }: { className?: string }) {
  return (
    <svg
      width="160"
      height="104"
      viewBox="0 0 160 104"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Crimson bridal drape (left) */}
      <path
        d="M12 22 C36 22 60 36 80 54 C62 66 36 74 16 62 C12 46 10 34 12 22 Z"
        fill="#A52A22"
        stroke="#E0BC77"
        strokeWidth="1.3"
      />
      <path
        d="M22 36 C42 40 58 48 74 56"
        stroke="#E0BC77"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Ivory & gold groom uttoriyo (right) */}
      <path
        d="M148 22 C124 22 100 36 80 54 C98 66 124 74 144 62 C148 46 150 34 148 22 Z"
        fill="#F7F0DE"
        stroke="#C49A52"
        strokeWidth="1.3"
      />
      <path
        d="M138 36 C118 40 102 48 86 56"
        stroke="#C49A52"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Hanging tail ribbons */}
      <path
        d="M74 58 L64 90 L76 86 Z"
        fill="#811F1A"
        stroke="#E0BC77"
        strokeWidth="1.1"
      />
      <path
        d="M86 58 L96 90 L84 86 Z"
        fill="#EDE1C5"
        stroke="#C49A52"
        strokeWidth="1.1"
      />

      {/* Golden central ceremonial knot */}
      <ellipse
        cx="80"
        cy="54"
        rx="11"
        ry="9"
        fill="#E0BC77"
        stroke="#681714"
        strokeWidth="1.5"
      />
      <circle cx="80" cy="54" r="3.5" fill="#811F1A" />
    </svg>
  );
}
