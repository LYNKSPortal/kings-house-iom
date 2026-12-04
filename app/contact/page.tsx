import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact, Enquiries, Directions & FAQs",
  description:
    "Contact Kings' House, Queens Promenade, Douglas, Isle of Man, call +44 (0)1624 620829 or email bookings@kingshouse.im. Directions, check-in times and FAQs.",
  alternates: { canonical: "/contact" },
};

const faqs = [
  {
    q: "How do I find Kings' House from the airport?",
    a: [
      "By car: follow the A5 towards Douglas and then follow signs for the Promenade. Kings' House is approximately 10.5 miles / 17 km (about 22 minutes) from the airport.",
      "By bus: routes 1, 1A, 2, 2A, 11, 11A, 12 and 12A run directly to Douglas. For Queens Promenade, get off at the Derby Castle stop, just a short walk from the guest house.",
    ],
  },
  {
    q: "How do I find Kings' House from the Sea Terminal?",
    a: [
      "Kings' House is about 1.7 miles / 2.8 km, approximately a 30-minute walk, from the Sea Terminal in Douglas. Head north along Loch Promenade keeping the sea to your right, and you'll find us towards the end of Queens Promenade on the left-hand side.",
      "Alternatively, take a bus towards the north end of the Promenade, the nearest stop is Derby Castle, a short walk away.",
    ],
  },
  {
    q: "How far is the TT Grandstand and the race track?",
    a: [
      "The TT Grandstand is 0.8 miles / 1.4 km away, approximately a 20-minute walk.",
    ],
  },
  {
    q: "Where can I find a restaurant nearby?",
    a: [
      "The Queen's Pub is right next door, and Douglas town centre with its restaurants and cafés is within easy walking distance. See visitisleofman.com for a full list of recommendations.",
    ],
  },
  {
    q: "What are the check-in and check-out times?",
    a: ["Check-in from 2:00 pm · check-out until 11:00 am."],
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Give us a ring or send a message"
        image="/images/site/lounge.jpg"
        imageAlt="The sea-view lounge at Kings' House, Douglas"
      />

      <section className="py-[var(--spacing-section)]">
        <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          {/* Details */}
          <Reveal>
            <p className="eyebrow">Get in touch</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
              We&rsquo;d love to hear from you
            </h2>
            <p className="mt-5 leading-relaxed">
              Enquiring about pricing, current offers or arrangements we can
              help with? Give us a call or send a message through the form.
            </p>

            <dl className="mt-10 space-y-8">
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-teal">
                  Give us a ring or drop a message
                </dt>
                <dd className="mt-3 space-y-1.5 text-lg">
                  <p>
                    <a href={site.phone.mobile.href} className="text-ink underline-offset-4 transition-colors hover:text-teal hover:underline">
                      M {site.phone.mobile.label}
                    </a>
                  </p>
                  <p>
                    <a href={site.phone.landline.href} className="text-ink underline-offset-4 transition-colors hover:text-teal hover:underline">
                      T {site.phone.landline.label}
                    </a>
                  </p>
                  <p>
                    <a href={`mailto:${site.email}`} className="text-ink underline-offset-4 transition-colors hover:text-teal hover:underline">
                      {site.email}
                    </a>
                  </p>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-teal">Location</dt>
                <dd className="mt-3 text-lg text-ink">
                  <address className="not-italic">
                    {site.address.lines.map((l) => (
                      <span key={l} className="block">{l}</span>
                    ))}
                  </address>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-teal">Check-in times</dt>
                <dd className="mt-3 text-ink">
                  Check-in from 2:00 pm
                  <br />
                  Check-out until 11:00 am
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-[0.2em] text-teal">Follow us</dt>
                <dd className="mt-3 flex gap-3">
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal"
                  >
                    Instagram
                  </a>
                  <a
                    href={site.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-line px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal"
                  >
                    Facebook
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.15}>
            <div className="border border-line bg-sand p-7 md:p-10">
              <h2 className="font-display text-2xl text-ink">Send us a message</h2>
              <p className="mb-7 mt-2 text-sm text-muted">
                We aim to respond as quickly as we can.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-sand py-[var(--spacing-section)]">
        <div className="container-site max-w-4xl">
          <Reveal>
            <p className="eyebrow">Good to know</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)]">Frequently asked questions</h2>
          </Reveal>
          <div className="mt-10 divide-y divide-line border-y border-line">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <details className="group py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden
                      className="shrink-0 text-2xl text-gold-deep transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <div className="mt-4 space-y-3 text-[0.9375rem] leading-relaxed text-body">
                    {f.a.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
