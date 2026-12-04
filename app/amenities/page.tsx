import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amenities, A Warm Welcome & Comfortable Stay",
  description:
    "Amenities at Kings' House, Douglas: en-suite rooms, free high-speed Wi-Fi, sea-view lounge, celebrated breakfast, pet-friendly studio and private gatherings for up to 30 guests.",
  alternates: { canonical: "/amenities" },
};

const sections = [
  {
    title: "Comfortable, well-designed rooms",
    image: "/images/rooms/double-sea-2.jpg",
    alt: "A comfortable sea-view room at Kings' House",
    bullets: [
      "A choice of sea view or garden view rooms",
      "Spacious en-suite bathrooms with fresh towels and toiletries",
      "Quality bedding for a restful night's sleep",
      "Tea & coffee-making facilities in every room",
    ],
    cta: { href: "/rooms", label: "Explore our rooms", internal: true },
  },
  {
    title: "Breakfast",
    image: "/images/site/davey.jpg",
    alt: "A generous breakfast spread served at Kings' House",
    bullets: [
      "Delicious breakfast served daily to set you up for the day ahead",
      "Complimentary tea and coffee throughout your stay",
      "Recommendations for the best local cafés, pubs and restaurants",
    ],
    cta: { href: "/breakfast", label: "Breakfast options", internal: true },
  },
  {
    title: "Stay connected & relaxed",
    image: "/images/site/vitaly.jpg",
    alt: "A family relaxing on a bed at Kings' House",
    bullets: [
      "Free high-speed Wi-Fi throughout the guest house",
      "TV in all rooms with a selection of Freeview channels",
    ],
  },
  {
    title: "Lounge with sea view",
    image: "/images/site/lounge.jpg",
    alt: "The guest lounge at Kings' House with views over Douglas Bay",
    bullets: [
      "A cosy guest lounge with books, board games and a spectacular view over Douglas Bay",
      "Ideal for winding down after an eventful day",
    ],
  },
  {
    title: "Pet-friendly room",
    image: "/images/site/simon.jpg",
    alt: "A dog staying at Kings' House",
    bullets: [
      "Pet-friendly room available, located on the ground floor",
      "Set in a small independent house on the patio with private access",
    ],
    cta: { href: "/rooms/studio-patio-double", label: "See the Studio Patio Double", internal: true },
  },
  {
    title: "Local amenities",
    image: "/images/site/queens-pub.jpg",
    alt: "The Queens pub next door to Kings' House on the promenade",
    bullets: [
      "The Queen's Pub right next door",
      "Douglas town centre, bus stop, supermarket and other amenities a short walk away",
      "Electric Railway and Horse Tram stops right outside",
    ],
  },
] as const;

export default function AmenitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Amenities"
        title="A warm welcome & a comfortable stay"
        image="/images/rooms/twin-sea-1.jpg"
        imageAlt="A bright sea-view room at Kings' House"
      />

      <section className="py-[var(--spacing-section)]">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Everything in place</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
              Feel right at home from the moment you arrive
            </h2>
            <p className="mt-5 leading-relaxed">
              Whether you&rsquo;re visiting for a relaxing seaside retreat, an
              outdoor adventure or the world-famous TT races, we have everything
              in place to make your stay comfortable and memorable.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {sections.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 0.1} className="group border border-line bg-cream">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="img-zoom object-cover"
                  />
                </div>
                <div className="p-7 md:p-9">
                  <h3 className="font-display text-2xl text-ink">{s.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-body">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-deep" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  {"cta" in s && s.cta && (
                    <div className="mt-6">
                      <ButtonLink href={s.cta.href} variant="ghost">
                        {s.cta.label}
                      </ButtonLink>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Private gatherings */}
          <Reveal className="mt-20 grid items-center gap-10 border border-line bg-sand p-8 md:grid-cols-2 md:p-12">
            <div>
              <p className="eyebrow">Celebrations</p>
              <h2 className="mt-4 font-display text-3xl text-ink">
                Private gatherings with family &amp; friends
              </h2>
              <ul className="mt-5 space-y-2.5 text-body">
                <li className="flex items-start gap-3">
                  <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-deep" />
                  Celebrate your private party or family gathering in our accommodation
                </li>
                <li className="flex items-start gap-3">
                  <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-deep" />
                  Brunches, dinners and birthday parties for up to 30 guests
                </li>
                <li className="flex items-start gap-3">
                  <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-deep" />
                  <span>
                    Contact us to discuss details , {" "}
                    <a href={`mailto:${site.eventsEmail}`} className="text-ink underline decoration-gold-deep underline-offset-4">
                      {site.eventsEmail}
                    </a>
                  </span>
                </li>
              </ul>
              <div className="mt-8">
                <ButtonLink href="/contact" variant="outline">
                  Enquire about events
                </ButtonLink>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/site/nima.jpg"
                alt="Food served for a private gathering at Kings' House"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
