import Image from "next/image";
import Link from "next/link";
import {
  CalendarClock,
  Columns3,
  Landmark,
  UsersRound,
  ArrowRight,
} from "lucide-react";
import FadeUp from "@/components/FadeUp";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80";

const FEATURES = [
  {
    icon: Columns3,
    title: "Versatile Spaces",
    body: "50 to 300 guests across adaptable layouts — intimate ceremonies to grand receptions.",
  },
  {
    icon: Landmark,
    title: "Heritage Charm",
    body: "Colonial architecture, original timber beams, and hand-tiled floors tell a century-old story.",
  },
  {
    icon: UsersRound,
    title: "Dedicated Team",
    body: "Setup, coordination, and teardown handled — so you can be fully present on the day.",
  },
  {
    icon: CalendarClock,
    title: "Flexible Scheduling",
    body: "Morning, afternoon, and evening slots. Weekday and weekend availability year-round.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden">
        <Image
          src={HERO_IMAGE}
          alt="The Majestic Hall interior — candlelit heritage ballroom"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/55 to-charcoal/85" />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center text-cream">
          <FadeUp>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-charcoal/30 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-gold backdrop-blur">
              George Town&apos;s Premier Venue
            </span>
          </FadeUp>

          <FadeUp delay={120}>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
              Where Moments Become Memories
            </h1>
          </FadeUp>

          <FadeUp delay={220}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
              A meticulously restored heritage hall in the heart of UNESCO-listed
              George Town. Host weddings, receptions, and cultural gatherings in
              a space that honours Penang&apos;s storied past.
            </p>
          </FadeUp>

          <FadeUp delay={320}>
            <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/book"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold tracking-wide text-charcoal shadow-lg shadow-charcoal/30 transition hover:bg-gold/90 hover:shadow-xl"
              >
                Book Your Event
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/venue"
                className="inline-flex items-center justify-center rounded-full border border-cream/60 px-7 py-3.5 text-sm font-semibold tracking-wide text-cream transition hover:border-cream hover:bg-cream/10"
              >
                Explore Venue
              </Link>
            </div>
          </FadeUp>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-cream/60 md:block">
          Scroll
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#F3EDE4] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Why Choose Us
            </p>
          </FadeUp>
          <FadeUp delay={80}>
            <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-charcoal sm:text-5xl">
              Everything You Need, Under One Roof
            </h2>
          </FadeUp>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <FadeUp key={feature.title} delay={idx * 90}>
                  <article className="group h-full rounded-2xl border border-charcoal/10 bg-cream p-7 transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-charcoal/5">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-cream">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-5 font-display text-xl text-charcoal">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                      {feature.body}
                    </p>
                  </article>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <FadeUp>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                  Our Space
                </p>
              </FadeUp>
              <FadeUp delay={80}>
                <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight text-charcoal sm:text-5xl">
                  Take a Peek Inside
                </h2>
              </FadeUp>
            </div>
            <FadeUp delay={160}>
              <Link
                href="/venue"
                className="group inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-charcoal hover:text-gold"
              >
                View Full Details
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </FadeUp>
          </div>

          <FadeUp delay={200} className="mt-12">
            <Gallery />
          </FadeUp>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="relative overflow-hidden bg-charcoal py-24">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(184,134,11,0.18),transparent_60%)]"
        />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 text-center text-cream">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Ready to Celebrate?
            </p>
          </FadeUp>
          <FadeUp delay={80}>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl md:text-6xl">
              Your Perfect Event Starts Here
            </h2>
          </FadeUp>
          <FadeUp delay={160}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/75">
              Share a few details and our events team will be in touch within 24
              hours with availability, pricing, and next steps.
            </p>
          </FadeUp>
          <FadeUp delay={240}>
            <Link
              href="/book"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold tracking-wide text-charcoal shadow-lg shadow-black/30 transition hover:bg-gold/90"
            >
              Request a Booking
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </>
  );
}
