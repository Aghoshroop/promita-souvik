"use client";

import React from "react";
import { MotionConfig, motion } from "framer-motion";

/**
 * Global Framer Motion configuration honoring OS reduced-motion settings.
 * Reserved for component-level interactive transitions (e.g., Phase 02 envelope opening).
 */
export function WeddingMotionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface MotionWrapperProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Lightweight component-level transition container for interactive UI elements.
 */
export function MotionWrapper({ children, className }: MotionWrapperProps) {
  return (
    <motion.div
      initial={{ opacity: 0.92 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
