"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import {
  animateFadeIn,
  animateImageReveal,
  animateTextReveal,
} from "./gsap-utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: "fade" | "text" | "image";
  delay?: number;
  className?: string;
}

/**
 * Declarative wrapper around GSAP ScrollTrigger primitives.
 * Cleans up GSAP context automatically on unmount and honors prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  variant = "fade",
  delay = 0,
  className,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (variant === "text") {
        animateTextReveal(el, { delay });
      } else if (variant === "image") {
        animateImageReveal(el, { delay });
      } else {
        animateFadeIn(el, { delay });
      }
    }, ref);

    return () => ctx.revert();
  }, [variant, delay]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
