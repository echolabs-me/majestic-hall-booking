"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { Shield } from "lucide-react";
import FadeUp from "@/components/FadeUp";

const ADMIN_KEY = "majestic_admin";
const DEMO_USER = "admin";
const DEMO_PASS = "admin";

export default function AdminLoginPage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(ADMIN_KEY) === "true") {
        router.replace("/admin/dashboard");
        return;
      }
    } catch {
      // localStorage unavailable — proceed with login form
    }
    setChecking(false);
  }, [router]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!username.trim() || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setSubmitting(true);
    if (username.trim() === DEMO_USER && password === DEMO_PASS) {
      try {
        window.localStorage.setItem(ADMIN_KEY, "true");
      } catch {
        // non-fatal
      }
      router.push("/admin/dashboard");
      return;
    }

    setSubmitting(false);
    setError("Invalid credentials. Try again.");
  }

  if (checking) {
    return <div className="min-h-[100svh] bg-[#F3EDE4]" aria-hidden />;
  }

  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-[#F3EDE4] px-6 py-16">
      <FadeUp>
        <div className="w-full max-w-[420px] rounded-2xl border border-charcoal/10 bg-cream p-8 shadow-lg shadow-charcoal/5 sm:p-10">
          <div className="flex justify-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold ring-8 ring-gold/5">
              <Shield className="h-7 w-7" strokeWidth={1.75} />
            </span>
          </div>

          <h1 className="mt-6 text-center font-display text-3xl text-charcoal">
            Admin Login
          </h1>
          <p className="mt-2 text-center text-sm text-charcoal/65">
            Sign in to manage bookings
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="username"
                className="text-sm font-semibold text-charcoal"
              >
                Username
              </label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-2 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                placeholder="admin"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="text-sm font-semibold text-charcoal"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-3 text-sm text-charcoal transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-gold px-6 py-3.5 text-sm font-semibold tracking-wide text-charcoal shadow-lg shadow-charcoal/10 transition hover:bg-gold/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-charcoal/50">
            Demo credentials: <span className="font-mono text-charcoal/75">admin / admin</span>
          </p>
        </div>
      </FadeUp>
    </div>
  );
}
