"use client";

import React, { useEffect, useState } from "react";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { PalaceCrest } from "./PalaceCrest";

interface NavbarProps {
  bookingLabel: string;
  reservationPhone: string;
  onBookNowClick: () => void;
}

const NAV_LINKS = [
  { label: "Palace", href: "#palace" },
  { label: "Suites", href: "#suites" },
  { label: "Dining", href: "#dining" },
  { label: "Banquets", href: "#banquets" },
  { label: "Gallery", href: "#gallery" },
  { label: "Concierge", href: "#concierge" },
];

export function Navbar({
  bookingLabel,
  reservationPhone,
  onBookNowClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 transition-all duration-500">
      {/* Subtle heritage location utility strip — folds cleanly on scroll */}
      <div
        className={`hidden border-b transition-all duration-300 lg:block ${
          scrolled
            ? "h-0 overflow-hidden border-transparent opacity-0"
            : "h-9 border-white/15 bg-obsidian/55 text-ivory/85 backdrop-blur-md opacity-100"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 text-[11px] tracking-[0.18em] uppercase">
          <span>
            Ujjain, Madhya Pradesh · 15 Mins from Shri Mahakaleshwar Jyotirlinga
          </span>
          <div className="flex items-center gap-6">
            <a
              href={`tel:${reservationPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-light"
            >
              <Phone className="h-3 w-3 text-gold-light" />
              <span>Reservations: {reservationPhone}</span>
            </a>
            <a
              href="/admin"
              className="inline-flex items-center gap-1.5 text-ivory/75 transition-colors hover:text-gold-light"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-gold-light" />
              <span>Admin Overview</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/25 bg-ivory/95 text-espresso shadow-[0_10px_35px_rgba(21,18,16,0.08)] backdrop-blur-md"
            : "bg-gradient-to-b from-obsidian/80 via-obsidian/45 to-transparent text-ivory"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-3.5 lg:px-8">
          <a href="#top" className="group flex shrink-0 items-center gap-3">
            <PalaceCrest
              size={40}
              className={`transition-colors duration-300 ${
                scrolled
                  ? "text-gold group-hover:text-espresso"
                  : "text-gold-light group-hover:text-white"
              }`}
            />
            <div>
              <p className="font-display text-base font-semibold tracking-[0.22em] sm:text-lg">
                THE NABHAVILAS
              </p>
              <p
                className={`text-[10px] uppercase tracking-[0.34em] ${
                  scrolled ? "text-taupe" : "text-ivory/75"
                }`}
              >
                Palace &amp; Resort · Ujjain
              </p>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden items-center gap-6 xl:gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-[11px] font-medium uppercase tracking-[0.2em] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${
                  scrolled
                    ? "text-espresso/85 hover:text-gold"
                    : "text-ivory/90 hover:text-gold-light"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onBookNowClick}
              className={`cursor-pointer border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] transition-all duration-300 ${
                scrolled
                  ? "border-gold bg-espresso text-ivory hover:bg-gold hover:text-obsidian"
                  : "border-gold-light/80 bg-gold/90 text-obsidian hover:bg-ivory hover:text-obsidian"
              }`}
            >
              {bookingLabel || "Book Now"}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-current/20 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="border-t border-gold/25 bg-obsidian/95 px-6 py-6 text-ivory backdrop-blur-lg lg:hidden">
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 pb-3 text-xs uppercase tracking-[0.22em] text-ivory/90 transition-colors hover:text-gold-light"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 pt-2 text-xs uppercase tracking-[0.2em] text-gold-light"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Admin Lead Overview</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
