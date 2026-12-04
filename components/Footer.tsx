import Link from "next/link";
import Image from "next/image";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-ink text-cream/85">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <Image
            src="/images/site/logo.png"
            alt="Kings' House, Isle of Man"
            width={132}
            height={99}
            className="h-20 w-auto md:h-28"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/65">
            A historic Georgian guest house on Queens Promenade, Douglas, warm
            hospitality, sea views and a celebrated breakfast since {site.founded}.
          </p>
          <div className="mt-5 flex gap-4">
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kings' House on Instagram"
              className="flex h-10 w-10 items-center justify-center border border-cream/25 text-cream/80 transition-colors hover:border-gold hover:text-gold"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kings' House on Facebook"
              className="flex h-10 w-10 items-center justify-center border border-cream/25 text-cream/80 transition-colors hover:border-gold hover:text-gold"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5H16.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.6v7h3.3Z" />
              </svg>
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-lg text-cream">Explore</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-cream/70 transition-colors hover:text-gold">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-lg text-cream">Contact</h2>
          <address className="mt-4 space-y-2.5 text-sm not-italic text-cream/70">
            <p>{site.hosts}</p>
            <p>
              <a href={site.phone.mobile.href} className="transition-colors hover:text-gold">
                M {site.phone.mobile.label}
              </a>
              <br />
              <a href={site.phone.landline.href} className="transition-colors hover:text-gold">
                T {site.phone.landline.label}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-gold">
                {site.email}
              </a>
            </p>
            <p>{site.address.lines.join(", ")}</p>
          </address>
        </div>

        <div>
          <h2 className="font-display text-lg text-cream">Your stay</h2>
          <p className="mt-4 text-sm text-cream/70">
            Check-in {site.checkIn.toLowerCase()} · Check-out {site.checkOut.toLowerCase()}
          </p>
          <p className="mt-2 text-sm text-cream/70">
            14 en-suite rooms · Sea &amp; garden views · Pet-friendly studio
          </p>
          <Link
            href={site.bookingUrl}
            className="mt-6 inline-flex items-center bg-gold px-6 py-3 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-soft"
          >
            Book your stay
          </Link>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/50 sm:flex-row">
          <p>© 2026 Kings&rsquo; House, Douglas, Isle of Man. All rights reserved.</p>
          <p>
            Bookings:{" "}
            <Link
              href={site.bookingUrl}
              className="text-cream/70 underline-offset-4 hover:text-gold hover:underline"
            >
              kingshouse.im/book
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
