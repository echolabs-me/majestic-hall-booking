import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  LayoutGrid,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import FadeUp from "@/components/FadeUp";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";

const KEY_INFO = [
  { icon: Users, label: "Capacity", value: "50 – 300 guests" },
  { icon: LayoutGrid, label: "Total Area", value: "4,200 sq ft" },
  { icon: Clock, label: "Operating Hours", value: "9:00 AM – 11:00 PM" },
  {
    icon: MapPin,
    label: "Address",
    value: "128 Jalan Penang, George Town, 10000 Penang",
  },
  { icon: Phone, label: "Phone", value: "+60 4-261 8888" },
  { icon: Mail, label: "Email", value: "events@majestichall.my" },
];

const AMENITIES = [
  "Grand Ballroom",
  "Bridal Suite",
  "Outdoor Garden",
  "In-house Catering",
  "AV Equipment",
  "Valet Parking",
  "Air Conditioning",
  "Stage & Dance Floor",
];

const PRICING = [
  { tier: "Weekday (Mon–Thu)", price: "RM 3,500" },
  { tier: "Weekend (Fri–Sun)", price: "RM 5,500" },
  { tier: "Peak Season", price: "RM 7,000" },
];

export default function VenuePage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 pt-10 pb-16 sm:pt-14">
        <FadeUp>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-charcoal/70 transition hover:bg-charcoal/5 hover:text-charcoal"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </FadeUp>

        <div className="mt-10 max-w-3xl">
          <FadeUp>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Venue Details
            </p>
          </FadeUp>
          <FadeUp delay={80}>
            <h1 className="mt-3 font-display text-5xl leading-tight text-charcoal sm:text-6xl">
              The Majestic Hall
            </h1>
          </FadeUp>
          <FadeUp delay={160}>
            <p className="mt-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">
              A stunning heritage venue nestled in the heart of George Town,
              Penang. With soaring ceilings, colonial-era charm, and modern
              amenities, The Majestic Hall is the perfect canvas for weddings,
              galas, corporate events, and private celebrations.
            </p>
          </FadeUp>
        </div>

        <FadeUp delay={220} className="mt-12">
          <Gallery />
        </FadeUp>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-12 lg:grid-cols-3 lg:gap-10">
          {/* LEFT: Key Info + Amenities */}
          <div className="lg:col-span-2">
            <FadeUp>
              <h2 className="font-display text-3xl text-charcoal sm:text-4xl">
                Key Information
              </h2>
            </FadeUp>

            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {KEY_INFO.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <FadeUp key={item.label} delay={idx * 60}>
                    <li className="flex items-start gap-4">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold/10 text-gold">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-charcoal">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-charcoal/70">
                          {item.value}
                        </p>
                      </div>
                    </li>
                  </FadeUp>
                );
              })}
            </ul>

            <FadeUp className="mt-14">
              <h2 className="font-display text-3xl text-charcoal sm:text-4xl">
                Amenities
              </h2>
            </FadeUp>
            <FadeUp delay={100}>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {AMENITIES.map((amenity) => (
                  <li
                    key={amenity}
                    className="rounded-full border border-charcoal/15 bg-cream px-4 py-2 text-sm text-charcoal/80"
                  >
                    {amenity}
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>

          {/* RIGHT: Pricing */}
          <aside className="lg:col-span-1">
            <FadeUp delay={120}>
              <div className="lg:sticky lg:top-24">
                <div className="rounded-2xl border border-charcoal/10 bg-cream p-7 shadow-sm">
                  <h2 className="font-display text-2xl text-charcoal">
                    Pricing Guide
                  </h2>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">
                    Starting From
                  </p>

                  <table className="mt-6 w-full text-sm">
                    <thead>
                      <tr className="text-left text-xs font-semibold uppercase tracking-wider text-charcoal/50">
                        <th className="pb-3 font-semibold">Package</th>
                        <th className="pb-3 text-right font-semibold">
                          Starting From
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-charcoal/10">
                      {PRICING.map((row) => (
                        <tr key={row.tier}>
                          <td className="py-3.5 text-charcoal/80">
                            {row.tier}
                          </td>
                          <td className="py-3.5 text-right font-semibold text-charcoal">
                            {row.price}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <p className="mt-5 text-xs leading-relaxed text-charcoal/55">
                    Prices may vary based on event requirements and add-ons.
                  </p>
                </div>

                <Link
                  href="/book"
                  className="group mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-semibold tracking-wide text-charcoal shadow-lg shadow-charcoal/15 transition hover:bg-gold/90 hover:shadow-xl"
                >
                  Book This Venue
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </FadeUp>
          </aside>
        </div>
      </section>

      <Footer />
    </>
  );
}
