"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BedDouble,
  Check,
  Clock,
  Maximize2,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { SUITES_CATALOG } from "@/lib/catalog";
import type { SuiteItem } from "@/lib/types";
import { RevealOnScroll } from "./RevealOnScroll";

interface SuitesSectionProps {
  onBookSuite: (suiteName: string) => void;
  onInquireSuite: (suiteName: string) => void;
}

export function SuitesSection({
  onBookSuite,
  onInquireSuite,
}: SuitesSectionProps) {
  const [selectedSuite, setSelectedSuite] = useState<SuiteItem | null>(null);

  return (
    <section
      id="suites"
      className="parallax-backdrop relative border-t border-gold/25 py-16 sm:py-24"
      style={{ backgroundImage: "url('/images/suite-maharaja.jpg')" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-sandstone/86 backdrop-blur-[1px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold">
              Sanctuaries of Royalty
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-espresso sm:text-5xl">
              Signature Suites &amp; Pool Villas
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
              Hand-carved sandstone chambers, bespoke four-poster teak beds,
              and 24×7 palace butler service tailored for sacred Ujjain
              pilgrimages and unhurried royal escapes.
            </p>
          </div>
          <div className="flex items-center gap-2 border border-gold/30 bg-ivory px-4 py-2.5 text-xs uppercase tracking-[0.18em] text-espresso">
            <Clock className="h-4 w-4 text-gold" />
            <span>24×7 Royal In-Suite Room Service</span>
          </div>
        </RevealOnScroll>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {SUITES_CATALOG.map((suite, index) => (
            <RevealOnScroll key={suite.id} delayMs={index * 100}>
              <article className="group flex h-full flex-col overflow-hidden border border-gold/25 bg-ivory shadow-[0_20px_50px_rgba(38,31,27,0.05)] transition-all duration-500 hover:border-gold/60 hover:shadow-[0_24px_60px_rgba(38,31,27,0.1)]">
                <div className="relative aspect-[16/10] overflow-hidden bg-obsidian">
                  <Image
                    src={suite.image}
                    alt={suite.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
                  <span className="absolute left-5 top-5 border border-gold-light/50 bg-obsidian/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm">
                    {suite.category}
                  </span>
                  <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-ivory">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-gold-light">
                        Starting From
                      </p>
                      <p className="font-serif text-2xl font-medium">
                        {suite.tariffStarting}
                        <span className="font-sans text-xs font-normal text-ivory/75">
                          {" "}
                          / night + taxes
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedSuite(suite)}
                      className="inline-flex cursor-pointer items-center gap-1.5 border border-white/30 bg-obsidian/60 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-ivory backdrop-blur-sm transition-colors hover:border-gold-light hover:text-gold-light"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>Suite Details</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-serif text-3xl font-medium text-espresso">
                      {suite.name}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">
                      {suite.tagline}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-4 border-y border-gold/20 py-3 text-xs text-taupe">
                      <span className="inline-flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5 text-gold" />
                        {suite.areaSqFt}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-gold" />
                        {suite.occupancy}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <BedDouble className="h-3.5 w-3.5 text-gold" />
                        {suite.view}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-taupe">
                      {suite.description}
                    </p>

                    <p className="mt-3 flex items-start gap-2 bg-sandstone/70 p-3 text-xs text-espresso/85">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{suite.roomServiceNote}</span>
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => onBookSuite(suite.name)}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 bg-espresso px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-obsidian"
                    >
                      <span>Book Now</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onInquireSuite(suite.name)}
                      className="inline-flex cursor-pointer items-center justify-center border border-espresso/25 px-5 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:border-gold hover:text-gold"
                    >
                      Request Stay Quote
                    </button>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Interactive Suite Detail Modal */}
      {selectedSuite && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-gold/30 bg-ivory shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedSuite(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center bg-obsidian/75 text-ivory transition-colors hover:bg-gold hover:text-obsidian"
              aria-label="Close suite preview"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-obsidian">
              <Image
                src={selectedSuite.image}
                alt={selectedSuite.name}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-7 sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-gold">
                    {selectedSuite.category}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-medium text-espresso sm:text-4xl">
                    {selectedSuite.name}
                  </h3>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">
                    Tariff Starting
                  </p>
                  <p className="font-serif text-3xl font-semibold text-espresso">
                    {selectedSuite.tariffStarting}
                    <span className="font-sans text-xs font-normal text-taupe">
                      {" "}
                      / night
                    </span>
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-taupe">
                {selectedSuite.description}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {selectedSuite.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 border border-gold/20 bg-sandstone/50 p-3 text-xs text-espresso"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedSuite.name;
                    setSelectedSuite(null);
                    onBookSuite(name);
                  }}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 bg-espresso px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-gold hover:text-obsidian"
                >
                  <span>Proceed to Book Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const name = selectedSuite.name;
                    setSelectedSuite(null);
                    onInquireSuite(name);
                  }}
                  className="inline-flex cursor-pointer items-center justify-center border border-espresso/30 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-espresso transition-colors hover:border-gold hover:text-gold"
                >
                  Concierge Inquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
