"use client";

import { Check, Eye, X } from "lucide-react";
import {
  DATE_FMT,
  STATUS_STYLES,
  formatBookingId,
  type AdminBooking,
} from "./types";
import { parseLocalDate } from "@/lib/timeSlots";

type Props = {
  bookings: AdminBooking[];
  onView: (id: string) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
};

export default function BookingsTable({
  bookings,
  onView,
  onApprove,
  onReject,
}: Props) {
  if (bookings.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-charcoal/20 bg-white px-6 py-16 text-center">
        <p className="text-sm text-charcoal/60">
          No bookings match this filter yet.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-charcoal/10 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead>
            <tr className="border-b border-charcoal/10 bg-[#F3EDE4] text-xs font-semibold uppercase tracking-wider text-charcoal/60">
              <th className="px-5 py-4">ID</th>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Event Type</th>
              <th className="px-5 py-4">Date</th>
              <th className="px-5 py-4">Guests</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal/10">
            {bookings.map((b) => {
              const dateFormatted = (() => {
                try {
                  return DATE_FMT.format(parseLocalDate(b.date));
                } catch {
                  return b.date;
                }
              })();
              const statusStyle = STATUS_STYLES[b.status];

              return (
                <tr
                  key={b.id}
                  className="transition hover:bg-cream/60"
                >
                  <td className="px-5 py-4 font-mono text-xs text-charcoal/60">
                    {formatBookingId(b.id)}
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-charcoal">{b.name}</p>
                    <p className="text-xs text-charcoal/55">{b.email}</p>
                  </td>
                  <td className="px-5 py-4 text-charcoal/80">{b.eventType}</td>
                  <td className="px-5 py-4">
                    <p className="text-charcoal">{dateFormatted}</p>
                    <p className="text-xs text-charcoal/55">
                      {b.timeSlot?.label ?? "—"}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-charcoal/80">{b.guests}</td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider ${statusStyle.pill}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
                      />
                      {statusStyle.label}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1.5">
                      {b.status === "pending" && (
                        <>
                          <button
                            type="button"
                            onClick={() => onApprove(b.id)}
                            aria-label={`Approve ${b.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 transition hover:bg-emerald-100"
                          >
                            <Check className="h-4 w-4" strokeWidth={2.5} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onReject(b.id)}
                            aria-label={`Reject ${b.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 transition hover:bg-red-100"
                          >
                            <X className="h-4 w-4" strokeWidth={2.5} />
                          </button>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => onView(b.id)}
                        aria-label={`View details for ${b.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-charcoal/15 bg-white text-charcoal/70 transition hover:border-charcoal/30 hover:text-charcoal"
                      >
                        <Eye className="h-4 w-4" strokeWidth={2} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
