"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Clock, Sparkles, UtensilsCrossed } from "lucide-react";
import { DINING_CATALOG } from "@/lib/catalog";
import { RevealOnScroll } from "./RevealOnScroll";

interface DiningSectionProps {
  onReserveDining: (venueName: string) => void;
}

export function DiningSection({ onReserveDining }: DiningSectionProps) {
  const [activeId, setActiveId] = useState(DINING_CATALOG[0].id);
  const current =
    DINING_CATALOG.find((item) => item.id === activeId) || DINING_CATALOG[0];

  return (
    <section
      id="dining"
      className="parallax-backdrop relative py-16 sm:py-24"
      style={{ backgroundImage: "url('/images/dining-royal.jpg')" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-ivory/88 backdrop-blur-[1px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <RevealOnScroll className="mx-auto max-w-3xl text-center">
          <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold">
            Culinary Heritage &amp; 24×7 Room Service
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal text-espresso sm:text-5xl">
            Royal Dining &amp; In-Suite Gastronomy
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
            From candlelit Malwa silver thalis by the reflecting court to
            pre-dawn Bhasma Aarti kahwa hampers served right inside your suite.
          </p>
        </RevealOnScroll>

        {/* Venue Selector Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {DINING_CATALOG.map((venue) => {
            const active = venue.id === current.id;
            return (
              <button
                key={venue.id}
                type="button"
                onClick={() => setActiveId(venue.id)}
                className={`cursor-pointer border px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 ${
                  active
                    ? "border-espresso bg-espresso text-ivory shadow-md"
                    : "border-gold/30 bg-sandstone/50 text-espresso hover:border-gold hover:bg-sandstone"
                }`}
              >
                {venue.name.split("—")[0].trim()}
              </button>
            );
          })}
        </div>

        {/* Editorial Split Showcase */}
        <div className="mt-10 grid items-stretch gap-8 border border-gold/25 bg-sandstone/35 lg:grid-cols-12">
          <div className="relative min-h-[320px] overflow-hidden bg-obsidian lg:col-span-7">
            <Image
              key={current.image}
              src={current.image}
              alt={current.name}
              fill
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-ivory">
              <span className="border border-gold-light/50 bg-obsidian/75 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm">
                {current.cuisine}
              </span>
              <span className="text-xs text-ivory/85">{current.dressCode}</span>
            </div>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-gold">
                <UtensilsCrossed className="h-3.5 w-3.5" />
                <span>Palace Culinary Experience</span>
              </div>
              <h3 className="mt-2 font-serif text-3xl font-medium text-espresso">
                {current.name}
              </h3>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-taupe">
                {current.subtitle}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-espresso/85">
                {current.description}
              </p>

              <div className="mt-5 flex items-start gap-2 border-y border-gold/25 py-3 text-xs text-taupe">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <span>{current.timings}</span>
              </div>

              <div className="mt-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">
                  Chef&apos;s Signature Highlights
                </p>
                <ul className="mt-3 space-y-2">
                  {current.signatureDishes.map((dish) => (
                    <li
                      key={dish}
                      className="flex items-center gap-2 text-xs text-espresso"
                    >
                      <Sparkles className="h-3 w-3 shrink-0 text-gold" />
                      <span>{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onReserveDining(current.name)}
                className="w-full cursor-pointer bg-espresso px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-gold hover:text-obsidian"
              >
                Reserve Table / In-Suite Dining
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
