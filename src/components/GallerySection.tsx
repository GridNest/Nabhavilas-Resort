"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_CATALOG } from "@/lib/catalog";
import type { GalleryItem } from "@/lib/types";
import { RevealOnScroll } from "./RevealOnScroll";

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Palace & Architecture",
  "Suites & Villas",
  "Dining & Culinary",
  "Weddings & Banquets",
  "Pool & Wellness",
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryItem["category"]
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === "All"
      ? GALLERY_CATALOG
      : GALLERY_CATALOG.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, filtered.length]);

  const activePhoto =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="parallax-backdrop relative py-16 sm:py-24"
      style={{ backgroundImage: "url('/images/courtyard-spa.jpg')" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-ivory/88 backdrop-blur-[1px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <RevealOnScroll className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold">
              Visual Chronicles
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-espresso sm:text-5xl">
              Glimpses of The Nabhavilas
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer border px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? "border-espresso bg-espresso text-ivory"
                      : "border-gold/30 bg-sandstone/40 text-espresso hover:border-gold"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, idx) => (
            <RevealOnScroll
              key={item.id}
              delayMs={idx * 70}
              className={idx === 0 && selectedCategory === "All" ? "sm:col-span-2" : ""}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative block w-full cursor-pointer overflow-hidden border border-gold/25 bg-obsidian text-left"
              >
                <div
                  className={
                    idx === 0 && selectedCategory === "All"
                      ? "relative aspect-[16/9]"
                      : "relative aspect-[4/3]"
                  }
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />

                <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/30 bg-obsidian/60 text-ivory opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute bottom-0 left-0 right-0 p-5 text-ivory">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-gold-light">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-medium sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-xs text-ivory/75">
                    {item.caption}
                  </p>
                </div>
              </button>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
            aria-label="Close gallery viewer"
          >
            <X className="h-5 w-5" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + filtered.length) % filtered.length
                  )
                }
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/25 bg-obsidian/60 text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
                aria-label="Previous photo"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % filtered.length
                  )
                }
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center border border-white/25 bg-obsidian/60 text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
                aria-label="Next photo"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div className="max-w-5xl">
            <Image
              src={activePhoto.image}
              alt={activePhoto.title}
              width={1440}
              height={900}
              className="max-h-[78vh] w-auto border border-gold-light/30 object-contain shadow-2xl"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-ivory">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-gold-light">
                  {activePhoto.category}
                </p>
                <h4 className="font-serif text-2xl">{activePhoto.title}</h4>
                <p className="text-xs text-ivory/75">{activePhoto.caption}</p>
              </div>
              <span className="text-xs tracking-[0.2em] text-ivory/60">
                {(lightboxIndex ?? 0) + 1} / {filtered.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
