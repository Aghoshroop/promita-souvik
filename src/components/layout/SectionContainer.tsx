import React from "react";
import { cn } from "@/lib/utils";
import { AlpanaDecoration } from "@/components/decorative/AlpanaDecoration";

export type SectionSurface = "ivory" | "cream" | "vermilion" | "deepRed";

interface SectionContainerProps {
  id?: string;
  surface?: SectionSurface;
  withCorners?: boolean;
  withTexture?: boolean;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  ivory: "bg-ivory text-dark-brown",
  cream: "bg-warm-cream text-dark-brown",
  vermilion: "bg-vermilion text-ivory",
  deepRed: "bg-deep-red text-ivory",
};

/**
 * Alternates wedding surface tones (ivory, warm cream, vermilion red, deep red)
 * with consistent responsive gutters, optional corner alpana accents, and overflow protection.
 */
export function SectionContainer({
  id,
  surface = "ivory",
  withCorners = false,
  withTexture = true,
  className,
  innerClassName,
  children,
}: SectionContainerProps) {
  const isRed = surface === "vermilion" || surface === "deepRed";
  const cornerTone = isRed ? "lightGold" : "gold";

  return (
    <section
      id={id}
      className={cn(
        "relative w-full overflow-x-clip py-14 sm:py-20 lg:py-24",
        SURFACE_CLASSES[surface],
        withTexture && "wedding-texture-overlay",
        className
      )}
    >
      {/* Subtle top and bottom hairline separators */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px",
          isRed ? "bg-light-gold/25" : "bg-antique-gold/30"
        )}
      />

      {withCorners && (
        <>
          <div className="pointer-events-none absolute top-3 left-3 opacity-35 sm:top-5 sm:left-5 sm:opacity-45">
            <AlpanaDecoration
              variant="corner"
              tone={cornerTone}
              size={84}
              className="h-14 w-14 sm:h-20 sm:w-20"
            />
          </div>
          <div className="pointer-events-none absolute top-3 right-3 rotate-90 opacity-35 sm:top-5 sm:right-5 sm:opacity-45">
            <AlpanaDecoration
              variant="corner"
              tone={cornerTone}
              size={84}
              className="h-14 w-14 sm:h-20 sm:w-20"
            />
          </div>
        </>
      )}

      <div
        className={cn(
          "relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
          innerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}
