import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import BookingForm from "@/components/booking/BookingForm";
import FadeUp from "@/components/FadeUp";
import Footer from "@/components/Footer";

export default function BookPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pt-10 pb-12 sm:pt-14">
        <FadeUp>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-charcoal/70 transition hover:bg-charcoal/5 hover:text-charcoal"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </FadeUp>

        <div className="mt-10 max-w-2xl">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Booking Request
            </p>
          </FadeUp>
          <FadeUp delay={80}>
            <h1 className="mt-3 font-display text-5xl leading-tight text-charcoal sm:text-6xl">
              Reserve Your Date
            </h1>
          </FadeUp>
          <FadeUp delay={160}>
            <p className="mt-5 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              Fill in your details and we&apos;ll confirm your booking within
              24 hours.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24">
        <FadeUp delay={100}>
          <BookingForm />
        </FadeUp>
      </section>

      <Footer />
    </>
  );
}
