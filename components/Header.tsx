"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { nav, site } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream shadow-[0_1px_0_0_var(--color-line)] transition-all duration-500">
      {/* Announcement bar */}
      <div
        className={`overflow-hidden bg-ink transition-all duration-500 ${
          scrolled ? "max-h-0" : "max-h-24"
        }`}
      >
        <div className="container-site flex items-center justify-center gap-3 py-3.5 text-center">
          <span aria-hidden className="hidden h-1.5 w-1.5 rotate-45 bg-gold sm:block" />
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-cream/85 sm:text-xs">
            We are now fully booked for Christmas &amp; New Year , {" "}
            <Link
              href={site.bookingUrl}
              className="text-gold underline-offset-4 hover:underline"
            >
              book your 2027 stay
            </Link>
          </p>
          <span aria-hidden className="hidden h-1.5 w-1.5 rotate-45 bg-gold sm:block" />
        </div>
      </div>

      <div className="container-site flex h-28 items-center justify-between gap-4 py-3 md:h-36">
        <Link
          href="/"
          aria-label="Kings' House, home"
          className="relative flex shrink-0 items-center"
        >
          <Image
            src="/images/site/logo-teal.png"
            alt="Kings' House, Isle of Man"
            width={120}
            height={90}
            priority
            className="h-20 w-auto md:h-28"
          />
        </Link>

        <div className="flex items-center gap-3">
          <a
            href={site.phone.landline.href}
            className="hidden items-center gap-2 text-[0.8125rem] font-medium tracking-[0.08em] text-ink transition-colors hover:text-teal md:inline-flex"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
            </svg>
            {site.phone.landline.label}
          </a>
          <Link
            href={site.bookingUrl}
            className="hidden bg-ink px-6 py-3 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:bg-ink-soft sm:inline-flex"
          >
            Book now
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-[7px] text-ink lg:hidden"
          >
            <span
              aria-hidden
              className={`h-px w-6 bg-current transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              aria-hidden
              className={`h-px w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
            />
            <span
              aria-hidden
              className={`h-px w-6 bg-current transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Gold menu bar */}
      <nav aria-label="Primary" className="hidden bg-gold lg:block">
        <ul className="container-site flex items-center justify-center gap-8 xl:gap-12">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`group relative block py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:text-ink-soft ${
                  isActive(item.href) ? "font-semibold" : ""
                }`}
              >
                {item.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 bottom-2 h-px origin-left bg-ink transition-transform duration-500 ${
                    isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex flex-col bg-cream lg:hidden"
          >
            <div className="container-site flex h-28 items-center justify-between md:h-36">
              <Image
                src="/images/site/logo-teal.png"
                alt="Kings' House, Isle of Man"
                width={120}
                height={90}
                className="h-20 w-auto"
              />
            </div>
            <nav aria-label="Mobile" className="container-site flex flex-1 flex-col overflow-y-auto pb-10 pt-6">
              <ul className="flex flex-col divide-y divide-line">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      className={`flex items-center justify-between py-4 font-display text-3xl ${
                        isActive(item.href) ? "text-teal" : "text-ink"
                      }`}
                    >
                      {item.label}
                      <span aria-hidden className="text-lg text-gold-deep">→</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
                className="mt-10"
              >
                <Link
                  href={site.bookingUrl}
                  onClick={close}
                  className="flex w-full items-center justify-center bg-ink px-7 py-4 text-sm font-medium uppercase tracking-[0.18em] text-cream"
                >
                  Book now
                </Link>
                <div className="mt-6 space-y-1 text-sm text-muted">
                  <p>
                    <a href={site.phone.mobile.href} className="text-ink underline-offset-4 hover:underline">
                      {site.phone.mobile.label}
                    </a>
                  </p>
                  <p>
                    <a href={`mailto:${site.email}`} className="text-ink underline-offset-4 hover:underline">
                      {site.email}
                    </a>
                  </p>
                  <p>{site.address.lines.join(", ")}</p>
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
