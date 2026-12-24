"use client";

import React from "react";
import { RevealOnScroll } from "./RevealOnScroll";

export interface ParallaxCard {
  eyebrow: string;
  title: string;
  description: string;
  meta: string;
}

interface ParallaxShowcaseProps {
  id?: string;
  imageUrl: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  cards: ParallaxCard[];
  ctaLabel?: string;
  onCtaClick?: () => void;
  secondaryCtaLabel?: string;
  onSecondaryCtaClick?: () => void;
}

export function ParallaxShowcase({
  id,
  imageUrl,
  eyebrow,
  heading,
  subheading,
  cards,
  ctaLabel,
  onCtaClick,
  secondaryCtaLabel,
  onSecondaryCtaClick,
}: ParallaxShowcaseProps) {
  return (
    <section
      id={id}
      className="parallax-backdrop relative overflow-hidden py-24 sm:py-32"
      style={{ backgroundImage: `url('${imageUrl}')` }}
    >
      {/* Warm royal obsidian gradient veil for legibility while showcasing architecture */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/65 to-obsidian/85" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-light/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-light/60 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold-light">
            {eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-4xl font-normal leading-tight text-ivory sm:text-5xl lg:text-6xl">
            {heading}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-ivory/80 sm:text-base">
            {subheading}
          </p>
        </RevealOnScroll>

        {/* Scrolling architectural glass cards gliding over fixed background */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((card, idx) => (
            <RevealOnScroll key={card.title} delayMs={idx * 120}>
              <article className="group flex h-full flex-col justify-between border border-gold-light/30 bg-obsidian/65 p-7 text-ivory backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-light/70 hover:bg-obsidian/80">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-light">
                    {card.eyebrow}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-ivory sm:text-[26px]">
                    {card.title}
                  </h3>
                  <div className="my-4 h-px w-12 bg-gold-light/50 transition-all duration-500 group-hover:w-20" />
                  <p className="text-sm leading-relaxed text-ivory/80">
                    {card.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 text-[11px] uppercase tracking-[0.2em] text-gold-light/90">
                  {card.meta}
                </p>
              </article>
            </RevealOnScroll>
          ))}
        </div>

        {(ctaLabel || secondaryCtaLabel) && (
          <RevealOnScroll className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {ctaLabel && onCtaClick && (
              <button
                type="button"
                onClick={onCtaClick}
                className="cursor-pointer border border-gold-light bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-obsidian transition-colors hover:bg-ivory"
              >
                {ctaLabel}
              </button>
            )}
            {secondaryCtaLabel && onSecondaryCtaClick && (
              <button
                type="button"
                onClick={onSecondaryCtaClick}
                className="cursor-pointer border border-ivory/40 bg-obsidian/50 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.22em] text-ivory backdrop-blur-sm transition-colors hover:border-gold-light hover:text-gold-light"
              >
                {secondaryCtaLabel}
              </button>
            )}
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
}
