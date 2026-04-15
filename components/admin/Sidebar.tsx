"use client";

import { Calendar, LogOut } from "lucide-react";

type Props = {
  onSignOut: () => void;
};

export default function Sidebar({ onSignOut }: Props) {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:h-screen md:w-[260px] md:shrink-0 md:flex-col md:sticky md:top-0 bg-charcoal text-cream">
        <div className="px-7 py-8">
          <p className="font-display text-2xl tracking-wide">MajesticHall</p>
          <p className="mt-1 text-xs uppercase tracking-[0.25em] text-gold">
            Admin
          </p>
        </div>

        <nav className="flex-1 px-4">
          <a
            href="#"
            aria-current="page"
            className="flex items-center gap-3 rounded-xl bg-cream/10 px-4 py-3 text-sm font-semibold text-cream"
          >
            <Calendar className="h-4 w-4 text-gold" strokeWidth={2} />
            Bookings
          </a>
        </nav>

        <div className="border-t border-cream/10 p-4">
          <button
            type="button"
            onClick={onSignOut}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-cream/75 transition hover:bg-cream/5 hover:text-cream"
          >
            <LogOut className="h-4 w-4" strokeWidth={2} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="md:hidden sticky top-0 z-30 flex items-center justify-between bg-charcoal px-5 py-4 text-cream">
        <div>
          <p className="font-display text-lg tracking-wide">MajesticHall</p>
          <p className="text-[10px] uppercase tracking-[0.25em] text-gold">
            Admin
          </p>
        </div>
        <button
          type="button"
          onClick={onSignOut}
          className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-4 py-1.5 text-xs font-medium text-cream/85 transition hover:border-cream/50"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </>
  );
}
