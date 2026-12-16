"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface PetalShowerProps {
  /** Triggers the celebratory petal/confetti shower upon entering Hero. */
  isActive: boolean;
}

interface PetalSpec {
  id: number;
  leftPercent: number;
  size: number;
  delay: number;
  duration: number;
  swayX: number;
  startRotate: number;
  endRotate: number;
  flipX: number;
  color: string;
  opacity: number;
  variant: "rose" | "marigold" | "fleck";
}

// Site-aligned palette: crimson red, deep maroon, antique/light gold, marigold yellow
const PETAL_COLORS = [
  "#C63329", // Bright Wedding Red
  "#A52A22", // Secondary Vermilion Red
  "#7D1C17", // Deep Wedding Maroon
  "#C49A52", // Antique Gold
  "#E0BC77", // Light Gold
  "#F2B63D", // Warm Marigold Yellow
  "#E09822", // Rich Marigold
] as const;

/** Deterministic pseudo-random helper in [0, 1) so render stays 100% pure. */
function seededUnit(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const PETALS: PetalSpec[] = Array.from({ length: 130 }, (_, i) => {
  const r1 = seededUnit(i + 1);
  const r2 = seededUnit(i + 101);
  const r3 = seededUnit(i + 201);
  const r4 = seededUnit(i + 301);
  const r5 = seededUnit(i + 401);

  const variantRoll = seededUnit(i + 501);
  const variant: PetalSpec["variant"] =
    variantRoll < 0.52 ? "rose" : variantRoll < 0.88 ? "marigold" : "fleck";

  return {
    id: i,
    leftPercent: 1 + r1 * 98,
    size: variant === "fleck" ? 7 + r2 * 6 : 14 + r2 * 14,
    delay: r3 * 3.2,
    duration: 4.3 + r4 * 2.8,
    swayX: (r5 - 0.5) * 105,
    startRotate: Math.round(r1 * 240 - 120),
    endRotate: Math.round(r2 * 460 + (r5 > 0.5 ? 180 : -180)),
    flipX: r4 > 0.5 ? 180 : -180,
    color: PETAL_COLORS[i % PETAL_COLORS.length],
    opacity: 0.84 + r3 * 0.15,
    variant,
  };
});

const LAST_PETAL_INDEX = PETALS.reduce(
  (bestIdx, petal, idx, arr) =>
    petal.delay + petal.duration > arr[bestIdx].delay + arr[bestIdx].duration
      ? idx
      : bestIdx,
  0
);

/**
 * Celebratory floral confetti & petal shower ("pushpabrishti")
 * dropping gently from the top when entering the Hero section from the envelope.
 */
export function PetalShower({ isActive }: PetalShowerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [done, setDone] = useState(false);

  if (!isActive || prefersReducedMotion || done) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
    >
      {PETALS.map((petal, idx) => (
        <motion.div
          key={petal.id}
          style={{ left: `${petal.leftPercent}%` }}
          initial={{
            y: "-10vh",
            x: 0,
            opacity: 0,
            rotate: petal.startRotate,
            rotateX: 0,
          }}
          animate={{
            y: "108vh",
            x: [0, petal.swayX, -petal.swayX * 0.55, petal.swayX * 0.75],
            opacity: [0, petal.opacity, petal.opacity, 0],
            rotate: petal.endRotate,
            rotateX: [0, petal.flipX, 0, petal.flipX * 0.6],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            ease: [0.22, 0.61, 0.36, 1],
            x: {
              duration: petal.duration,
              delay: petal.delay,
              ease: "easeInOut",
            },
            opacity: {
              duration: petal.duration,
              delay: petal.delay,
              times: [0, 0.12, 0.78, 1],
            },
          }}
          onAnimationComplete={
            idx === LAST_PETAL_INDEX ? () => setDone(true) : undefined
          }
          className="absolute top-0 will-change-transform"
        >
          {petal.variant === "rose" ? (
            <svg
              width={petal.size}
              height={petal.size * 1.28}
              viewBox="0 0 20 26"
              fill="none"
              className="drop-shadow-[0_2px_6px_rgba(20,4,3,0.35)]"
            >
              <path
                d="M10 1C15.5 4.2 19.2 10.6 18 17.5C17 22.8 13.5 25 10 25C6.5 25 3 22.8 2 17.5C0.8 10.6 4.5 4.2 10 1Z"
                fill={petal.color}
                stroke="rgba(247,240,222,0.2)"
                strokeWidth="0.6"
              />
              <path
                d="M10 3.5C12.2 7.5 13 13.2 10 22"
                stroke="rgba(255,244,218,0.28)"
                strokeWidth="0.9"
                strokeLinecap="round"
              />
            </svg>
          ) : petal.variant === "marigold" ? (
            <svg
              width={petal.size}
              height={petal.size * 1.15}
              viewBox="0 0 22 25"
              fill="none"
              className="drop-shadow-[0_2px_6px_rgba(20,4,3,0.3)]"
            >
              <path
                d="M11 1.5C14 2 17.5 4.8 19.5 8.5C21.2 11.8 19.5 17 16 20.5C13.5 23 11 23.8 11 23.8C11 23.8 8.5 23 6 20.5C2.5 17 0.8 11.8 2.5 8.5C4.5 4.8 8 2 11 1.5Z"
                fill={petal.color}
                stroke="rgba(247,240,222,0.18)"
                strokeWidth="0.6"
              />
            </svg>
          ) : (
            <span
              className="block rounded-full shadow-[0_0_6px_rgba(224,188,119,0.45)]"
              style={{
                width: petal.size,
                height: petal.size * 0.65,
                backgroundColor: petal.color,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
