"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import FadeUp from "@/components/FadeUp";
import Sidebar from "@/components/admin/Sidebar";
import BookingsTable from "@/components/admin/BookingsTable";
import BookingDetailModal from "@/components/admin/BookingDetailModal";
import Toast, { type ToastState } from "@/components/admin/Toast";
import type {
  AdminBooking,
  BookingStatus,
  StatusFilter,
} from "@/components/admin/types";
import { supabase, type BookingRow } from "@/lib/supabase";
import { resolveTimeSlot } from "@/lib/timeSlots";

const ADMIN_KEY = "majestic_admin";

const TABS: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "approved", label: "Approved" },
  { id: "rejected", label: "Rejected" },
];

function rowToBooking(row: BookingRow): AdminBooking {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    eventType: row.event_type,
    date: row.date,
    timeSlot: resolveTimeSlot(row.time_slot),
    guests: row.guests,
    notes: row.notes ?? undefined,
    status: row.status,
  };
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [detailId, setDetailId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(ADMIN_KEY) !== "true") {
        router.replace("/admin/login");
        return;
      }
    } catch {
      router.replace("/admin/login");
      return;
    }
    setAuthed(true);
  }, [router]);

  useEffect(() => {
    if (!authed) return;
    let cancelled = false;
    (async () => {
      setLoading(true);
      setFetchError(null);
      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .order("created_at", { ascending: false });
      if (cancelled) return;
      if (error) {
        setFetchError(error.message);
        setLoading(false);
        return;
      }
      setBookings((data ?? []).map((row) => rowToBooking(row as BookingRow)));
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [authed]);

  const stats = useMemo(() => {
    const by: Record<BookingStatus, number> = {
      pending: 0,
      approved: 0,
      rejected: 0,
    };
    for (const b of bookings) by[b.status] += 1;
    return { total: bookings.length, ...by };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    if (filter === "all") return bookings;
    return bookings.filter((b) => b.status === filter);
  }, [bookings, filter]);

  const selectedBooking = useMemo(
    () => bookings.find((b) => b.id === detailId) ?? null,
    [bookings, detailId]
  );

  const showToast = useCallback(
    (message: string, variant: "success" | "error" = "success") => {
      setToast({ id: Date.now(), message, variant });
    },
    []
  );

  const updateStatus = useCallback(
    async (id: string, next: BookingStatus) => {
      const booking = bookings.find((b) => b.id === id);
      const who = booking?.name ?? "booking";
      const previous = booking?.status ?? "pending";

      // Optimistic update
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: next } : b))
      );

      const { error } = await supabase
        .from("bookings")
        .update({ status: next })
        .eq("id", id);

      if (error) {
        // Rollback
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: previous } : b))
        );
        showToast(
          `Couldn't update ${who}'s booking: ${error.message}`,
          "error"
        );
        return;
      }

      showToast(
        next === "approved"
          ? `Approved ${who}'s booking.`
          : `Rejected ${who}'s booking.`,
        next === "approved" ? "success" : "error"
      );
    },
    [bookings, showToast]
  );

  const handleApprove = useCallback(
    (id: string) => updateStatus(id, "approved"),
    [updateStatus]
  );
  const handleReject = useCallback(
    (id: string) => updateStatus(id, "rejected"),
    [updateStatus]
  );

  const handleSignOut = useCallback(() => {
    try {
      window.localStorage.removeItem(ADMIN_KEY);
    } catch {
      // non-fatal
    }
    router.push("/");
  }, [router]);

  if (!authed) {
    return <div className="min-h-[100svh] bg-cream" aria-hidden />;
  }

  return (
    <div className="min-h-[100svh] bg-[#F3EDE4] md:flex">
      <Sidebar onSignOut={handleSignOut} />

      <main className="flex-1 px-5 py-8 sm:px-8 md:px-10 md:py-10">
        <FadeUp>
          <header>
            <h1 className="font-display text-3xl text-charcoal sm:text-4xl">
              Booking Management
            </h1>
            <p className="mt-2 text-sm text-charcoal/65 sm:text-base">
              Review and manage all venue booking requests.
            </p>
          </header>
        </FadeUp>

        {/* Stats */}
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FadeUp delay={40}>
            <StatCard label="Total" value={stats.total} accent="charcoal" loading={loading} />
          </FadeUp>
          <FadeUp delay={100}>
            <StatCard label="Pending" value={stats.pending} accent="gold" loading={loading} />
          </FadeUp>
          <FadeUp delay={160}>
            <StatCard label="Approved" value={stats.approved} accent="emerald" loading={loading} />
          </FadeUp>
          <FadeUp delay={220}>
            <StatCard label="Rejected" value={stats.rejected} accent="red" loading={loading} />
          </FadeUp>
        </section>

        {/* Filter tabs */}
        <FadeUp delay={260}>
          <div className="mt-10 flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition
                    ${
                      active
                        ? "border-charcoal bg-charcoal text-cream"
                        : "border-charcoal/15 bg-white text-charcoal/70 hover:border-charcoal/30 hover:text-charcoal"
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </FadeUp>

        {/* Table / loading / error */}
        <FadeUp delay={320} className="mt-6">
          {loading ? (
            <div className="flex items-center justify-center rounded-2xl border border-charcoal/10 bg-white px-6 py-20 text-charcoal/60 shadow-sm">
              <Loader2 className="mr-3 h-5 w-5 animate-spin text-gold" />
              <span className="text-sm">Loading bookings…</span>
            </div>
          ) : fetchError ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-10 text-center text-sm text-red-700">
              Couldn&apos;t load bookings: {fetchError}
            </div>
          ) : (
            <BookingsTable
              bookings={filteredBookings}
              onView={setDetailId}
              onApprove={(id) => {
                handleApprove(id);
                if (detailId === id) setDetailId(null);
              }}
              onReject={(id) => {
                handleReject(id);
                if (detailId === id) setDetailId(null);
              }}
            />
          )}
        </FadeUp>
      </main>

      <BookingDetailModal
        booking={selectedBooking}
        onClose={() => setDetailId(null)}
        onApprove={(id) => {
          handleApprove(id);
          setDetailId(null);
        }}
        onReject={(id) => {
          handleReject(id);
          setDetailId(null);
        }}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
  loading,
}: {
  label: string;
  value: number;
  accent: "charcoal" | "gold" | "emerald" | "red";
  loading?: boolean;
}) {
  const accentClass = {
    charcoal: "text-charcoal",
    gold: "text-gold",
    emerald: "text-emerald-600",
    red: "text-red-600",
  }[accent];

  return (
    <div className="rounded-2xl border border-charcoal/10 bg-white p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-charcoal/55">
        {label}
      </p>
      {loading ? (
        <div className="mt-3 h-10 w-12 animate-pulse rounded bg-charcoal/10" />
      ) : (
        <p className={`mt-3 font-display text-4xl ${accentClass}`}>{value}</p>
      )}
    </div>
  );
}
