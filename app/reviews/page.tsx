import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { reviews, ratingSummary } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guest Reviews",
  description:
    "Read genuine guest reviews for Kings' House, Douglas, Isle of Man, rated " +
    ratingSummary.google.score +
    "/5 on Google and " +
    ratingSummary.tripadvisor.score +
    "/5 on Tripadvisor.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Guest reviews"
        title="Kind words from our guests"
        image="/images/site/hotel-exterior-3.jpg"
        imageAlt="Kings' House on Queens Promenade, Douglas"
      />

      <section className="py-[var(--spacing-section)]">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">What guests say</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
              Every review, from our guests to you
            </h2>
            <div className="mt-6 flex items-start justify-center gap-8 sm:gap-12">
              <div className="text-center">
                <p className="font-display text-3xl text-ink">{ratingSummary.google.score}<span className="text-lg text-muted"> / 5</span></p>
                <p className="mt-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-teal">
                  {ratingSummary.google.count} Google reviews
                </p>
              </div>
              <span aria-hidden className="h-12 w-px bg-line" />
              <div className="text-center">
                <p className="font-display text-3xl text-ink">{ratingSummary.tripadvisor.score}<span className="text-lg text-muted"> / 5</span></p>
                <p className="mt-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-teal">
                  {ratingSummary.tripadvisor.count} Tripadvisor reviews
                </p>
              </div>
            </div>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">
              These are genuine reviews left by our guests on Google and
              Tripadvisor. A few older reviews mention previous owners Sue and
              Carol, a testament to the warm welcome this house has always
              offered.
            </p>
          </Reveal>

          <div className="mt-14 columns-1 gap-8 md:columns-2 xl:columns-3">
            {reviews.map((r, i) => (
              <Reveal
                key={r.name}
                as="figure"
                delay={(i % 3) * 0.08}
                className="mb-8 break-inside-avoid border border-line bg-cream p-7"
              >
                <div aria-label="Five star review" className="flex gap-1 text-gold-deep" role="img">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <svg key={s} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                      <path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1L12 2Z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="mt-4 text-[0.9375rem] leading-relaxed text-body">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-5 flex items-center justify-between text-sm font-medium uppercase tracking-[0.16em] text-ink">
                  {r.name}
                  <span className="text-[0.6875rem] normal-case tracking-normal text-muted">
                    via {r.source}
                  </span>
                </figcaption>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6 border border-line bg-sand px-6 py-12 text-center md:px-16">
            <h2 className="mx-auto max-w-xl font-display text-3xl leading-tight md:text-4xl">
              Experience it for yourself
            </h2>
            <p className="mx-auto mt-4 max-w-md leading-relaxed">
              Book direct for the warmest welcome on Queens Promenade.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href={site.bookingUrl} variant="primary">
                Book now
              </ButtonLink>
              <ButtonLink href="/rooms" variant="outline">
                Explore our rooms
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
