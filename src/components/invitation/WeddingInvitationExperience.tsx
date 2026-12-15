"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { SITE_CONFIG } from "@/config/site-config";
import { TRANSLATIONS } from "@/data/translations";
import { WEDDING_DATA } from "@/data/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import {
  animateFadeIn,
  animateHeroChildrenSlow,
  animateSectionChildrenSlow,
  refreshAllScrollTriggers,
} from "@/components/animation/gsap-utils";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";
import { LotusMotif } from "@/components/decorative/SacredMotifs";
import { BilingualText } from "@/components/typography/BilingualText";
import { EnvelopeEntrance } from "./EnvelopeEntrance";
import { InvitationHero } from "./InvitationHero";
import { BrideShowcase } from "./BrideShowcase";
import { GroomShowcase } from "./GroomShowcase";
import { FamiliesUnion } from "./FamiliesUnion";
import { WeddingDayCountdown } from "./WeddingDayCountdown";
import { FormalInvitationCard } from "./FormalInvitationCard";
import { CeremonySchedule } from "./CeremonySchedule";
import { VenueShowcase } from "./VenueShowcase";
import { ClosingRsvp } from "./ClosingRsvp";

const SECTION_DOTS = [
  { id: "hero", label: TRANSLATIONS.invitation.navDots.hero },
  { id: "bride", label: TRANSLATIONS.invitation.navDots.bride },
  { id: "groom", label: TRANSLATIONS.invitation.navDots.groom },
  { id: "families", label: TRANSLATIONS.invitation.navDots.families },
  { id: "wedding-day", label: TRANSLATIONS.invitation.navDots.weddingDay },
  {
    id: "invitation-letter",
    label: TRANSLATIONS.invitation.navDots.invitationLetter,
  },
  { id: "schedule", label: TRANSLATIONS.invitation.navDots.schedule },
  { id: "venue", label: TRANSLATIONS.invitation.navDots.venue },
  { id: "rsvp", label: TRANSLATIONS.invitation.navDots.rsvp },
] as const;

const AUDIO_START_SECONDS = 30;
const AUDIO_TARGET_VOLUME = 0.65;
const AUDIO_FADE_MS = 1800;

/**
 * Main interactive Bengali wedding invitation flow:
 * 1. Sealed Ivory Envelope -> tap seal to open
 * 2. Full-screen atmospheric Hero
 * 3. Scroll -> Ivory Bride Showcase
 * 4. Scroll -> Vermilion Groom Showcase
 */
export function WeddingInvitationExperience() {
  const { language, t } = useLanguage();
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const mainRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (fadeRafRef.current !== null) {
        window.cancelAnimationFrame(fadeRafRef.current);
      }
    };
  }, []);

  // Trigger GSAP scroll animations only after envelope opens and each section reaches front viewport
  useEffect(() => {
    if (!isEnvelopeOpen) return;

    let ctx: gsap.Context | null = null;
    const rafId = window.requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        animateHeroChildrenSlow("#hero", ".js-hero-item");
        animateSectionChildrenSlow("#bride");
        animateSectionChildrenSlow("#groom");
        animateSectionChildrenSlow("#families");
        animateSectionChildrenSlow("#wedding-day");
        animateSectionChildrenSlow("#invitation-letter");
        animateSectionChildrenSlow("#schedule");

        document.querySelectorAll(".js-schedule-item").forEach((item) => {
          animateFadeIn(item, {
            trigger: item,
            start: "top 68%",
            duration: 1.05,
            y: 28,
          });
        });

        animateSectionChildrenSlow("#venue");
        animateSectionChildrenSlow("#rsvp");
        refreshAllScrollTriggers();
      }, mainRef);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx?.revert();
    };
  }, [isEnvelopeOpen]);

  // Track active section for right-edge progress dots
  useEffect(() => {
    if (!isEnvelopeOpen) return;

    const sections = SECTION_DOTS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.45 }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, [isEnvelopeOpen]);

  const cancelAudioFade = () => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  };

  const fadeInAudio = (audio: HTMLAudioElement, durationMs = AUDIO_FADE_MS) => {
    cancelAudioFade();
    const startTime = performance.now();
    try {
      audio.volume = 0;
    } catch {
      return;
    }

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      // Smooth ease-in-out swell during envelope reveal into Hero
      const eased =
        progress < 0.5
          ? 2 * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      try {
        audio.volume = Number((eased * AUDIO_TARGET_VOLUME).toFixed(3));
      } catch {
        fadeRafRef.current = null;
        return;
      }
      if (progress < 1 && !audio.paused) {
        fadeRafRef.current = window.requestAnimationFrame(step);
      } else {
        fadeRafRef.current = null;
      }
    };

    fadeRafRef.current = window.requestAnimationFrame(step);
  };

  const handleEnvelopeTapStart = () => {
    if (!SITE_CONFIG.features.backgroundMusic.enabled) return;
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.readyState >= 1) {
        audio.currentTime = AUDIO_START_SECONDS;
      }
      audio.volume = 0;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (audio.currentTime < AUDIO_START_SECONDS - 0.5) {
              audio.currentTime = AUDIO_START_SECONDS;
            }
            fadeInAudio(audio);
          })
          .catch(() => {
            cancelAudioFade();
          });
      } else {
        fadeInAudio(audio);
      }
    } catch {
      cancelAudioFade();
    }
  };

  const handleOpenComplete = () => {
    setIsEnvelopeOpen(true);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  return (
    <div ref={mainRef} className="relative min-h-screen w-full overflow-x-clip">
      {SITE_CONFIG.features.backgroundMusic.enabled && (
        <audio
          ref={audioRef}
          src={SITE_CONFIG.features.backgroundMusic.audioPath}
          loop
          preload="auto"
          onLoadedMetadata={(e) => {
            const el = e.currentTarget;
            if (el.paused && el.currentTime < AUDIO_START_SECONDS) {
              el.currentTime = AUDIO_START_SECONDS;
            }
          }}
        />
      )}

      <EnvelopeEntrance
        isOpen={isEnvelopeOpen}
        onOpenStart={handleEnvelopeTapStart}
        onOpenComplete={handleOpenComplete}
      />

      {/* Right-Edge Section Progress Dots (Desktop / Tablet) */}
      {isEnvelopeOpen && (
        <nav
          aria-label="Invitation sections"
          className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 rounded-full border border-antique-gold/30 bg-dark-brown/25 px-1.5 py-2.5 backdrop-blur-xs md:flex"
        >
          {SECTION_DOTS.map((dot) => {
            const isActive = activeSection === dot.id;
            return (
              <a
                key={dot.id}
                href={`#${dot.id}`}
                aria-label={t(dot.label)}
                title={t(dot.label)}
                className="group flex h-5 w-5 items-center justify-center"
              >
                <span
                  className={cn(
                    "block rounded-full transition-all duration-300",
                    isActive
                      ? "h-3 w-3 border border-ivory bg-light-gold shadow-sm"
                      : "h-2 w-2 bg-light-gold/55 group-hover:scale-125 group-hover:bg-light-gold"
                  )}
                />
              </a>
            );
          })}
        </nav>
      )}

      <main>
        <InvitationHero isActive={isEnvelopeOpen} />
        {isEnvelopeOpen && (
          <>
            <BrideShowcase />
            <GroomShowcase />
            <FamiliesUnion />
            <WeddingDayCountdown />
            <FormalInvitationCard />
            <CeremonySchedule />
            <VenueShowcase />
            <ClosingRsvp />
          </>
        )}
      </main>

      {/* Closing Heritage Footer */}
      {isEnvelopeOpen && (
        <footer className="border-t border-light-gold/30 bg-deep-red px-4 py-12 text-center text-ivory sm:px-6">
        <div className="mx-auto flex max-w-2xl flex-col items-center">
          <LotusMotif tone="lightGold" accentTone="ivory" size={52} />

          <BilingualText
            text={WEDDING_DATA.auspiciousInvocation}
            as="p"
            variant="subheading"
            className="mt-2 text-light-gold"
          />

          <OrnamentalDivider
            variant="filigree"
            tone="lightGold"
            className="my-2 max-w-xs"
          />

          <BilingualText
            text={TRANSLATIONS.invitation.upcomingNote}
            as="p"
            variant="body"
            className="text-ivory/85"
          />

          <p
            lang={language}
            className={cn(
              "mt-4 text-xs text-light-gold/85",
              language === "bn" ? "font-bengali-sans" : "font-english-sans"
            )}
          >
            {t(TRANSLATIONS.footer.copyright)}
          </p>

          <Link
            href="/design-system"
            className="mt-5 inline-flex min-h-[38px] items-center rounded-full border border-light-gold/40 px-4 py-1.5 text-xs text-light-gold/90 transition-colors hover:border-light-gold hover:bg-vermilion/60"
          >
            <BilingualText
              text={TRANSLATIONS.invitation.designSystemLink}
              as="span"
              variant="caption"
            />
          </Link>
        </div>
      </footer>
      )}
    </div>
  );
}
