import { createBrowserClient } from "@supabase/ssr";

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export type BookingRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  event_type: string;
  guests: number;
  date: string; // YYYY-MM-DD
  time_slot: string;
  notes: string | null;
  status: "pending" | "approved" | "rejected";
  created_at: string;
};
