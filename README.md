# The Nabhavilas — Ujjain

Luxury heritage palace & resort showcase and concierge platform for **The Nabhavilas, Ujjain** (*Abode of the Heavens*), crafted by **GridNest Web Solutions**.

## Key Features
- **Editorial Palace Showcase:** Full-screen twilight hero, floating reservation & guest privileges strip, signature suites & pool villas, royal dining & 24×7 room service, destination wedding & Darbar banquets, and filterable palace gallery with lightbox.
- **Fixed-Background Parallax Sections:** Architectural backdrops layered cleanly across light and dark editorial bands.
- **Concierge & Lead Capture:** Multi-purpose inquiry workflow (`stay`, `wedding_banquet`, `dining`, `corporate`, `general`) backed by `/api/inquiries`.
- **Executive Admin Portal (`/admin`):** 1-click Demo Admin access + credential login, leads inbox with CSV export, email alert audit preview, and live **Book Now** PMS Booking Engine URL control (`/api/settings`).
- **MongoDB-Ready Architecture:** Works out of the box on a zero-setup local JSON store (`data/nabhavilas-store.json`), with schema blueprints (`src/lib/mongo-schema.ts`) and `.env.example` ready for MongoDB Atlas & Phase-2 PulseChat WhatsApp API.

## Local Development
```bash
npm install
npm run dev
```

## Render / Production Deployment
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm run start`
- **Health Check Path:** `/api/health`
- **Environment Variables:** See `.env.example`
