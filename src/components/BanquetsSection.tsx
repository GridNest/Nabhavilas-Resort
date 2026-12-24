"use client";

import React from "react";
import Image from "next/image";
import { Crown, Maximize2, Users } from "lucide-react";
import { BANQUET_CATALOG } from "@/lib/catalog";
import { RevealOnScroll } from "./RevealOnScroll";

interface BanquetsSectionProps {
  onRequestEventProposal: (venueName: string) => void;
}

export function BanquetsSection({
  onRequestEventProposal,
}: BanquetsSectionProps) {
  return (
    <section
      className="parallax-backdrop relative py-16 sm:py-24"
      style={{ backgroundImage: "url('/images/suite-villa.jpg')" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-sandstone/86 backdrop-blur-[1px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold">
              Royal Banquets &amp; Corporate Salons
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-espresso sm:text-5xl">
              Venues Crafted for Grand Gatherings
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-taupe">
            Dedicated wedding planners, royal baraat hospitality, bespoke
            florals, and full palace buyout packages tailored for multi-day
            celebrations in Ujjain.
          </p>
        </RevealOnScroll>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {BANQUET_CATALOG.map((venue, index) => (
            <RevealOnScroll key={venue.id} delayMs={index * 110}>
              <article className="flex h-full flex-col overflow-hidden border border-gold/25 bg-ivory transition-all duration-500 hover:border-gold/60 hover:shadow-xl">
                <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                  <Image
                    src={venue.image}
                    alt={venue.name}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 border border-gold-light/50 bg-obsidian/75 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
                    <Users className="h-3 w-3" />
                    {venue.capacityBanquet}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-espresso">
                      {venue.name}
                    </h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-gold">
                      {venue.subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 border-y border-gold/20 py-2.5 text-xs text-taupe">
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 className="h-3.5 w-3.5 text-gold" />
                        {venue.areaSqFt}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Crown className="h-3.5 w-3.5 text-gold" />
                        Theatre: {venue.capacityTheatre}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-taupe">
                      {venue.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs text-espresso/85">
                      {venue.idealFor.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestEventProposal(venue.name)}
                    className="mt-6 w-full cursor-pointer border border-espresso bg-espresso px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:border-gold hover:text-obsidian"
                  >
                    Request Banquet Proposal
                  </button>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
