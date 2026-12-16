"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TRANSLATIONS } from "@/data/translations";
import { WEDDING_DATA } from "@/data/wedding";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";
import { BilingualText } from "@/components/typography/BilingualText";

/**
 * Section 9 (Vermilion Red): Closing Request ("আসবেন কিন্তু!"),
 * Gathbandhan sacred knot emblem, and interactive RSVP/Wishes preview modal.
 */
export function ClosingRsvp() {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [attendance, setAttendance] = useState<"yes" | "blessings">("yes");
  const [wishes, setWishes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleOpenModal = () => {
    setSubmitted(false);
    setIsModalOpen(true);
  };

  const handleSubmitPreview = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      className="wedding-texture-overlay relative z-10 flex min-h-[90svh] w-full items-center overflow-x-clip px-4 pt-24 pb-20 text-center text-ivory sm:px-6 md:py-24 lg:px-8"
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #A52A22 0%, #811F1A 55%, #681714 100%)",
      }}
    >
      {/* Top-Left & Top-Right Hanging Golden Diya Lamps tucked behind Section 8 */}
      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute -top-4 left-2 z-[5] sm:-top-5 sm:left-8 lg:left-14"
      >
        <div className="js-parallax-down">
          <div className="animate-garland-sway w-[64px] sm:w-[92px] md:w-[106px]">
            <Image
              src="/images/hero-diya-lamp.png"
              alt=""
              width={248}
              height={576}
              sizes="(max-width: 640px) 64px, (max-width: 768px) 92px, 106px"
              className="h-auto w-full drop-shadow-[0_10px_22px_rgba(255,210,115,0.3)] select-none"
            />
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="js-reveal-item pointer-events-none absolute -top-4 right-2 z-[5] sm:-top-5 sm:right-8 lg:right-14"
      >
        <div className="js-parallax-down">
          <div
            className="animate-garland-sway w-[64px] sm:w-[92px] md:w-[106px]"
            style={{ animationDelay: "-2s" }}
          >
            <Image
              src="/images/hero-diya-lamp.png"
              alt=""
              width={248}
              height={576}
              sizes="(max-width: 640px) 64px, (max-width: 768px) 92px, 106px"
              className="h-auto w-full drop-shadow-[0_10px_22px_rgba(255,210,115,0.3)] select-none"
            />
          </div>
        </div>
      </div>

      <div className="js-rsvp-content relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        <div className="js-reveal-item">
          <BilingualText
            text={TRANSLATIONS.invitation.rsvpSection.eyebrow}
            as="p"
            variant="caption"
            className="text-light-gold"
          />

          <BilingualText
            text={TRANSLATIONS.invitation.rsvpSection.title}
            as="h2"
            variant="heading"
            className="mt-1.5 text-ivory"
          />

          <OrnamentalDivider
            variant="filigree"
            tone="lightGold"
            className="my-2 max-w-xs"
          />
        </div>

        <BilingualText
          text={TRANSLATIONS.invitation.rsvpSection.body}
          as="p"
          variant="body"
          className="js-reveal-item mt-2 max-w-xl text-ivory/90"
        />

        <p
          lang={language}
          className={cn(
            "js-reveal-item mt-7 flex items-baseline justify-center gap-2.5 text-light-gold",
            language === "bn"
              ? "font-bengali-serif text-2xl font-bold sm:text-3xl"
              : "font-english-serif text-3xl font-semibold sm:text-4xl"
          )}
        >
          <span>{t(TRANSLATIONS.invitation.hero.brideFirst)}</span>
          <span className="font-english-serif italic text-ivory/90">&amp;</span>
          <span>{t(TRANSLATIONS.invitation.hero.groomFirst)}</span>
        </p>

        {/* Couple Gathbandhan Illustration */}
        <div className="js-reveal-item relative my-5 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-52 w-52 rounded-full blur-xl sm:h-64 sm:w-64"
            style={{
              background:
                "radial-gradient(circle, rgba(247,240,222,0.22) 0%, rgba(224,188,119,0.14) 48%, transparent 74%)",
            }}
          />
          <div className="js-parallax-card relative z-10 w-[160px] sm:w-[195px] md:w-[215px]">
            <Image
              src="/images/rsvp-couple.png"
              alt=""
              width={380}
              height={572}
              sizes="(max-width: 640px) 160px, (max-width: 768px) 195px, 215px"
              className="h-auto w-full drop-shadow-[0_14px_28px_rgba(20,4,3,0.48)] select-none"
            />
          </div>
        </div>

        <div className="js-reveal-item">
          <BilingualText
            text={WEDDING_DATA.date}
            as="p"
            variant="subheading"
            className="text-ivory"
          />

          <BilingualText
            text={TRANSLATIONS.invitation.rsvpSection.blessingLine}
            as="p"
            variant="caption"
            className="mt-1.5 text-light-gold/85"
          />
        </div>

        <button
          type="button"
          onClick={handleOpenModal}
          className="js-reveal-item mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-light-gold/65 bg-deep-red/55 px-6 py-2.5 text-xs font-medium text-ivory shadow-sm transition-all hover:bg-ivory hover:text-vermilion sm:text-sm"
        >
          <span aria-hidden="true">💌</span>
          <BilingualText
            text={TRANSLATIONS.invitation.rsvpSection.ctaButton}
            as="span"
            variant="caption"
          />
        </button>
      </div>

      {/* Interactive RSVP & Wishes Preview Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            key="rsvp-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-dark-brown/75 px-4 py-6 backdrop-blur-xs"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 14 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-md rounded-2xl border-2 border-antique-gold/70 bg-ivory p-6 text-left text-dark-brown shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <BilingualText
                    text={TRANSLATIONS.invitation.rsvpSection.modalTitle}
                    as="h3"
                    variant="subheading"
                    className="text-vermilion"
                  />
                  <BilingualText
                    text={TRANSLATIONS.invitation.rsvpSection.modalNote}
                    as="p"
                    variant="caption"
                    className="mt-1 text-text-brown"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label={t(TRANSLATIONS.invitation.rsvpSection.closeButton)}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-antique-gold/50 text-sm text-text-brown transition-colors hover:bg-vermilion hover:text-ivory"
                >
                  ✕
                </button>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmitPreview} className="mt-5 space-y-4">
                  <div>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder={t(
                        TRANSLATIONS.invitation.rsvpSection.namePlaceholder
                      )}
                      lang={language}
                      className="w-full rounded-xl border border-antique-gold/60 bg-warm-cream/60 px-3.5 py-2.5 text-sm text-dark-brown placeholder:text-text-brown/60 focus:border-vermilion focus:outline-none"
                    />
                  </div>

                  <div>
                    <BilingualText
                      text={TRANSLATIONS.invitation.rsvpSection.attendingLabel}
                      as="p"
                      variant="caption"
                      className="mb-2 text-text-brown"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setAttendance("yes")}
                        className={cn(
                          "min-h-[40px] cursor-pointer rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
                          attendance === "yes"
                            ? "border-vermilion bg-vermilion text-ivory"
                            : "border-antique-gold/55 bg-warm-cream/50 text-dark-brown"
                        )}
                      >
                        <BilingualText
                          text={TRANSLATIONS.invitation.rsvpSection.attendingYes}
                          as="span"
                          variant="caption"
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => setAttendance("blessings")}
                        className={cn(
                          "min-h-[40px] cursor-pointer rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
                          attendance === "blessings"
                            ? "border-vermilion bg-vermilion text-ivory"
                            : "border-antique-gold/55 bg-warm-cream/50 text-dark-brown"
                        )}
                      >
                        <BilingualText
                          text={
                            TRANSLATIONS.invitation.rsvpSection
                              .attendingBlessings
                          }
                          as="span"
                          variant="caption"
                        />
                      </button>
                    </div>
                  </div>

                  <div>
                    <textarea
                      rows={3}
                      value={wishes}
                      onChange={(e) => setWishes(e.target.value)}
                      placeholder={t(
                        TRANSLATIONS.invitation.rsvpSection.wishesPlaceholder
                      )}
                      lang={language}
                      className="w-full rounded-xl border border-antique-gold/60 bg-warm-cream/60 px-3.5 py-2.5 text-sm text-dark-brown placeholder:text-text-brown/60 focus:border-vermilion focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[44px] cursor-pointer rounded-full bg-vermilion px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-secondary-red"
                  >
                    <BilingualText
                      text={TRANSLATIONS.invitation.rsvpSection.submitPreview}
                      as="span"
                      variant="caption"
                    />
                  </button>
                </form>
              ) : (
                <div className="mt-6 rounded-xl border border-antique-gold/55 bg-warm-cream/70 p-5 text-center">
                  <BilingualText
                    text={TRANSLATIONS.invitation.rsvpSection.submittedTitle}
                    as="h4"
                    variant="subheading"
                    className="text-vermilion"
                  />
                  <BilingualText
                    text={TRANSLATIONS.invitation.rsvpSection.submittedNote}
                    as="p"
                    variant="body"
                    className="mt-2 text-sm text-text-brown"
                  />
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-vermilion/50 bg-ivory px-5 py-1.5 text-xs font-medium text-vermilion hover:bg-vermilion hover:text-ivory"
                  >
                    <BilingualText
                      text={TRANSLATIONS.invitation.rsvpSection.closeButton}
                      as="span"
                      variant="caption"
                    />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
