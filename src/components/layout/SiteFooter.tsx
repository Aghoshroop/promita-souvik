"use client";

import React from "react";
import { TRANSLATIONS } from "@/data/translations";
import { WEDDING_DATA } from "@/data/wedding";
import { BilingualText } from "@/components/typography/BilingualText";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";
import { LotusMotif } from "@/components/decorative/SacredMotifs";

export function SiteFooter() {
  return (
    <footer className="relative overflow-x-clip border-t border-light-gold/30 bg-deep-red px-4 py-12 text-center text-ivory sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <LotusMotif tone="lightGold" accentTone="ivory" size={56} />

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
          text={TRANSLATIONS.footer.copyright}
          as="p"
          variant="body"
          className="text-ivory"
        />

        <BilingualText
          text={TRANSLATIONS.footer.note}
          as="p"
          variant="caption"
          className="mt-2 text-ivory/75"
        />
      </div>
    </footer>
  );
}
