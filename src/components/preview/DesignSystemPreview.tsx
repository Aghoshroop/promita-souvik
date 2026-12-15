"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { COLOR_TOKENS, TYPOGRAPHY_CONFIG } from "@/config/theme";
import { SITE_CONFIG } from "@/config/site-config";
import { WEDDING_DATA } from "@/data/wedding";
import { WEDDING_EVENTS } from "@/data/events";
import { FAMILY_DATA } from "@/data/families";
import { TRANSLATIONS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { SectionHeading } from "@/components/typography/SectionHeading";
import { BilingualText } from "@/components/typography/BilingualText";
import { BengaliText } from "@/components/typography/BengaliText";
import { EnglishText } from "@/components/typography/EnglishText";
import { AlpanaDecoration } from "@/components/decorative/AlpanaDecoration";
import { MandalaDecoration } from "@/components/decorative/MandalaDecoration";
import { FloralDecoration } from "@/components/decorative/FloralDecoration";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";
import {
  DhunuchiMotif,
  DiyaMotif,
  LotusMotif,
  MangalGhatMotif,
  MarigoldGarland,
  OrnamentalBorderFrame,
  ShankhaMotif,
} from "@/components/decorative/SacredMotifs";
import { WeddingButton } from "@/components/ui/WeddingButton";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import {
  animateDecorativeRotation,
  animateStaggerEntrance,
  animateTextReveal,
} from "@/components/animation/gsap-utils";

export function DesignSystemPreview() {
  const { language, t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      animateTextReveal(".js-hero-reveal", { delay: 0.05 });
      animateStaggerEntrance(".js-swatch-card", { stagger: 0.05 });
      animateStaggerEntrance(".js-motif-card", { stagger: 0.06 });
      animateDecorativeRotation(".js-hero-mandala", 2.5);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const motifItems = [
    {
      id: "alpana",
      label: TRANSLATIONS.ornaments.motifs.alpana,
      node: <AlpanaDecoration variant="medallion" tone="lightGold" size={88} />,
    },
    {
      id: "mandala",
      label: TRANSLATIONS.ornaments.motifs.mandala,
      node: <MandalaDecoration tone="lightGold" size={88} />,
    },
    {
      id: "lotus",
      label: TRANSLATIONS.ornaments.motifs.lotus,
      node: <LotusMotif tone="lightGold" accentTone="ivory" size={84} />,
    },
    {
      id: "shankha",
      label: TRANSLATIONS.ornaments.motifs.shankha,
      node: <ShankhaMotif tone="lightGold" accentTone="ivory" size={84} />,
    },
    {
      id: "mangal-ghat",
      label: TRANSLATIONS.ornaments.motifs.mangalGhat,
      node: <MangalGhatMotif tone="lightGold" accentTone="ivory" size={84} />,
    },
    {
      id: "diya",
      label: TRANSLATIONS.ornaments.motifs.diya,
      node: <DiyaMotif tone="lightGold" accentTone="ivory" size={84} />,
    },
    {
      id: "dhunuchi",
      label: TRANSLATIONS.ornaments.motifs.dhunuchi,
      node: <DhunuchiMotif tone="lightGold" accentTone="ivory" size={84} />,
    },
    {
      id: "floral",
      label: { bn: "পদ্ম ও লতাপাতা", en: "Floral Spray" },
      node: <FloralDecoration tone="lightGold" accentTone="ivory" size={84} />,
    },
  ];

  return (
    <div ref={rootRef} className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* 1. HERO — PRIMARY VERMILION RED */}
        <SectionContainer
          id="overview"
          surface="vermilion"
          withCorners
          className="pt-10 pb-16 sm:pt-16 sm:pb-24"
        >
          {/* Subtle ceremonial mandala watermark behind hero */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-12"
          >
            <MandalaDecoration
              tone="lightGold"
              size={540}
              className="js-hero-mandala h-[320px] w-[320px] sm:h-[480px] sm:w-[480px] lg:h-[560px] lg:w-[560px]"
            />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex justify-center">
              <MarigoldGarland tone="lightGold" accentTone="ivory" />
            </div>

            <OrnamentalBorderFrame tone="lightGold" className="bg-deep-red/55 backdrop-blur-[2px]">
              <div className="js-hero-reveal flex flex-col items-center">
                <MangalGhatMotif
                  tone="lightGold"
                  accentTone="ivory"
                  size={68}
                  className="mb-2"
                />

                <BilingualText
                  text={WEDDING_DATA.auspiciousInvocation}
                  as="p"
                  variant="subheading"
                  className="text-light-gold"
                />

                <BilingualText
                  text={TRANSLATIONS.hero.eyebrow}
                  as="span"
                  variant="caption"
                  className="mt-3 rounded-full border border-light-gold/35 bg-vermilion/70 px-3.5 py-1 text-ivory/90"
                />

                <BilingualText
                  text={TRANSLATIONS.hero.coupleLine}
                  as="h1"
                  variant="display"
                  className="mt-6 text-ivory"
                />

                <BilingualText
                  text={WEDDING_DATA.date}
                  as="p"
                  variant="subheading"
                  className="mt-3 text-light-gold"
                />

                <OrnamentalDivider
                  variant="lotus"
                  tone="lightGold"
                  className="my-4 max-w-sm"
                />

                <BilingualText
                  text={TRANSLATIONS.hero.tagline}
                  as="p"
                  variant="body"
                  className="mx-auto max-w-2xl text-ivory/90"
                />

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                  <WeddingButton href="#palette" variant="gold" size="lg" className="w-full sm:w-auto">
                    {t(TRANSLATIONS.hero.primaryCta)}
                  </WeddingButton>
                  <WeddingButton
                    href="#ornaments"
                    variant="secondary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {t(TRANSLATIONS.hero.secondaryCta)}
                  </WeddingButton>
                </div>

                {/* Centralized Config Summary Bar */}
                <dl className="mt-9 grid w-full grid-cols-2 gap-3 border-t border-light-gold/25 pt-6 text-left sm:grid-cols-4">
                  <div className="rounded-xl border border-light-gold/20 bg-vermilion/45 px-3 py-2.5">
                    <dt>
                      <BilingualText
                        text={TRANSLATIONS.hero.metaChips.dateLabel}
                        as="span"
                        variant="caption"
                        className="text-light-gold/85"
                      />
                    </dt>
                    <dd className="mt-0.5">
                      <BilingualText
                        text={SITE_CONFIG.wedding.displayDate}
                        as="span"
                        variant="body"
                        className="text-sm font-medium text-ivory"
                      />
                    </dd>
                  </div>

                  <div className="rounded-xl border border-light-gold/20 bg-vermilion/45 px-3 py-2.5">
                    <dt>
                      <BilingualText
                        text={TRANSLATIONS.hero.metaChips.venueLabel}
                        as="span"
                        variant="caption"
                        className="text-light-gold/85"
                      />
                    </dt>
                    <dd className="mt-0.5">
                      <BilingualText
                        text={TRANSLATIONS.hero.metaChips.pendingVenue}
                        as="span"
                        variant="body"
                        className="text-sm font-medium text-ivory"
                      />
                    </dd>
                  </div>

                  <div className="rounded-xl border border-light-gold/20 bg-vermilion/45 px-3 py-2.5">
                    <dt>
                      <BilingualText
                        text={TRANSLATIONS.hero.metaChips.musicLabel}
                        as="span"
                        variant="caption"
                        className="text-light-gold/85"
                      />
                    </dt>
                    <dd className="mt-0.5">
                      <BilingualText
                        text={TRANSLATIONS.hero.metaChips.enabledValue}
                        as="span"
                        variant="body"
                        className="text-sm font-medium text-ivory"
                      />
                    </dd>
                  </div>

                  <div className="rounded-xl border border-light-gold/20 bg-vermilion/45 px-3 py-2.5">
                    <dt>
                      <BilingualText
                        text={TRANSLATIONS.hero.metaChips.rsvpLabel}
                        as="span"
                        variant="caption"
                        className="text-light-gold/85"
                      />
                    </dt>
                    <dd className="mt-0.5">
                      <BilingualText
                        text={TRANSLATIONS.hero.metaChips.enabledValue}
                        as="span"
                        variant="body"
                        className="text-sm font-medium text-ivory"
                      />
                    </dd>
                  </div>
                </dl>
              </div>
            </OrnamentalBorderFrame>
          </div>
        </SectionContainer>

        {/* 2. COLOR SYSTEM — IVORY PARCHMENT */}
        <SectionContainer id="palette" surface="ivory" withCorners>
          <ScrollReveal>
            <SectionHeading
              eyebrow={TRANSLATIONS.palette.eyebrow}
              title={TRANSLATIONS.palette.title}
              description={TRANSLATIONS.palette.description}
              surface="light"
              dividerVariant="kalash"
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COLOR_TOKENS.map((swatch) => {
              const titleText =
                language === "bn" ? swatch.nameBn : swatch.nameEn;
              const secondaryLabel =
                language === "bn" ? swatch.nameEn : swatch.nameBn;
              const roleText =
                language === "bn" ? swatch.roleBn : swatch.roleEn;

              return (
                <article
                  key={swatch.id}
                  className="js-swatch-card flex flex-col overflow-hidden rounded-2xl border border-antique-gold/45 bg-warm-cream/65 shadow-xs transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div
                    className="flex h-24 items-end justify-between border-b border-antique-gold/30 p-4"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    <span
                      className={cn(
                        "font-english-sans rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wider uppercase",
                        swatch.textOnSurface === "ivory"
                          ? "bg-ivory/15 text-ivory"
                          : "bg-dark-brown/12 text-dark-brown"
                      )}
                    >
                      {swatch.hex}
                    </span>
                    <code
                      className={cn(
                        "text-[11px] opacity-85",
                        swatch.textOnSurface === "ivory"
                          ? "text-ivory"
                          : "text-dark-brown"
                      )}
                    >
                      {swatch.cssVar}
                    </code>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3
                        lang={language}
                        className={
                          language === "bn"
                            ? "font-bengali-serif text-lg font-semibold text-dark-brown"
                            : "font-english-serif text-xl font-semibold text-dark-brown"
                        }
                      >
                        {titleText}
                      </h3>
                      <p
                        lang={language === "bn" ? "en" : "bn"}
                        className={
                          language === "bn"
                            ? "font-english-sans mt-0.5 text-xs tracking-wide text-text-brown/85"
                            : "font-bengali-sans mt-0.5 text-sm text-text-brown/85"
                        }
                      >
                        {secondaryLabel}
                      </p>
                    </div>
                    <p
                      lang={language}
                      className={cn(
                        "mt-3 text-sm text-text-brown",
                        language === "bn"
                          ? "font-bengali-sans leading-[1.65]"
                          : "font-english-sans leading-relaxed"
                      )}
                    >
                      {roleText}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </SectionContainer>

        {/* 3. TYPOGRAPHY SYSTEM — WARM CREAM */}
        <SectionContainer id="typography" surface="cream">
          <ScrollReveal>
            <SectionHeading
              eyebrow={TRANSLATIONS.typography.eyebrow}
              title={TRANSLATIONS.typography.title}
              description={TRANSLATIONS.typography.description}
              surface="light"
              dividerVariant="filigree"
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Bengali Typography Specimen */}
            <OrnamentalBorderFrame tone="gold" className="bg-ivory/90">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-antique-gold/35 pb-3">
                <BilingualText
                  text={TRANSLATIONS.typography.bengaliCardTitle}
                  as="h3"
                  variant="caption"
                  className="text-vermilion"
                />
                <span className="font-english-sans rounded-full border border-antique-gold/45 bg-warm-cream px-2.5 py-0.5 text-[11px] font-medium text-text-brown">
                  {TYPOGRAPHY_CONFIG.bengali.serif.name} +{" "}
                  {TYPOGRAPHY_CONFIG.bengali.sans.name}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <span className="font-english-sans text-[11px] tracking-wider text-text-brown/80 uppercase">
                    Noto Serif Bengali • Heading
                  </span>
                  <BengaliText
                    as="h4"
                    variant="heading"
                    className="mt-1 text-vermilion"
                  >
                    {TRANSLATIONS.typography.bengaliSpecimenHeading.bn}
                  </BengaliText>
                </div>

                <div>
                  <span className="font-english-sans text-[11px] tracking-wider text-text-brown/80 uppercase">
                    Hind Siliguri • Body
                  </span>
                  <BengaliText
                    as="p"
                    variant="body"
                    className="mt-1 text-dark-brown"
                  >
                    {TRANSLATIONS.typography.bengaliSpecimenBody.bn}
                  </BengaliText>
                </div>

                <div className="rounded-xl border border-antique-gold/35 bg-warm-cream/70 p-3.5">
                  <BengaliText
                    as="p"
                    variant="caption"
                    className="text-text-brown"
                  >
                    {t(TRANSLATIONS.typography.conjunctCheckLabel)}
                  </BengaliText>
                </div>
              </div>
            </OrnamentalBorderFrame>

            {/* English Typography Specimen */}
            <OrnamentalBorderFrame tone="gold" className="bg-ivory/90">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-antique-gold/35 pb-3">
                <BilingualText
                  text={TRANSLATIONS.typography.englishCardTitle}
                  as="h3"
                  variant="caption"
                  className="text-vermilion"
                />
                <span className="font-english-sans rounded-full border border-antique-gold/45 bg-warm-cream px-2.5 py-0.5 text-[11px] font-medium text-text-brown">
                  {TYPOGRAPHY_CONFIG.english.serif.name} +{" "}
                  {TYPOGRAPHY_CONFIG.english.sans.name}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <span className="font-english-sans text-[11px] tracking-wider text-text-brown/80 uppercase">
                    Cormorant Garamond • Display &amp; Heading
                  </span>
                  <EnglishText
                    as="h4"
                    variant="heading"
                    className="mt-1 text-vermilion"
                  >
                    {TRANSLATIONS.typography.englishSpecimenHeading.en}
                  </EnglishText>
                  <EnglishText
                    as="p"
                    variant="subheading"
                    italic
                    className="mt-1 text-text-brown"
                  >
                    Promita Ghosh &amp; Souvik Chowdhuri — 25 January 2027
                  </EnglishText>
                </div>

                <div>
                  <span className="font-english-sans text-[11px] tracking-wider text-text-brown/80 uppercase">
                    Inter • Supporting Copy
                  </span>
                  <EnglishText
                    as="p"
                    variant="body"
                    className="mt-1 text-dark-brown"
                  >
                    {TRANSLATIONS.typography.englishSpecimenBody.en}
                  </EnglishText>
                </div>
              </div>
            </OrnamentalBorderFrame>
          </div>
        </SectionContainer>

        {/* 4. CULTURAL ORNAMENTS & MOTIFS — VERMILION RED */}
        <SectionContainer id="ornaments" surface="vermilion" withCorners>
          <ScrollReveal>
            <SectionHeading
              eyebrow={TRANSLATIONS.ornaments.eyebrow}
              title={TRANSLATIONS.ornaments.title}
              description={TRANSLATIONS.ornaments.description}
              surface="dark"
              dividerVariant="lotus"
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-5">
            {motifItems.map((item) => (
              <div
                key={item.id}
                className="js-motif-card flex flex-col items-center justify-between rounded-2xl border border-light-gold/35 bg-deep-red/65 px-3 py-5 text-center backdrop-blur-xs"
              >
                <div className="flex h-24 w-full items-center justify-center">
                  {item.node}
                </div>
                <BilingualText
                  text={item.label}
                  as="span"
                  variant="caption"
                  className="mt-3 text-ivory"
                />
              </div>
            ))}
          </div>

          {/* Garlands & Dividers Panel */}
          <div className="mt-10 rounded-2xl border border-light-gold/35 bg-deep-red/70 p-5 sm:p-8">
            <BilingualText
              text={TRANSLATIONS.ornaments.dividersLabel}
              as="h3"
              variant="caption"
              className="text-center text-light-gold"
            />

            <div className="mt-6 flex flex-col items-center space-y-5">
              <div className="flex flex-col items-center">
                <BilingualText
                  text={TRANSLATIONS.ornaments.motifs.marigold}
                  as="span"
                  variant="caption"
                  className="mb-1 text-ivory/75"
                />
                <MarigoldGarland tone="lightGold" accentTone="ivory" />
              </div>

              <OrnamentalDivider variant="lotus" tone="lightGold" />
              <OrnamentalDivider variant="kalash" tone="lightGold" />
              <OrnamentalDivider variant="filigree" tone="lightGold" />
              <FloralDecoration
                variant="vine"
                tone="lightGold"
                accentTone="ivory"
                size={240}
              />
            </div>
          </div>
        </SectionContainer>

        {/* 5. REUSABLE COMPONENTS, PLACEHOLDERS & DATA READINESS — IVORY */}
        <SectionContainer id="components" surface="ivory">
          <ScrollReveal>
            <SectionHeading
              eyebrow={TRANSLATIONS.components.eyebrow}
              title={TRANSLATIONS.components.title}
              description={TRANSLATIONS.components.description}
              surface="light"
              dividerVariant="kalash"
            />
          </ScrollReveal>

          {/* Wedding Buttons */}
          <div className="mt-10 rounded-2xl border border-antique-gold/45 bg-warm-cream/65 p-5 sm:p-8">
            <BilingualText
              text={TRANSLATIONS.components.buttonsGroupTitle}
              as="h3"
              variant="caption"
              className="text-vermilion"
            />
            <div className="mt-4 flex flex-wrap items-center gap-3 sm:gap-4">
              <WeddingButton variant="primary" size="md">
                {language === "bn" ? "মূল আমন্ত্রণ" : "Primary Action"}
              </WeddingButton>
              <WeddingButton variant="gold" size="md">
                {language === "bn" ? "সোনালি অ্যাকসেন্ট" : "Antique Gold"}
              </WeddingButton>
              <WeddingButton variant="secondary" size="md">
                {language === "bn" ? "গৌণ বোতাম" : "Warm Cream"}
              </WeddingButton>
              <WeddingButton variant="outline" size="md">
                {language === "bn" ? "রেখা বোতাম" : "Outlined Heritage"}
              </WeddingButton>
            </div>
          </div>

          {/* Pending Couple Portrait Placeholders */}
          <div className="mt-10">
            <BilingualText
              text={TRANSLATIONS.components.placeholdersTitle}
              as="h3"
              variant="subheading"
              className="mb-5 text-center text-dark-brown"
            />

            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
              <ScrollReveal variant="image">
                <ImagePlaceholder
                  title={WEDDING_DATA.couple.bride.fullName}
                  subtitle={WEDDING_DATA.couple.bride.roleLabel}
                  statusText={WEDDING_DATA.couple.bride.photoPlaceholder}
                  src={WEDDING_DATA.couple.bride.photoSrc}
                  motif="lotus"
                  aspectRatio="portrait"
                  surface="light"
                />
              </ScrollReveal>

              <ScrollReveal variant="image" delay={0.1}>
                <ImagePlaceholder
                  title={WEDDING_DATA.couple.groom.fullName}
                  subtitle={WEDDING_DATA.couple.groom.roleLabel}
                  statusText={WEDDING_DATA.couple.groom.photoPlaceholder}
                  src={WEDDING_DATA.couple.groom.photoSrc}
                  motif="mangalGhat"
                  aspectRatio="portrait"
                  surface="light"
                />
              </ScrollReveal>
            </div>
          </div>

          {/* Centralized Events & Family Data Readiness (No invented names/dates) */}
          <div className="mt-12">
            <BilingualText
              text={TRANSLATIONS.components.dataStatusTitle}
              as="h3"
              variant="subheading"
              className="mb-5 text-center text-dark-brown"
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {WEDDING_EVENTS.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-2xl border border-antique-gold/45 bg-warm-cream/55 p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <BilingualText
                      text={ev.title}
                      as="h4"
                      variant="subheading"
                      className="text-vermilion"
                    />
                    <span className="font-english-sans shrink-0 rounded-full border border-antique-gold/50 bg-ivory px-2.5 py-0.5 text-[11px] font-medium text-text-brown uppercase">
                      {ev.status}
                    </span>
                  </div>
                  <BilingualText
                    text={ev.date}
                    as="p"
                    variant="body"
                    className="mt-2 font-medium text-dark-brown"
                  />
                  <BilingualText
                    text={ev.time}
                    as="p"
                    variant="caption"
                    className="mt-1 text-text-brown"
                  />
                  <BilingualText
                    text={ev.venue}
                    as="p"
                    variant="caption"
                    className="mt-0.5 text-text-brown"
                  />
                </div>
              ))}

              {FAMILY_DATA.map((family) => (
                <div
                  key={family.id}
                  className="rounded-2xl border border-antique-gold/45 bg-warm-cream/55 p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <BilingualText
                      text={family.surnameTitle}
                      as="h4"
                      variant="subheading"
                      className="text-dark-brown"
                    />
                    <span className="font-english-sans shrink-0 rounded-full border border-antique-gold/50 bg-ivory px-2.5 py-0.5 text-[11px] font-medium text-text-brown uppercase">
                      {family.detailsStatus}
                    </span>
                  </div>
                  <BilingualText
                    text={family.relationNote}
                    as="p"
                    variant="caption"
                    className="mt-1 text-vermilion"
                  />
                  <BilingualText
                    text={family.placeholderMessage}
                    as="p"
                    variant="body"
                    className="mt-2 text-text-brown"
                  />
                </div>
              ))}
            </div>
          </div>
        </SectionContainer>

        {/* 6. SURFACE ALTERNATION RHYTHM — WARM CREAM */}
        <SectionContainer id="surfaces" surface="cream" withCorners>
          <ScrollReveal>
            <SectionHeading
              eyebrow={TRANSLATIONS.surfaces.eyebrow}
              title={TRANSLATIONS.surfaces.title}
              description={TRANSLATIONS.surfaces.description}
              surface="light"
              dividerVariant="filigree"
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-antique-gold/55 bg-ivory p-6 text-dark-brown shadow-xs">
              <BilingualText
                text={TRANSLATIONS.surfaces.sampleCards.ivory.title}
                as="h3"
                variant="subheading"
                className="text-vermilion"
              />
              <BilingualText
                text={TRANSLATIONS.surfaces.sampleCards.ivory.body}
                as="p"
                variant="body"
                className="mt-2 text-text-brown"
              />
            </div>

            <div className="rounded-2xl border border-antique-gold/55 bg-warm-cream p-6 text-dark-brown shadow-xs">
              <BilingualText
                text={TRANSLATIONS.surfaces.sampleCards.cream.title}
                as="h3"
                variant="subheading"
                className="text-vermilion"
              />
              <BilingualText
                text={TRANSLATIONS.surfaces.sampleCards.cream.body}
                as="p"
                variant="body"
                className="mt-2 text-text-brown"
              />
            </div>

            <div className="rounded-2xl border border-light-gold/45 bg-vermilion p-6 text-ivory shadow-xs">
              <BilingualText
                text={TRANSLATIONS.surfaces.sampleCards.vermilion.title}
                as="h3"
                variant="subheading"
                className="text-light-gold"
              />
              <BilingualText
                text={TRANSLATIONS.surfaces.sampleCards.vermilion.body}
                as="p"
                variant="body"
                className="mt-2 text-ivory/90"
              />
            </div>

            <div className="rounded-2xl border border-light-gold/45 bg-deep-red p-6 text-ivory shadow-xs">
              <BilingualText
                text={TRANSLATIONS.surfaces.sampleCards.deepRed.title}
                as="h3"
                variant="subheading"
                className="text-light-gold"
              />
              <BilingualText
                text={TRANSLATIONS.surfaces.sampleCards.deepRed.body}
                as="p"
                variant="body"
                className="mt-2 text-ivory/90"
              />
            </div>
          </div>
        </SectionContainer>
      </main>

      <SiteFooter />
    </div>
  );
}
