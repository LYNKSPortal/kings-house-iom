import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "History, A Georgian Landmark on Douglas Promenade",
  description:
    "Kings' House, built c. 1822 and once home to Lord Atholl, is one of the first buildings on Douglas promenade, a registered building blending historic charm with modern comfort.",
  alternates: { canonical: "/history" },
};

export default function HistoryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our heritage"
        title="Kings' House, once home to Lord Atholl"
        image="/images/site/kings-house-1933b.jpg"
        imageAlt="Kings' House on Queens Promenade, Douglas, in 1933 (enhanced photograph)"
      />

      <section className="py-[var(--spacing-section)]">
        <div className="container-site grid items-start gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden border border-line">
                <Image
                  src="/images/site/kings-house-1933b.jpg"
                  alt="Kings' House on Queens Promenade, Douglas, in 1933 (enhanced photograph)"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted">
                Kings&rsquo; House on Queens Promenade, 1933, enhanced photograph.
              </figcaption>
            </figure>
            <div className="mt-8 border border-line bg-sand">
              <dl className="divide-y divide-line">
                {[
                  ["Built", "c. 1822, one of the first buildings on the promenade"],
                  ["First known as", "Erin Brae"],
                  ["Notable resident", "Lord Atholl of the ruling Atholl family"],
                  ["Status", "Registered building"],
                  ["Since 2025", "Under the management of Miriam & Robin"],
                ].map(([dt, dd]) => (
                  <div key={dt} className="px-6 py-4">
                    <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-teal">{dt}</dt>
                    <dd className="mt-1 text-[0.9375rem] leading-relaxed text-body">{dd}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">Since {site.founded}</p>
              <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
                Two centuries on the seafront
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5 leading-relaxed">
                <p>
                  Kings&rsquo; House, located on Queens Promenade in Douglas, Isle
                  of Man, is a building steeped in history. Originally
                  constructed around 1822, it was first known as Erin Brae and
                  has served various purposes over the years, from a private
                  residence to a welcoming guest house. The building reflects the
                  architectural charm of its era, retaining many original
                  features while offering modern comforts.
                </p>
                <p>
                  As one of the{" "}
                  <strong className="font-medium text-ink">
                    first buildings constructed on the promenade
                  </strong>
                  , alongside Castle Mona, Kings&rsquo; House played a significant
                  role in shaping the early seafront landscape of Douglas.{" "}
                  <strong className="font-medium text-ink">
                    Lord Atholl, part of the ruling Atholl family, which held
                    feudal lordship over the Isle of Man during the 18th and
                    early 19th centuries, once lived here.
                  </strong>{" "}
                  His family&rsquo;s influence on the island&rsquo;s governance and
                  development remains an important chapter in Manx history.
                </p>
                <p>
                  With its prime seafront location, Kings&rsquo; House has long
                  been part of Douglas&rsquo;s hospitality tradition,
                  accommodating visitors drawn to the island&rsquo;s stunning
                  coastline and rich heritage. Recognised as a registered
                  building, its character and heritage are preserved for future
                  generations.
                </p>
                <p>
                  Since 2025, the guest house has been under new management.
                  Miriam and Robin have taken over, ensuring every guest enjoys
                  an unforgettable stay, with warm hospitality and a dedication
                  to quality service, they are committed to making Kings&rsquo;
                  House a welcoming home away from home.
                </p>
                <p>
                  Guests appreciate not only its traditional charm but also its
                  spacious rooms with en-suite facilities and picturesque views
                  over Douglas Bay. Whether you are visiting for a taste of
                  history or a relaxing seaside stay, Kings&rsquo; House offers a
                  warm and timeless welcome.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.2} className="mt-10">
              <ButtonLink href={site.bookingUrl} variant="primary">
                Stay in a piece of history
              </ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
