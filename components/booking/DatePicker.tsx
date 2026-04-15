"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";

type Props = {
  value: Date | null;
  onChange: (date: Date) => void;
  error?: string;
};

const WEEKDAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKDAY_LONG = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const MONTH_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatMonthYear(d: Date) {
  return `${MONTH_LONG[d.getMonth()]} ${d.getFullYear()}`;
}

function formatLongDate(d: Date) {
  return `${WEEKDAY_LONG[d.getDay()]} ${d.getDate()} ${MONTH_LONG[d.getMonth()]} ${d.getFullYear()}`;
}

function stripTime(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function DatePicker({ value, onChange, error }: Props) {
  const today = useMemo(() => stripTime(new Date()), []);
  const [view, setView] = useState<Date>(() =>
    value ? new Date(value.getFullYear(), value.getMonth(), 1) : new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const cells = useMemo(() => {
    const year = view.getFullYear();
    const month = view.getMonth();
    const firstDayOffset = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<Date | null> = [];
    for (let i = 0; i < firstDayOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [view]);

  function shiftMonth(delta: number) {
    setView((v) => new Date(v.getFullYear(), v.getMonth() + delta, 1));
  }

  const canGoPrev =
    view.getFullYear() > today.getFullYear() ||
    (view.getFullYear() === today.getFullYear() && view.getMonth() > today.getMonth());

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
        Selected Date
      </p>
      <p className="mt-1 font-display text-2xl text-charcoal">
        {value ? formatLongDate(value) : "No date chosen yet"}
      </p>

      <div className="mt-5 rounded-2xl border border-charcoal/10 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => shiftMonth(-1)}
            disabled={!canGoPrev}
            aria-label="Previous month"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-charcoal/70 transition hover:bg-charcoal/5 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <p className="font-display text-lg text-charcoal" aria-live="polite">
            {formatMonthYear(view)}
          </p>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            aria-label="Next month"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-charcoal/70 transition hover:bg-charcoal/5"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wider text-charcoal/40">
          {WEEKDAY_LABELS.map((w) => (
            <div key={w} className="py-1">
              {w}
            </div>
          ))}
        </div>

        <div className="mt-1 grid grid-cols-7 gap-1">
          {cells.map((cell, i) => {
            if (!cell) {
              return <div key={`empty-${i}`} aria-hidden />;
            }
            const isPast = cell < today;
            const isToday = sameDay(cell, today);
            const isSelected = value ? sameDay(cell, value) : false;

            return (
              <button
                key={cell.toISOString()}
                type="button"
                disabled={isPast}
                onClick={() => onChange(cell)}
                aria-pressed={isSelected}
                aria-label={formatLongDate(cell)}
                className={`relative aspect-square rounded-lg text-sm font-medium transition
                  ${isPast ? "cursor-not-allowed text-charcoal/25" : "text-charcoal hover:bg-gold/10"}
                  ${isSelected ? "!bg-gold !text-charcoal shadow-sm" : ""}
                  ${isToday && !isSelected ? "ring-1 ring-inset ring-charcoal/30" : ""}
                `}
              >
                {cell.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
