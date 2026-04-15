export type BookingStatus = "pending" | "approved" | "rejected";

export type AdminBooking = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  eventType: string;
  date: string; // ISO
  timeSlot: { id: string; label: string; range: string } | null;
  guests: number;
  notes?: string;
  status: BookingStatus;
};

export type StatusFilter = "all" | BookingStatus;

export const STATUS_STYLES: Record<
  BookingStatus,
  { pill: string; dot: string; label: string }
> = {
  pending: {
    pill: "border-amber-300 bg-amber-100 text-amber-800",
    dot: "bg-amber-500",
    label: "Pending",
  },
  approved: {
    pill: "border-emerald-300 bg-emerald-100 text-emerald-800",
    dot: "bg-emerald-500",
    label: "Approved",
  },
  rejected: {
    pill: "border-red-300 bg-red-100 text-red-700",
    dot: "bg-red-500",
    label: "Rejected",
  },
};

export const DATE_FMT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export const DATE_FMT_LONG = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatBookingId(id: string): string {
  // Short, branded display for UUIDs; leave legacy demo IDs untouched.
  if (id.startsWith("MH-")) return id;
  return `MH-${id.slice(0, 8).toUpperCase()}`;
}
