import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/70">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <Link
              href="/"
              className="font-display text-2xl tracking-wide text-cream"
            >
              The Majestic Hall
            </Link>
            <p className="mt-3 text-sm leading-relaxed">
              A heritage venue in the heart of George Town, Penang —
              honouring tradition, hosting tomorrow.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Visit
            </h3>
            <address className="mt-3 text-sm not-italic leading-relaxed">
              24 Lebuh Leith<br />
              10200 George Town<br />
              Penang, Malaysia
            </address>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/venue" className="hover:text-gold">
                  The Venue
                </Link>
              </li>
              <li>
                <Link href="/book" className="hover:text-gold">
                  Reserve
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-6 text-xs text-cream/50">
          © {new Date().getFullYear()} The Majestic Hall. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
