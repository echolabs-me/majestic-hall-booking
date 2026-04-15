# The Majestic Hall — Venue Booking System

A polished, end-to-end venue booking web app for **The Majestic Hall**, a heritage event space in George Town, Penang. Guests can explore the venue, request a date and time slot, and receive instant confirmation. Staff sign in to a private dashboard to triage and action bookings.

Built as a competition entry — every one of the ten requirements is implemented as a first-class feature, not a checkbox.

**Tags:** React · Next.js · Frontend · Fullstack · UI/UX · Responsive Design · Booking System · Dashboard · Forms · Supabase

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with custom design tokens (cream / gold / charcoal palette, Playfair Display + DM Sans)
- **Backend & Database:** Supabase (Postgres + auto-generated REST API via `@supabase/ssr`)
- **Deployment:** Vercel

---

## Features — mapped to competition requirements

| # | Requirement | Implementation |
|---|-------------|----------------|
| 1 | Responsive landing page for the venue | `/` — full-bleed hero, "why choose us" feature grid, gallery, CTA section, footer. Mobile menu collapses into a hamburger drawer below `md`. |
| 2 | Venue details page with key information | `/venue` — photo collage, capacity / hours / address / phone, amenity chips, three-tier pricing guide (weekday / weekend / peak), and a "Book This Venue" CTA. |
| 3 | Booking request form | `/book` — sectioned form (Your Details · Event Details · Date & Time · Notes) with progressive disclosure and a single submit button. |
| 4 | Date and time slot selection | Custom month-paged calendar with past-date disabling, today highlight, and selected-day affordance. Five time-slot options (Morning / Afternoon / Evening / Full Day / Entire Day). |
| 5 | Booking confirmation page | `/book/confirmation?id=<uuid>` — fetches the booking by id from Supabase, displays a success summary with all submitted details, and links to start another booking. Empty-state handled when the id is missing or stale. |
| 6 | Admin login page | `/admin/login` — minimal credentials form with shown demo credentials, redirects to the dashboard on success. |
| 7 | Admin dashboard for booking management | `/admin/dashboard` — fixed sidebar (mobile: collapsing top bar), stat cards (Total / Pending / Approved / Rejected), filter chips, sortable table, and a detail modal. |
| 8 | Booking statuses (pending / approved / rejected) | Status column drives the badge, the stat counters, and the filter chips. Approve / Reject row actions update Supabase and the UI optimistically; a toast confirms each action. |
| 9 | Proper form validation | Required fields, email + phone format checks, guest count bounds, date-must-be-future, slot-required — surfaced inline per field plus a top-of-form error if submission is attempted before validation passes. |
| 10 | Clean, user-friendly experience | Considered typography, generous whitespace, a coherent palette, smooth fade-in transitions, accessible labels (aria-pressed, aria-live, aria-label), responsive at every breakpoint, and helpful empty states throughout. |

---

## Screenshots

_Add competition screenshots here:_

- Landing page (desktop + mobile)
- Venue details
- Booking form with calendar open
- Confirmation page
- Admin dashboard with stats and table
- Detail modal

---

## Setup

### Prerequisites
- Node.js 20+
- A Supabase project (free tier is enough)

### 1. Clone & install

```bash
git clone <your-repo-url>
cd Hall_Venue_Booking_Web_App
npm install
```

### 2. Environment variables

Copy the example file and fill in your Supabase project credentials:

```bash
cp .env.local.example .env.local
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
```

### 3. Database

Run the SQL migrations in `supabase/migrations/` against your Supabase project (via the SQL editor or the Supabase CLI) to create the `bookings` table.

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Demo credentials

| Field | Value |
|-------|-------|
| URL | `/admin/login` |
| Username | `admin` |
| Password | `admin` |

---

## Live demo

`<add-vercel-url-here>`

---

## Project structure

```
app/                 # Next.js App Router routes
  page.tsx           # Landing
  venue/             # Venue details
  book/              # Booking form + confirmation
  admin/             # Login + dashboard
components/          # Shared UI (Navbar, Footer, FadeUp, booking, admin)
lib/                 # Supabase client, time-slot helpers
supabase/migrations/ # SQL schema
public/              # Static assets
```
