import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { breakfastItems } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Breakfast, Fresh & Hearty, Cooked to Order",
  description:
    "Breakfast at Kings' House, Douglas: Full English, Veggie English, avocado toast, porridge, pancakes and continental, fresh each morning, £13.95 with coffee, tea & juice included.",
  alternates: { canonical: "/breakfast" },
};

export default function BreakfastPage() {
  return (
    <>
      <PageHero
        eyebrow="Breakfast"
        title="Daily fresh & hearty breakfast at Kings' House"
        image="/images/site/breakfast-hero.jpg"
        imageAlt="A beautifully laid breakfast table at Kings' House"
      />

      <section className="py-[var(--spacing-section)]">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Breakfast options</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
              Fuel your day on the island
            </h2>
            <p className="mt-5 leading-relaxed">
              Start your day with a hearty, freshly prepared breakfast served
              each morning in our inviting dining area. Breakfast is composed of
              a continental spread plus a choice of hot selection cooked to
              order, all options include coffee, tea and juice.
            </p>
            <p className="mt-4 font-display text-xl text-ink">
              £13.95 per breakfast · Continental only £7.95
            </p>
          </Reveal>

          <div className="mt-14 space-y-16 md:space-y-24">
            {breakfastItems.map((item, i) => (
              <Reveal
                key={item.name}
                className={`grid items-center gap-8 md:grid-cols-2 md:gap-14 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="group relative aspect-[16/10] overflow-hidden bg-shell">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="img-zoom object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-teal">{item.tagline}</p>
                  <h3 className="mt-2 font-display text-3xl text-ink">{item.name}</h3>
                  {item.description && (
                    <p className="mt-4 leading-relaxed text-body">{item.description}</p>
                  )}
                  {item.bullets && (
                    <ul className="mt-4 space-y-2 text-[0.9375rem] text-body">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <span aria-hidden className="mt-[0.5em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-deep" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 border border-line bg-sand p-8 text-center md:p-12">
            <h2 className="font-display text-3xl text-ink">Dietary requirements?</h2>
            <p className="mx-auto mt-3 max-w-xl text-body">
              Please let us know about any allergies, intolerances or dietary
              preferences when booking your breakfast, we are committed to
              making your stay as enjoyable and memorable as possible.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <ButtonLink href={site.bookingUrl} variant="primary">
                Book your stay
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
