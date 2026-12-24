"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  Crown,
  Flame,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  PALACE_BANQUET_PARALLAX,
  PALACE_HERO_IMAGE,
  PALACE_PARALLAX_CORRIDOR,
} from "@/lib/catalog";
import type { BookingSettings } from "@/lib/types";
import { BanquetsSection } from "./BanquetsSection";
import {
  buildBookingRedirectUrl,
  PmsFallbackModal,
  type BookingParams,
} from "./BookingActionButton";
import { ConciergeForm, type ConciergePrefill } from "./ConciergeForm";
import { DiningSection } from "./DiningSection";
import { GallerySection } from "./GallerySection";
import { Navbar } from "./Navbar";
import { PalaceCrest } from "./PalaceCrest";
import { ParallaxShowcase } from "./ParallaxShowcase";
import { RevealOnScroll } from "./RevealOnScroll";
import { SuitesSection } from "./SuitesSection";

interface ResortExperienceProps {
  initialSettings: BookingSettings;
}

const RITUAL_PARALLAX_CARDS = [
  {
    eyebrow: "01 · Sacred Dawn",
    title: "Mahakal Darshan Concierge",
    description:
      "Chauffeur-driven dawn transfers to Shri Mahakaleshwar Jyotirlinga, curated pre-darshan saffron kahwa hampers, and serene post-aarti courtyard breakfasts.",
    meta: "15 Mins from Temple Corridor",
  },
  {
    eyebrow: "02 · Midday Sanctuary",
    title: "Kaya Kalp Spa & Lotus Pool",
    description:
      "Surrender to traditional Abhyanga therapies, sandalwood wraps, and quiet poolside cabanas shaded by hand-carved sandstone colonnades.",
    meta: "Ayurvedic Pavilion · 8 AM – 9 PM",
  },
  {
    eyebrow: "03 · Twilight Heritage",
    title: "Mashal Ceremony & Strings",
    description:
      "As dusk paints Ujjain in amber, witness brass mashals illuminate the palace water courts accompanied by live classical sitar and flute recitals.",
    meta: "Daily Dusk Ritual · Courtyard",
  },
];

const WEDDING_PARALLAX_CARDS = [
  {
    eyebrow: "Full Palace Buyouts",
    title: "Exclusive Royal Estate",
    description:
      "Reserve all suites, villas, reflecting lawns, and Darbar venues exclusively for your family — transforming The Nabhavilas into your private ancestral palace.",
    meta: "Up to 1,200 Celebration Guests",
  },
  {
    eyebrow: "Culinary Grandeur",
    title: "Bespoke Malwa & Global Feasts",
    description:
      "From authentic silver-thali wedding banquets and pure sattvik ceremonies to multi-station international gala dinners designed by master chefs.",
    meta: "In-House Royal Culinary Brigade",
  },
  {
    eyebrow: "Seamless Execution",
    title: "Dedicated Shaadi Concierge",
    description:
      "White-glove coordination for baraat welcomes, floral mandaps, airport transfers from Indore, and 24×7 hospitality desks for every wedding guest.",
    meta: "End-to-End Hospitality Desk",
  },
];

const GUEST_VOICES = [
  {
    quote:
      "Walking through the lantern-lit sandstone arches after morning darshan felt timeless. The Surya courtyard pool villa and butler service rival India’s finest heritage palaces.",
    author: "Aarav & Meera Kulkarni",
    detail: "Suryavanshi Pool Villa · Mumbai",
  },
  {
    quote:
      "We hosted our daughter’s three-day destination wedding at Swarna Bagh Lawn. Every guest still speaks of the twilight palace backdrop and the silver-thali feast.",
    author: "Pratapgarhia Family",
    detail: "Royal Destination Wedding · New Delhi",
  },
  {
    quote:
      "Quiet luxury in the heart of Ujjain. From our executive boardroom summit to midnight room service on the jharokha terrace, every detail felt effortless.",
    author: "Rajivendra Vardhan",
    detail: "Managing Director · Executive Retreat",
  },
];

export function ResortExperience({ initialSettings }: ResortExperienceProps) {
  const [settings] = useState<BookingSettings>(initialSettings);
  const [heroScrollY, setHeroScrollY] = useState(0);

  // Quick Reservation Hero Bar state
  const [checkIn, setCheckIn] = useState("2027-01-15");
  const [checkOut, setCheckOut] = useState("2027-01-18");
  const [guests, setGuests] = useState("2 Adults");
  const [suiteChoice, setSuiteChoice] = useState("Nabha Maharaja Royal Suite");

  // Concierge Pre-fill + Fallback Modal state
  const [conciergePrefill, setConciergePrefill] =
    useState<ConciergePrefill | null>(null);
  const [prefillVersion, setPrefillVersion] = useState(0);
  const [modalParams, setModalParams] = useState<BookingParams | undefined>(
    undefined
  );
  const [pmsModalOpen, setPmsModalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 1000) {
        setHeroScrollY(window.scrollY);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToConcierge(prefill: ConciergePrefill) {
    setConciergePrefill({ ...prefill });
    setPrefillVersion((prev) => prev + 1);
    const el = document.getElementById("concierge");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleBookNow(customParams?: BookingParams) {
    const params: BookingParams = customParams ?? {
      checkIn,
      checkOut,
      guests,
      suiteName: suiteChoice,
    };

    const redirectUrl = buildBookingRedirectUrl(settings, params);
    if (redirectUrl) {
      window.open(redirectUrl, "_blank", "noopener,noreferrer");
      return;
    }

    setModalParams(params);
    setPmsModalOpen(true);
  }

  return (
    <div id="top" className="min-h-screen bg-ivory text-espresso">
      <Navbar
        bookingLabel={settings.bookingButtonLabel}
        reservationPhone={settings.reservationPhone}
        onBookNowClick={() => handleBookNow()}
      />

      {/* ============================================================
          HERO SECTION — BREATHABLE, UNCLUTTERED ROYAL PALACE COVER
         ============================================================ */}
      <section className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-obsidian pt-28 pb-16 text-ivory lg:pt-36">
        {/* Background Palace Photograph with Subtle Scroll Parallax */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            transform: `translate3d(0, ${Math.min(heroScrollY * 0.22, 140)}px, 0)`,
          }}
        >
          <Image
            src={PALACE_HERO_IMAGE}
            alt="The Nabhavilas Royal Heritage Palace & Resort in Ujjain at twilight"
            fill
            priority
            className="animate-hero-zoom object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/70 via-obsidian/30 to-obsidian/80" />
        </div>

        {/* Hairline Royal Frame Ornament */}
        <div className="pointer-events-none absolute inset-6 hidden border border-gold-light/20 lg:block" />

        {/* Center Hero Typography */}
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 text-center">
          <div className="animate-fade-up inline-flex items-center gap-3 border border-gold-light/40 bg-obsidian/45 px-5 py-1.5 backdrop-blur-sm">
            <span className="h-1 w-1 rounded-full bg-gold-light" />
            <span className="font-display text-[10px] uppercase tracking-[0.34em] text-gold-light sm:text-[11px]">
              Ujjain · Abode of the Heavens
            </span>
            <span className="h-1 w-1 rounded-full bg-gold-light" />
          </div>

          <h1 className="animate-fade-up mt-7 font-serif text-5xl font-normal leading-[1.06] tracking-wide text-ivory sm:text-7xl lg:text-[88px]">
            The Nabhavilas
          </h1>

          <p className="animate-fade-up mt-4 max-w-2xl font-serif text-xl italic text-gold-light/95 sm:text-2xl">
            Where Sacred Ujjain Meets Imperial Palace Grandeur
          </p>

          <p className="animate-fade-up mt-5 max-w-xl text-xs leading-relaxed tracking-wide text-ivory/85 sm:text-sm">
            Sandstone domes, reflecting lotus courts, private plunge pool
            villas, and 24×7 royal hospitality — serene sanctuary fifteen
            minutes from Shri Mahakaleshwar Jyotirlinga.
          </p>

          <div className="animate-fade-up mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#suites"
              className="inline-flex items-center gap-2 border border-gold-light/80 bg-gold/90 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian backdrop-blur-sm transition-colors hover:bg-ivory"
            >
              <span>Explore Suites &amp; Villas</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
            <a
              href="#reservation-bar"
              className="inline-flex items-center gap-2 border border-white/35 bg-obsidian/45 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] text-ivory backdrop-blur-sm transition-colors hover:border-gold-light hover:text-gold-light"
            >
              <span>Check Availability</span>
            </a>
          </div>
        </div>

        {/* Quiet Scroll Indicator leaving the reflecting pool completely visible */}
        <div className="relative z-10 flex justify-center">
          <a
            href="#reservation-bar"
            className="inline-flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-ivory/75 transition-colors hover:text-gold-light"
          >
            <span>Scroll to Begin</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-gold-light" />
          </a>
        </div>
      </section>

      {/* ============================================================
          DEDICATED RESERVATION BAR & GUEST PRIVILEGES (BELOW HERO)
         ============================================================ */}
      <section
        id="reservation-bar"
        className="parallax-backdrop relative border-b border-gold/25 py-12 sm:py-16"
        style={{ backgroundImage: `url('${PALACE_HERO_IMAGE}')` }}
      >
        <div className="pointer-events-none absolute inset-0 bg-ivory/88 backdrop-blur-[2px]" />
        <div className="relative z-10 mx-auto max-w-6xl px-5">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-display text-[10px] uppercase tracking-[0.3em] text-gold">
                Direct Palace Reservations
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-espresso sm:text-3xl">
                Plan Your Stay at The Nabhavilas
              </h2>
            </div>
            <p className="text-xs text-taupe">
              Best Direct Rate · Complimentary Early Check-In Subject to Availability
            </p>
          </div>

          <div className="border border-gold/40 bg-obsidian p-5 text-ivory shadow-[0_24px_65px_rgba(21,18,16,0.16)] sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-2">
                <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-light">
                  <Calendar className="h-3 w-3" />
                  <span>Check-In</span>
                </label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="mt-1.5 w-full border border-white/20 bg-white/5 px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold-light"
                />
              </div>

              <div className="lg:col-span-2">
                <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-light">
                  <Calendar className="h-3 w-3" />
                  <span>Check-Out</span>
                </label>
                <input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="mt-1.5 w-full border border-white/20 bg-white/5 px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold-light"
                />
              </div>

              <div className="lg:col-span-2">
                <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-light">
                  <Users className="h-3 w-3" />
                  <span>Guests</span>
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="mt-1.5 w-full border border-white/20 bg-obsidian px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold-light"
                >
                  <option value="1 Adult">1 Adult</option>
                  <option value="2 Adults">2 Adults</option>
                  <option value="2 Adults, 2 Children">
                    Family (2 Adults, 2 Children)
                  </option>
                  <option value="4 Adults">4 Adults (Villa)</option>
                  <option value="Wedding / Group">Wedding / Group Block</option>
                </select>
              </div>

              <div className="lg:col-span-3">
                <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-light">
                  <Crown className="h-3 w-3" />
                  <span>Preferred Sanctuary</span>
                </label>
                <select
                  value={suiteChoice}
                  onChange={(e) => setSuiteChoice(e.target.value)}
                  className="mt-1.5 w-full border border-white/20 bg-obsidian px-3 py-2.5 text-xs text-ivory outline-none focus:border-gold-light"
                >
                  <option value="Nabha Maharaja Royal Suite">
                    Nabha Maharaja Royal Suite
                  </option>
                  <option value="Suryavanshi Courtyard Pool Villa">
                    Suryavanshi Courtyard Pool Villa
                  </option>
                  <option value="Avantika Heritage Pavilion">
                    Avantika Heritage Pavilion
                  </option>
                  <option value="Malwa Darbar Deluxe Chamber">
                    Malwa Darbar Deluxe Chamber
                  </option>
                </select>
              </div>

              <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
                <button
                  type="button"
                  onClick={() => handleBookNow()}
                  className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 bg-gold px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors hover:bg-ivory"
                >
                  <span>{settings.bookingButtonLabel || "Book Now"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    scrollToConcierge({
                      type: "stay",
                      checkIn,
                      checkOut,
                      guestsCount: guests,
                      preference: suiteChoice,
                    })
                  }
                  className="cursor-pointer border border-white/30 px-4 py-3 text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:border-gold-light hover:text-gold-light"
                >
                  Inquire
                </button>
              </div>
            </div>
          </div>

          {/* 4-Pillar Hospitality Assurance Strip */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Best Direct Tariff",
                sub: "Priority suite upgrades & flexible check-in",
              },
              {
                title: "Mahakal Darshan Desk",
                sub: "Guided temple transfers & dawn kahwa",
              },
              {
                title: "24×7 In-Suite Butler",
                sub: "Round-the-clock silver thali room service",
              },
              {
                title: "Pure Sattvik & Royal",
                sub: "Dedicated Jain & Mahakal prasadam kitchens",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border border-gold/25 bg-white/75 px-4 py-3 backdrop-blur-sm"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-espresso">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs text-taupe">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          HERITAGE & PALACE STORY SECTION
         ============================================================ */}
      <section
        id="palace"
        className="parallax-backdrop relative py-16 sm:py-24"
        style={{ backgroundImage: "url('/images/courtyard-spa.jpg')" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-ivory/88 backdrop-blur-[1px]" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <RevealOnScroll className="relative lg:col-span-6">
              <div className="relative overflow-hidden border border-gold/30 p-3">
                <div className="relative aspect-[4/3] overflow-hidden bg-obsidian">
                  <Image
                    src="/images/courtyard-spa.jpg"
                    alt="Emerald courtyard pool and carved sandstone spa pavilion at The Nabhavilas Ujjain"
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>
              <div className="mt-4 border border-gold/35 bg-obsidian p-6 text-ivory shadow-xl sm:absolute sm:-bottom-8 sm:right-6 sm:mt-0 sm:max-w-xs">
                <p className="font-display text-[10px] uppercase tracking-[0.28em] text-gold-light">
                  Nabha · Vilas
                </p>
                <p className="mt-2 font-serif text-xl italic text-ivory">
                  &ldquo;Abode of the Heavens&rdquo;
                </p>
                <p className="mt-2 text-xs leading-relaxed text-ivory/75">
                  Fourteen acres of Malwa sandstone colonnades, lotus pools,
                  and tranquil royal hospitality in the ancient city of Ujjain.
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll className="lg:col-span-6 lg:pl-8" delayMs={120}>
              <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold">
                The Heritage Chronicle
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-espresso sm:text-5xl">
                A Living Mahal Inspired by Ancient Avantika
              </h2>
              <div className="my-6 h-px w-20 bg-gold" />
              <p className="text-sm leading-relaxed text-taupe sm:text-base">
                Crafted in the regal lineage of India&apos;s iconic heritage
                palaces,{" "}
                <span className="font-medium text-espresso">
                  The Nabhavilas
                </span>{" "}
                brings timeless royal living to Ujjain. Every jharokha arch,
                hand-dressed sandstone pillar, and tranquil reflecting water
                court is designed to evoke quiet reverence and aristocratic
                comfort.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-taupe sm:text-base">
                Whether arriving for sacred darshan at Shri Mahakaleshwar
                Jyotirlinga, celebrating an unforgettable royal destination
                wedding, or retreating with family into our private pool villas,
                every moment unfolds with warmth, discretion, and grace.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="border-l-2 border-gold bg-sandstone/45 p-4">
                  <p className="font-serif text-2xl font-semibold text-espresso">
                    15 Mins
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-taupe">
                    Shri Mahakaleshwar Corridor
                  </p>
                </div>
                <div className="border-l-2 border-gold bg-sandstone/45 p-4">
                  <p className="font-serif text-2xl font-semibold text-espresso">
                    24 × 7
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-taupe">
                    Royal Butler &amp; Room Service
                  </p>
                </div>
                <div className="border-l-2 border-gold bg-sandstone/45 p-4">
                  <p className="font-serif text-2xl font-semibold text-espresso">
                    1,200+
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-taupe">
                    Banquet &amp; Wedding Lawn Guests
                  </p>
                </div>
                <div className="border-l-2 border-gold bg-sandstone/45 p-4">
                  <p className="font-serif text-2xl font-semibold text-espresso">
                    3 Venues
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-taupe">
                    Fine Dining, Salon &amp; In-Suite
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ============================================================
          SUITES & VILLAS SHOWCASE
         ============================================================ */}
      <SuitesSection
        onBookSuite={(suiteName) =>
          handleBookNow({
            checkIn,
            checkOut,
            guests,
            suiteName,
          })
        }
        onInquireSuite={(suiteName) =>
          scrollToConcierge({
            type: "stay",
            checkIn,
            checkOut,
            guestsCount: guests,
            preference: suiteName,
          })
        }
      />

      {/* ============================================================
          PARALLAX SCROLL SHOWCASE 1 (Fixed Corridor, Scrolling Cards)
         ============================================================ */}
      <ParallaxShowcase
        imageUrl={PALACE_PARALLAX_CORRIDOR}
        eyebrow="The Nabhavilas Rhythm"
        heading="Sacred Mornings, Candlelit Courtyards"
        subheading="As you move through the palace, time slows down — from dawn temple transfers to torch-lit classical evenings across our sandstone arcades."
        cards={RITUAL_PARALLAX_CARDS}
        ctaLabel="Curate Your Ujjain Itinerary"
        onCtaClick={() =>
          scrollToConcierge({
            type: "stay",
            preference: "VIP Darshan & Heritage Stay Experience",
          })
        }
      />

      {/* ============================================================
          ROYAL DINING & 24x7 ROOM SERVICE
         ============================================================ */}
      <DiningSection
        onReserveDining={(venueName) =>
          scrollToConcierge({
            type: "dining",
            preference: venueName,
            guestsCount: "4 Guests",
          })
        }
      />

      {/* ============================================================
          PARALLAX SCROLL SHOWCASE 2 (Fixed Royal Mandap, Scrolling Cards)
         ============================================================ */}
      <ParallaxShowcase
        id="banquets"
        imageUrl={PALACE_BANQUET_PARALLAX}
        eyebrow="Destination Weddings & Grand Celebrations"
        heading="Celebrate Eternity Beneath Royal Domes"
        subheading="Host unforgettable royal weddings, sangeet soirées, and milestone celebrations framed by the illuminated sandstone facade of The Nabhavilas."
        cards={WEDDING_PARALLAX_CARDS}
        ctaLabel="Plan a Royal Wedding"
        onCtaClick={() =>
          scrollToConcierge({
            type: "wedding_banquet",
            preference: "Swarna Bagh Lawn + Darbar-e-Nabha Full Palace Wedding",
            guestsCount: "400+ Guests",
          })
        }
        secondaryCtaLabel="Book Guest Block"
        onSecondaryCtaClick={() => handleBookNow()}
      />

      {/* ============================================================
          BANQUET HALLS & CORPORATE SALONS GRID
         ============================================================ */}
      <BanquetsSection
        onRequestEventProposal={(venueName) =>
          scrollToConcierge({
            type: venueName.includes("Mantrana")
              ? "corporate"
              : "wedding_banquet",
            preference: venueName,
            guestsCount: venueName.includes("Mantrana")
              ? "40 Executives"
              : "350 Guests",
          })
        }
      />

      {/* ============================================================
          FILTERABLE PALACE GALLERY + LIGHTBOX
         ============================================================ */}
      <GallerySection />

      {/* ============================================================
          GUEST REFLECTIONS (PARALLAX DARK COURTYARD BACKDROP)
         ============================================================ */}
      <section
        className="parallax-backdrop relative border-y border-gold/25 py-20 text-ivory sm:py-24"
        style={{ backgroundImage: "url('/images/suite-villa.jpg')" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-obsidian/78" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
          <RevealOnScroll className="text-center">
            <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold-light">
              Guest Reflections
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-ivory sm:text-4xl">
              Cherished Memories of The Nabhavilas
            </h2>
          </RevealOnScroll>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {GUEST_VOICES.map((voice, idx) => (
              <RevealOnScroll key={voice.author} delayMs={idx * 100}>
                <blockquote className="flex h-full flex-col justify-between border border-gold-light/25 bg-white/[0.03] p-7">
                  <div>
                    <Quote className="h-6 w-6 text-gold-light/70" />
                    <p className="mt-4 font-serif text-lg italic leading-relaxed text-ivory/90">
                      &ldquo;{voice.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-6 border-t border-white/10 pt-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                      {voice.author}
                    </p>
                    <p className="mt-0.5 text-[11px] text-ivory/60">
                      {voice.detail}
                    </p>
                  </footer>
                </blockquote>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          CONCIERGE & INQUIRY FORM
         ============================================================ */}
      <ConciergeForm
        key={prefillVersion}
        reservationPhone={settings.reservationPhone}
        notificationEmail={settings.notificationEmail}
        prefill={conciergePrefill}
      />

      {/* ============================================================
          ROYAL FOOTER WITH PARALLAX TWILIGHT PALACE & GRIDNEST BRANDING
         ============================================================ */}
      <footer
        className="parallax-backdrop relative border-t border-gold/30 text-ivory"
        style={{ backgroundImage: `url('${PALACE_HERO_IMAGE}')` }}
      >
        <div className="pointer-events-none absolute inset-0 bg-obsidian/86" />
        <div className="relative z-10 mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <PalaceCrest size={42} className="text-gold-light" />
                <div>
                  <p className="font-display text-lg font-semibold tracking-[0.22em] text-ivory">
                    THE NABHAVILAS
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-light">
                    Abode of the Heavens · Ujjain
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-sm text-xs leading-relaxed text-ivory/70">
                An heirloom sandstone palace sanctuary offering bespoke luxury
                suites, 24×7 royal room service, heritage dining, and grand
                wedding celebrations in sacred Ujjain.
              </p>
              <button
                type="button"
                onClick={() => handleBookNow()}
                className="mt-6 inline-flex cursor-pointer items-center gap-2 border border-gold-light/60 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light transition-colors hover:bg-gold hover:text-obsidian"
              >
                <span>{settings.bookingButtonLabel || "Book Now"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                Palace Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-xs text-ivory/75">
                <li>
                  <a href="#palace" className="hover:text-gold-light">
                    The Palace Story
                  </a>
                </li>
                <li>
                  <a href="#suites" className="hover:text-gold-light">
                    Suites &amp; Pool Villas
                  </a>
                </li>
                <li>
                  <a href="#dining" className="hover:text-gold-light">
                    Royal Dining &amp; Room Service
                  </a>
                </li>
                <li>
                  <a href="#banquets" className="hover:text-gold-light">
                    Weddings &amp; Darbar Banquets
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-gold-light">
                    Visual Chronicles
                  </a>
                </li>
                <li>
                  <a href="#concierge" className="hover:text-gold-light">
                    Concierge &amp; Location
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
                Reservations &amp; Governance
              </p>
              <div className="mt-4 space-y-2.5 text-xs text-ivory/75">
                <p>
                  Kshipra Heritage Boulevard, Nanakheda Sector, Ujjain, MP
                  456010
                </p>
                <p>Desk: {settings.reservationPhone}</p>
                <p>Email: {settings.notificationEmail}</p>
              </div>
              <div className="mt-5">
                <a
                  href="/admin"
                  className="inline-flex items-center gap-2 border border-white/15 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-ivory/85 transition-colors hover:border-gold-light hover:text-gold-light"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-light" />
                  <span>Admin Lead &amp; Booking Portal</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[11px] text-ivory/55 sm:flex-row">
            <p>© {new Date().getFullYear()} The Nabhavilas, Ujjain. All rights reserved.</p>
            <p className="inline-flex items-center gap-1.5 tracking-[0.14em] text-ivory/75">
              <Sparkles className="h-3 w-3 text-gold-light" />
              <span>Crafted by</span>
              <span className="font-semibold text-gold-light">
                GridNest Web Solutions
              </span>
            </p>
          </div>
        </div>
      </footer>

      {/* Subtle Floating Concierge Pill */}
      <div className="fixed bottom-4 right-4 z-30 hidden sm:block">
        <button
          type="button"
          onClick={() =>
            scrollToConcierge({
              type: "stay",
              preference: suiteChoice,
            })
          }
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-gold-light/70 bg-obsidian/90 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light shadow-2xl backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-gold hover:text-obsidian"
        >
          <Flame className="h-3.5 w-3.5" />
          <span>Concierge</span>
        </button>
      </div>

      {/* PMS Link Ready Preview Modal (Shown when external PMS URL is not configured yet) */}
      <PmsFallbackModal
        open={pmsModalOpen}
        onClose={() => setPmsModalOpen(false)}
        params={modalParams}
        onProceedToInquiry={() => {
          setPmsModalOpen(false);
          scrollToConcierge({
            type: "stay",
            checkIn: modalParams?.checkIn || checkIn,
            checkOut: modalParams?.checkOut || checkOut,
            guestsCount: modalParams?.guests || guests,
            preference: modalParams?.suiteName || suiteChoice,
          });
        }}
      />
    </div>
  );
}
