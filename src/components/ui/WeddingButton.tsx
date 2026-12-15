"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

type ButtonVariant = "primary" | "secondary" | "outline" | "gold";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type WeddingButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-vermilion text-ivory border border-antique-gold/60 hover:bg-secondary-red active:bg-deep-red shadow-sm",
  secondary:
    "bg-warm-cream text-dark-brown border border-antique-gold/60 hover:bg-ivory active:bg-warm-cream",
  outline:
    "bg-transparent text-vermilion border border-vermilion/55 hover:bg-vermilion/8 active:bg-vermilion/15",
  gold:
    "bg-antique-gold text-dark-brown border border-light-gold hover:bg-light-gold active:bg-antique-gold shadow-sm",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-xs sm:text-sm",
  md: "min-h-[44px] px-5 py-2.5 text-sm sm:text-base",
  lg: "min-h-[48px] px-7 py-3 text-base sm:text-[1.0625rem]",
};

/**
 * Touch-friendly ceremonial CTA button styled with Bengali wedding colors & gold borders.
 */
export function WeddingButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: WeddingButtonProps) {
  const { language } = useLanguage();

  const sharedClasses = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 select-none",
    language === "bn"
      ? "font-bengali-sans leading-[1.4]"
      : "font-english-sans tracking-[0.02em]",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={sharedClasses} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      type={buttonProps.type ?? "button"}
      className={sharedClasses}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
