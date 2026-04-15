"use client";

import { useEffect } from "react";
import { Check, X } from "lucide-react";
import {
  DATE_FMT_LONG,
  STATUS_STYLES,
  formatBookingId,
  type AdminBooking,
} from "./types";
import { parseLocalDate } from "@/lib/timeSlots";

type Props = {
  booking: AdminBooking | null;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
};

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-charcoal">{value}</dd>
    </div>
  );
}

export default function BookingDetailModal({
  booking,
  onClose,
  onApprove,
  onReject,
}: Props) {
  useEffect(() => {
    if (!booking) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = prev;
    };
  }, [booking, onClose]);

  if (!booking) return null;

  const formattedDate = (() => {
    try {
      return DATE_FMT_LONG.format(parseLocalDate(booking.date));
    } catch {
      return booking.date;
    }
  })();
  const statusStyle = STATUS_STYLES[booking.status];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-detail-title"
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
    >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-charcoal/60 backdrop-blur-sm"
      />
      <div className="relative w-full max-w-lg overflow-hidden rounded-t-3xl bg-cream shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-4 border-b border-charcoal/10 px-7 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Booking {formatBookingId(booking.id)}
            </p>
            <h2
              id="booking-detail-title"
              className="mt-1 font-display text-2xl text-charcoal"
            >
              {booking.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-charcoal/60 transition hover:bg-charcoal/5 hover:text-charcoal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <dl className="grid gap-5 px-7 py-6 sm:grid-cols-2">
          <Field label="Email" value={booking.email} />
          <Field label="Phone" value={booking.phone || "—"} />
          <Field label="Event Type" value={booking.eventType} />
          <Field label="Guests" value={`${booking.guests} guests`} />
          <Field label="Date" value={formattedDate} />
          <Field
            label="Time Slot"
            value={
              booking.timeSlot
                ? `${booking.timeSlot.range} (${booking.timeSlot.label})`
                : "—"
            }
          />
          <div className="sm:col-span-2">
            <Field
              label="Status"
              value={
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${statusStyle.pill}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
                  {statusStyle.label}
                </span>
              }
            />
          </div>
          {booking.notes && (
            <div className="sm:col-span-2">
              <Field
                label="Notes"
                value={
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-charcoal/80">
                    {booking.notes}
                  </p>
                }
              />
            </div>
          )}
        </dl>

        {booking.status === "pending" && (
          <div className="flex flex-col gap-3 border-t border-charcoal/10 bg-[#F3EDE4] px-7 py-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => onReject(booking.id)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-red-300 bg-white px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50"
            >
              <X className="h-4 w-4" strokeWidth={2.5} />
              Reject
            </button>
            <button
              type="button"
              onClick={() => onApprove(booking.id)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <Check className="h-4 w-4" strokeWidth={2.5} />
              Approve
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
