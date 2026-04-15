"use client";

import { TIME_SLOTS } from "@/lib/timeSlots";
export { TIME_SLOTS } from "@/lib/timeSlots";
export type { TimeSlot } from "@/lib/timeSlots";

type Props = {
  value: string | null;
  onChange: (id: string) => void;
  error?: string;
};

export default function TimeSlotPicker({ value, onChange, error }: Props) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        Time Slot
      </p>
      <p className="mt-1 font-display text-2xl text-charcoal">
        Choose your window
      </p>

      <fieldset
        className="mt-5 space-y-3"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "timeslot-error" : undefined}
      >
        <legend className="sr-only">Select a time slot</legend>
        {TIME_SLOTS.map((slot) => {
          const selected = value === slot.id;
          return (
            <label
              key={slot.id}
              className={`flex cursor-pointer items-center gap-4 rounded-xl border px-5 py-4 transition
                ${
                  selected
                    ? "border-gold bg-gold/10 shadow-sm"
                    : "border-charcoal/15 bg-white hover:border-charcoal/30"
                }`}
            >
              <input
                type="radio"
                name="timeSlot"
                value={slot.id}
                checked={selected}
                onChange={() => onChange(slot.id)}
                className="sr-only"
              />
              <span
                aria-hidden
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition
                  ${selected ? "border-gold" : "border-charcoal/30"}`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    selected ? "bg-gold" : "bg-transparent"
                  }`}
                />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-charcoal">
                  {slot.range}
                </span>
                <span className="block text-xs text-charcoal/60">
                  {slot.label}
                </span>
              </span>
            </label>
          );
        })}
      </fieldset>

      {error && (
        <p id="timeslot-error" className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
