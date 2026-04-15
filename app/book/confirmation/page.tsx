"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { CheckCircle2, CalendarX } from "lucide-react";
import FadeUp from "@/components/FadeUp";
import Footer from "@/components/Footer";
import { supabase, type BookingRow } from "@/lib/supabase";
import { parseLocalDate, resolveTimeSlot } from "@/lib/timeSlots";

const DATE_FMT = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

type LoadState =
  | { status: "loading" }
  | { status: "empty" }
  | { status: "ready"; booking: BookingRow };

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-3.5">
      <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">
        {label}
      </dt>
      <dd className="text-sm font-medium text-charcoal sm:text-right">
        {value}
      </dd>
    </div>
  );
}

export default function BookingConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-hidden />}>
      <ConfirmationView />
    </Suspense>
  );
}

function ConfirmationView() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [state, setState] = useState<LoadState>({ status: "loading" });

  useEffect(() => {
    if (!id) {
      setState({ status: "empty" });
      return;
    }
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .eq("id", id)
        .maybeSingle();
      if (cancelled) return;
      if (error || !data) {
        setState({ status: "empty" });
        return;
      }
      setState({ status: "ready", booking: data as BookingRow });
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <>
      <section className="mx-auto max-w-[600px] px-6 pt-16 pb-20 sm:pt-24">
        {state.status === "loading" && (
          <div className="min-h-[60vh]" aria-hidden />
        )}

        {state.status === "empty" && <EmptyState />}

        {state.status === "ready" && (
          <ConfirmedView booking={state.booking} />
        )}
      </section>

      <Footer />
    </>
  );
}

function ConfirmedView({ booking }: { booking: BookingRow }) {
  const formattedDate = (() => {
    try {
      return DATE_FMT.format(parseLocalDate(booking.date));
    } catch {
      return booking.date;
    }
  })();
  const slot = resolveTimeSlot(booking.time_slot);

  return (
    <>
      <FadeUp>
        <div className="flex justify-center">
          <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 ring-8 ring-emerald-50">
            <CheckCircle2 className="h-10 w-10" strokeWidth={2} />
          </span>
        </div>
      </FadeUp>

      <FadeUp delay={100}>
        <h1 className="mt-8 text-center font-display text-4xl leading-tight text-charcoal sm:text-5xl">
          Booking Request Submitted!
        </h1>
      </FadeUp>

      <FadeUp delay={180}>
        <p className="mt-5 text-center text-base leading-relaxed text-charcoal/75">
          Thank you,{" "}
          <span className="font-semibold text-charcoal">{booking.name}</span>.
          Your booking request has been received. We&apos;ll review it and get
          back to you at{" "}
          <span className="font-semibold text-charcoal">{booking.email}</span>{" "}
          within 24 hours.
        </p>
      </FadeUp>

      <FadeUp delay={260}>
        <dl className="mt-10 divide-y divide-charcoal/10 rounded-2xl bg-[#F3EDE4] px-6 py-2 sm:px-8">
          <Row label="Event Type" value={booking.event_type} />
          <Row label="Date" value={formattedDate} />
          <Row
            label="Time Slot"
            value={
              slot ? (
                <span>
                  {slot.range}{" "}
                  <span className="text-charcoal/55">({slot.label})</span>
                </span>
              ) : (
                booking.time_slot || "—"
              )
            }
          />
          <Row label="Guests" value={`${booking.guests} guests`} />
          <Row
            label="Status"
            value={
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-800">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Pending Review
              </span>
            }
          />
        </dl>
      </FadeUp>

      <FadeUp delay={340}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-charcoal shadow-lg shadow-charcoal/15 transition hover:bg-gold/90"
          >
            Back to Home
          </Link>
          <Link
            href="/book"
            className="inline-flex items-center justify-center rounded-full border border-charcoal/25 px-7 py-3.5 text-sm font-semibold tracking-wide text-charcoal transition hover:border-charcoal hover:bg-charcoal/5"
          >
            Make Another Booking
          </Link>
        </div>
      </FadeUp>
    </>
  );
}

function EmptyState() {
  return (
    <FadeUp>
      <div className="rounded-2xl border border-charcoal/10 bg-white p-10 text-center shadow-sm">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-charcoal/5 text-charcoal/60">
          <CalendarX className="h-8 w-8" strokeWidth={1.5} />
        </span>
        <h1 className="mt-6 font-display text-3xl text-charcoal sm:text-4xl">
          No booking to show
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
          We couldn&apos;t find that booking. Start a new request and
          we&apos;ll see you on the other side.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/book"
            className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-charcoal shadow-lg shadow-charcoal/15 transition hover:bg-gold/90"
          >
            Start a Booking
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-charcoal/25 px-7 py-3.5 text-sm font-semibold tracking-wide text-charcoal transition hover:border-charcoal hover:bg-charcoal/5"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </FadeUp>
  );
}
