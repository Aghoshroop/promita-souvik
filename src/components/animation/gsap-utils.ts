"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let isPluginRegistered = false;

/**
 * Registers GSAP ScrollTrigger once on the client.
 */
export function ensureGsapRegistered(): void {
  if (typeof window === "undefined" || isPluginRegistered) {
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  isPluginRegistered = true;
}

/**
 * Checks whether reduced motion or narrow mobile viewport rules apply.
 */
export function shouldReduceMotion(): boolean {
  if (typeof window === "undefined") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isMobileViewport(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia("(max-width: 767px)").matches;
}

export interface ScrollAnimOptions {
  trigger?: gsap.DOMTarget;
  start?: string;
  duration?: number;
  delay?: number;
  y?: number;
  once?: boolean;
}

/**
 * Reusable GSAP ScrollTrigger utility: gentle fade-in entrance.
 */
export function animateFadeIn(
  target: gsap.DOMTarget,
  options: ScrollAnimOptions = {}
): gsap.core.Tween | null {
  ensureGsapRegistered();
  if (shouldReduceMotion()) {
    gsap.set(target, { autoAlpha: 1, y: 0 });
    return null;
  }

  const {
    trigger = target,
    start = "top 88%",
    duration = 0.75,
    delay = 0,
    y = 20,
    once = true,
  } = options;

  return gsap.fromTo(
    target,
    {
      autoAlpha: 0,
      y: isMobileViewport() ? Math.min(y, 14) : y,
      scale: 0.98,
    },
    {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration,
      delay,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger,
        start,
        once,
      },
    }
  );
}

/**
 * Reusable GSAP utility: editorial text reveal.
 */
export function animateTextReveal(
  target: gsap.DOMTarget,
  options: ScrollAnimOptions = {}
): gsap.core.Tween | null {
  ensureGsapRegistered();
  if (shouldReduceMotion()) {
    gsap.set(target, { autoAlpha: 1, y: 0 });
    return null;
  }

  const {
    trigger = target,
    start = "top 90%",
    duration = 0.85,
    delay = 0,
    y = 18,
    once = true,
  } = options;

  return gsap.fromTo(
    target,
    { autoAlpha: 0, y },
    {
      autoAlpha: 1,
      y: 0,
      duration,
      delay,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger,
        start,
        once,
      },
    }
  );
}

/**
 * Reusable GSAP utility: portrait / card image reveal with subtle scale settling.
 */
export function animateImageReveal(
  target: gsap.DOMTarget,
  options: ScrollAnimOptions = {}
): gsap.core.Tween | null {
  ensureGsapRegistered();
  if (shouldReduceMotion() || isMobileViewport()) {
    gsap.set(target, { autoAlpha: 1, scale: 1 });
    return null;
  }

  const {
    trigger = target,
    start = "top 86%",
    duration = 0.9,
    delay = 0,
    once = true,
  } = options;

  return gsap.fromTo(
    target,
    { autoAlpha: 0, scale: 0.96 },
    {
      autoAlpha: 1,
      scale: 1,
      duration,
      delay,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger,
        start,
        once,
      },
    }
  );
}

/**
 * Reusable GSAP utility: staggered entrance for card groups, motifs, and lists.
 */
export function animateStaggerEntrance(
  targets: gsap.DOMTarget,
  options: ScrollAnimOptions & { stagger?: number } = {}
): gsap.core.Tween | null {
  ensureGsapRegistered();
  if (shouldReduceMotion()) {
    gsap.set(targets, { autoAlpha: 1, y: 0 });
    return null;
  }

  const {
    trigger = targets,
    start = "top 86%",
    duration = 0.65,
    delay = 0,
    y = 18,
    stagger = 0.08,
    once = true,
  } = options;

  return gsap.fromTo(
    targets,
    { autoAlpha: 0, y: isMobileViewport() ? 10 : y },
    {
      autoAlpha: 1,
      y: 0,
      duration,
      delay,
      stagger: isMobileViewport() ? Math.min(stagger, 0.05) : stagger,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger,
        start,
        once,
      },
    }
  );
}

/**
 * Reusable GSAP utility: slow decorative mandala / alpana rotation (desktop only).
 */
export function animateDecorativeRotation(
  target: gsap.DOMTarget,
  degreesPerSecond = 4
): gsap.core.Tween | null {
  ensureGsapRegistered();
  if (shouldReduceMotion() || isMobileViewport()) {
    return null;
  }

  const duration = 360 / Math.max(degreesPerSecond, 1);
  return gsap.to(target, {
    rotation: 360,
    duration,
    repeat: -1,
    ease: "none",
  });
}

/**
 * Reusable GSAP utility: gentle vertical parallax scrub (desktop only).
 */
export function animateParallax(
  target: gsap.DOMTarget,
  yDistance = 32,
  trigger?: gsap.DOMTarget
): gsap.core.Tween | null {
  ensureGsapRegistered();
  if (shouldReduceMotion() || isMobileViewport()) {
    return null;
  }

  return gsap.fromTo(
    target,
    { y: -yDistance / 2 },
    {
      y: yDistance / 2,
      ease: "none",
      scrollTrigger: {
        trigger: trigger ?? target,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.6,
      },
    }
  );
}

/**
 * Reusable GSAP utility: smooth section transition entrance.
 */
export function animateSectionTransition(
  sectionEl: gsap.DOMTarget,
  options: ScrollAnimOptions = {}
): gsap.core.Tween | null {
  return animateFadeIn(sectionEl, {
    start: "top 88%",
    duration: 0.8,
    y: 22,
    ...options,
  });
}

/**
 * Keeps all `.js-reveal-item` elements inside a section hidden until the section
 * arrives cleanly onto the front part of the screen, then reveals them slowly in sequence.
 */
export function animateSectionChildrenSlow(
  sectionSelector: string,
  childSelector = ".js-reveal-item"
): ScrollTrigger | null {
  ensureGsapRegistered();
  if (typeof document === "undefined") return null;

  const section = document.querySelector(sectionSelector);
  if (!section) return null;

  const children = section.querySelectorAll(childSelector);
  if (children.length === 0) return null;

  if (shouldReduceMotion()) {
    gsap.set(children, { autoAlpha: 1, y: 0, scale: 1 });
    return null;
  }

  gsap.set(children, {
    autoAlpha: 0,
    y: isMobileViewport() ? 14 : 22,
    scale: 0.98,
  });

  let hasRevealed = false;
  const revealAll = () => {
    if (hasRevealed) return;
    hasRevealed = true;
    gsap.to(children, {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 1.3,
      stagger: 0.13,
      ease: "power3.out",
      clearProps: "transform",
    });
  };

  return ScrollTrigger.create({
    trigger: section,
    start: isMobileViewport() ? "top 82%" : "top 76%",
    once: true,
    onEnter: revealAll,
    onEnterBack: revealAll,
  });
}

/**
 * Reveals Hero elements sequentially right after the envelope opens.
 */
export function animateHeroChildrenSlow(
  sectionSelector = "#hero",
  childSelector = ".js-hero-item"
): gsap.core.Tween | null {
  ensureGsapRegistered();
  if (typeof document === "undefined") return null;

  const section = document.querySelector(sectionSelector);
  if (!section) return null;

  const children = section.querySelectorAll(childSelector);
  if (children.length === 0) return null;

  if (shouldReduceMotion()) {
    gsap.set(children, { autoAlpha: 1, y: 0 });
    return null;
  }

  return gsap.fromTo(
    children,
    { autoAlpha: 0, y: 24 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 1.05,
      delay: 0.25,
      stagger: 0.18,
      ease: "power2.out",
      clearProps: "transform",
    }
  );
}

export function refreshAllScrollTriggers(): void {
  ensureGsapRegistered();
  ScrollTrigger.refresh();
}

/**
 * Applies silky scrub-linked floating parallax to decorative ornaments & frames (desktop/tablet).
 */
export function animateGentleParallax(
  selector: string,
  yTravel = 26
): void {
  ensureGsapRegistered();
  if (typeof document === "undefined" || shouldReduceMotion() || isMobileViewport()) {
    return;
  }

  document.querySelectorAll(selector).forEach((el) => {
    const triggerSection = el.closest("section") ?? el;
    gsap.fromTo(
      el,
      { y: -yTravel / 2 },
      {
        y: yTravel / 2,
        ease: "none",
        scrollTrigger: {
          trigger: triggerSection,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.35,
        },
      }
    );
  });
}
