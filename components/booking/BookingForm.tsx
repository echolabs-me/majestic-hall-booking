"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import DatePicker from "./DatePicker";
import TimeSlotPicker from "./TimeSlotPicker";
import { supabase } from "@/lib/supabase";
import { toLocalDateString } from "@/lib/timeSlots";

const EVENT_TYPES = [
  "Wedding",
  "Corporate Event",
  "Birthday Party",
  "Gala Dinner",
  "Seminar / Workshop",
  "Exhibition",
  "Other",
] as const;

const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<{
  name: string;
  email: string;
  phone: string;
  eventType: string;
  guests: string;
  date: string;
  timeSlot: string;
}>;

const inputBase =
  "mt-2 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30";

const labelBase = "text-sm font-semibold text-charcoal";

function SectionHeader({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-display text-2xl text-charcoal sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-600" role="alert">
      {message}
    </p>
  );
}

export default function BookingForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [eventType, setEventType] = useState("");
  const [guests, setGuests] = useState("");
  const [date, setDate] = useState<Date | null>(null);
  const [timeSlot, setTimeSlot] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function validate(): Errors {
    const next: Errors = {};
    if (!name.trim()) next.name = "Please enter your full name.";
    if (!email.trim()) next.email = "Please enter your email.";
    else if (!EMAIL_RX.test(email.trim()))
      next.email = "That doesn't look like a valid email address.";
    if (!phone.trim()) next.phone = "Please enter your phone number.";
    if (!eventType) next.eventType = "Please choose an event type.";
    if (!guests) next.guests = "Please enter the number of guests.";
    else {
      const n = Number(guests);
      if (!Number.isFinite(n) || !Number.isInteger(n))
        next.guests = "Guests must be a whole number.";
      else if (n < 1 || n > 300)
        next.guests = "Guests must be between 1 and 300.";
    }
    if (!date) next.date = "Please select a date.";
    if (!timeSlot) next.timeSlot = "Please choose a time slot.";
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError(null);
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const firstInvalid = document.querySelector<HTMLElement>(
        "[aria-invalid='true'], [role='alert']"
      );
      firstInvalid?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setSubmitting(true);
    const payload = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      event_type: eventType,
      guests: Number(guests),
      date: toLocalDateString(date!),
      time_slot: timeSlot!,
      notes: notes.trim() || null,
    };

    const { data, error } = await supabase
      .from("bookings")
      .insert(payload)
      .select("id")
      .single();

    if (error || !data) {
      setSubmitting(false);
      setSubmitError(
        error?.message ??
          "Something went wrong submitting your request. Please try again."
      );
      return;
    }

    router.push(`/book/confirmation?id=${data.id}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-charcoal/10 bg-white shadow-sm"
    >
      <div className="divide-y divide-charcoal/10">
        {/* SECTION 1 — Your Details */}
        <section className="px-7 py-10 sm:px-10">
          <SectionHeader eyebrow="Section 1" title="Your Details" />
          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className={labelBase}>
                Full Name <span className="text-gold">*</span>
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                className={inputBase}
                placeholder="Aisyah Binti Rahman"
              />
              <ErrorText id="name-error" message={errors.name} />
            </div>

            <div>
              <label htmlFor="email" className={labelBase}>
                Email Address <span className="text-gold">*</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={inputBase}
                placeholder="you@example.com"
              />
              <ErrorText id="email-error" message={errors.email} />
            </div>

            <div>
              <label htmlFor="phone" className={labelBase}>
                Phone Number <span className="text-gold">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={inputBase}
                placeholder="+60 12-345 6789"
              />
              <ErrorText id="phone-error" message={errors.phone} />
            </div>
          </div>
        </section>

        {/* SECTION 2 — Event Details */}
        <section className="px-7 py-10 sm:px-10">
          <SectionHeader eyebrow="Section 2" title="Event Details" />
          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="eventType" className={labelBase}>
                Event Type <span className="text-gold">*</span>
              </label>
              <select
                id="eventType"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                aria-invalid={Boolean(errors.eventType)}
                aria-describedby={
                  errors.eventType ? "eventType-error" : undefined
                }
                className={`${inputBase} appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-11`}
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%231A1814' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'/%3e%3c/svg%3e\")",
                }}
              >
                <option value="" disabled>
                  Select an event type
                </option>
                {EVENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              <ErrorText id="eventType-error" message={errors.eventType} />
            </div>

            <div>
              <label htmlFor="guests" className={labelBase}>
                Number of Guests <span className="text-gold">*</span>
              </label>
              <input
                id="guests"
                type="number"
                inputMode="numeric"
                min={1}
                max={300}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                aria-invalid={Boolean(errors.guests)}
                aria-describedby={errors.guests ? "guests-error" : undefined}
                className={inputBase}
                placeholder="120"
              />
              <ErrorText id="guests-error" message={errors.guests} />
            </div>
          </div>
        </section>

        {/* SECTION 3 — Date & Time */}
        <section className="px-7 py-10 sm:px-10">
          <SectionHeader eyebrow="Section 3" title="Select Date & Time" />
          <div className="mt-7 grid gap-8 lg:grid-cols-2 lg:gap-10">
            <DatePicker
              value={date}
              onChange={setDate}
              error={errors.date}
            />
            <TimeSlotPicker
              value={timeSlot}
              onChange={setTimeSlot}
              error={errors.timeSlot}
            />
          </div>
        </section>

        {/* SECTION 4 — Notes */}
        <section className="px-7 py-10 sm:px-10">
          <SectionHeader eyebrow="Section 4" title="Additional Notes" />
          <div className="mt-7">
            <label htmlFor="notes" className={labelBase}>
              Anything we should know?{" "}
              <span className="text-xs font-normal text-charcoal/50">
                (optional)
              </span>
            </label>
            <textarea
              id="notes"
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={`${inputBase} resize-y`}
              placeholder="Special requirements, dietary preferences, accessibility needs, preferred décor, or questions for our events team."
            />
          </div>
        </section>
      </div>

      <div className="border-t border-charcoal/10 bg-cream/40 px-7 py-8 sm:px-10">
        {submitError && (
          <p
            role="alert"
            className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {submitError}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold tracking-wide text-charcoal shadow-lg shadow-charcoal/15 transition hover:bg-gold/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Submitting…" : "Submit Booking Request"}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <p className="mt-3 text-center text-xs text-charcoal/55">
          We&apos;ll confirm your booking within 24 hours by email.
        </p>
      </div>
    </form>
  );
}
