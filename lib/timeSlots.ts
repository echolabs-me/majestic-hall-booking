export type TimeSlot = {
  id: string;
  range: string;
  label: string;
};

export const TIME_SLOTS: TimeSlot[] = [
  { id: "morning", range: "9:00 AM – 12:00 PM", label: "Morning" },
  { id: "afternoon", range: "1:00 PM – 5:00 PM", label: "Afternoon" },
  { id: "evening", range: "6:00 PM – 11:00 PM", label: "Evening" },
  { id: "full-day", range: "9:00 AM – 5:00 PM", label: "Full Day" },
  { id: "entire-day", range: "9:00 AM – 11:00 PM", label: "Entire Day" },
];

export function resolveTimeSlot(id: string | null | undefined): TimeSlot | null {
  if (!id) return null;
  return TIME_SLOTS.find((s) => s.id === id) ?? null;
}

export function toLocalDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseLocalDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d);
}
