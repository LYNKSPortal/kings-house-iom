import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { islandLinks } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Exploring the Isle of Man, Walks, Railways & the TT",
  description:
    "Plan your Isle of Man visit from Kings' House, Douglas, coastal walks, heritage railways, the TT races, ferries and local attractions, all within easy reach.",
  alternates: { canonical: "/isle-of-man" },
};

export default function IsleOfManPage() {
  return (
    <>
      <PageHero
        eyebrow="The island"
        title="Exploring the Isle of Man"
        image="/images/site/douglas-bay.jpg"
        imageAlt="A coastal walking trail overlooking the sea on the Isle of Man"
      />

      <section className="py-[var(--spacing-section)]">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Beyond our door</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
              An island made for discovery
            </h2>
            <p className="mt-5 leading-relaxed">
              From breathtaking coastal walks to charming villages steeped in
              history, the Isle of Man offers plenty to discover. Whether
              you&rsquo;re looking for a cosy café, a fine dining experience or a
              traditional pub serving local specialities, the island has
              something for every taste.
            </p>
          </Reveal>

          {/* Highlights */}
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Coastal walks & countryside",
                text: "Step onto the promenade outside our door, or venture further along the Raad ny Foillan coastal path for clifftop views, hidden coves and wide Manx skies.",
                image: "/images/site/douglas-bay.jpg",
                alt: "A moorland coastal trail on the Isle of Man",
              },
              {
                title: "Heritage railways",
                text: "The Manx Electric Railway and the famous Horse Trams stop right outside Kings' House, ride to Laxey, Ramsey or along the promenade in vintage style.",
                image: "/images/site/kings-house-1933b.jpg",
                alt: "The historic promenade outside Kings' House in 1933",
              },
              {
                title: "The TT races",
                text: "The TT Grandstand is just 1.25 miles away, around a 20-minute walk, making Kings' House an ideal base for the world's greatest road race.",
                image: "/images/tt-at-kings.jpg",
                alt: "TT race bikes passing Kings' House on Queens Promenade",
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.1} className="group border border-line bg-cream">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="img-zoom object-cover"
                  />
                </div>
                <div className="p-7">
                  <h3 className="font-display text-2xl text-ink">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Getting here */}
          <Reveal className="mt-20 grid items-center gap-10 border border-line bg-sand md:grid-cols-2">
            <div className="relative min-h-[280px] md:min-h-[380px]">
              <Image
                src="/images/site/manxman.jpg"
                alt="The Isle of Man Steam Packet ferry approaching Douglas"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="p-8 md:p-12">
              <p className="eyebrow">Getting here</p>
              <h2 className="mt-4 font-display text-3xl text-ink">Arrive by sea or air</h2>
              <ul className="mt-5 space-y-4 text-[0.9375rem] leading-relaxed text-body">
                <li>
                  <strong className="font-medium text-ink">By ferry , </strong>{" "}
                  the Steam Packet Company sails into Douglas Sea Terminal, about
                  1.7 miles (a 30-minute promenade stroll) from Kings&rsquo; House.
                </li>
                <li>
                  <strong className="font-medium text-ink">By air , </strong>{" "}
                  Ronaldsway Airport is around 10.5 miles (about 22 minutes) away,
                  with regular buses running to the promenade.
                </li>
                <li>
                  <strong className="font-medium text-ink">Around the island , </strong>{" "}
                  the Electric Railway and Horse Tram stop right outside our door,
                  and the Derby Castle bus stop is a short walk away.
                </li>
              </ul>
              <div className="mt-7">
                <ButtonLink href="/contact" variant="ghost">
                  See directions &amp; FAQs
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          {/* Useful links */}
          <Reveal className="mt-20">
            <h2 className="font-display text-[length:var(--text-h2)]">Useful links</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {islandLinks.map((link, i) => (
              <Reveal key={link.name} delay={(i % 3) * 0.08}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col border border-line bg-cream p-7 transition-all duration-500 hover:border-teal hover:shadow-[var(--shadow-card)]"
                >
                  <span className="font-display text-xl text-ink transition-colors group-hover:text-teal">
                    {link.name}
                  </span>
                  <span className="mt-3 text-sm leading-relaxed text-body">{link.description}</span>
                  <span aria-hidden className="mt-auto pt-4 text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">
                    Visit site →
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 bg-ink p-8 text-center md:p-14">
            <h2 className="font-display text-3xl !text-cream">Your island base awaits</h2>
            <p className="mx-auto mt-3 max-w-xl text-cream/70">
              Sea views, heritage transport at the door and the whole island
              within reach.
            </p>
            <div className="mt-7">
              <ButtonLink href={site.bookingUrl} variant="gold">
                Book your stay
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
