import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { RoomCard } from "@/components/RoomCard";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { ButtonLink } from "@/components/Button";
import { rooms } from "@/lib/rooms";
import { reviews, ratingSummary, islandLinks } from "@/lib/content";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
        <Image
          src="/images/new-hero-image.jpg"
          alt="Kings' House guest house on Queens Promenade, Douglas"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/45"
        />
        <div className="container-site relative pb-20 pt-44 md:pb-28">
          <Reveal>
            <p className="eyebrow !text-gold">Douglas · Isle of Man</p>
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="mt-4 max-w-4xl font-display text-[length:var(--text-hero)] leading-[1.02] !text-cream">
              Welcome to Kings&rsquo; House
            </h1>
          </Reveal>
          <Reveal delay={0.24}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85 md:text-xl">
              Comfort, Georgian charm and spectacular sea views at our historic
              beachfront guest house, your perfect stay awaits.
            </p>
          </Reveal>
          <Reveal delay={0.36}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <ButtonLink href={site.bookingUrl} variant="gold">
                Make a reservation
              </ButtonLink>
              <ButtonLink href="/rooms" variant="outline-light">
                Explore our rooms
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-[var(--spacing-section)]">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="/images/site/hotel-exterior-3.jpg"
                  alt="Kings' House guest house on Queens Promenade, Douglas, with a horse-drawn tram passing by"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-4 hidden w-2/5 border-8 border-cream md:block lg:-right-8">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src="/images/site/hero-coast.jpg"
                    alt="Elegant bedroom detail at Kings' House"
                    fill
                    sizes="25vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow">The guest house</p>
              <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
                A landmark on Douglas Bay since {site.founded}
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed">
                <strong className="font-medium text-ink">
                  Kings&rsquo; House in Douglas, Isle of Man, has been welcoming
                  guests for many years.
                </strong>{" "}
                Located directly on Douglas Beach on Queens Promenade, it offers a
                prime seaside stay. In 2025, the guest house reopened under new
                management, warmly welcoming both returning and new guests.
              </p>
              <p className="mt-4 leading-relaxed">
                Just a stone&rsquo;s throw from the beach, the guest house is
                perfectly positioned for convenience and relaxation. The Electric
                Railway and Horse Tram stop right outside our door, and Douglas
                town centre, with its restaurants and shops, is within easy
                walking distance. The TT Grandstand is just 1.25 miles away.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="mt-8 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
                {[
                  "Beachfront on Queens Promenade",
                  "14 individually decorated rooms",
                  "En-suite bathrooms throughout",
                  "Panoramic views over Douglas Bay",
                  "Celebrated home-cooked breakfast",
                  "Steps from the Electric Railway",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden className="mt-[0.45em] h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-deep" />
                    <span className="text-body">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <ButtonLink href="/history" variant="ghost">
                  Discover our story
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="bg-sand py-[var(--spacing-section)]">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Stay with us</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
              Fourteen rooms, each with its own character
            </h2>
            <p className="mt-5 leading-relaxed">
              Each of our rooms is tastefully decorated with care and character,
              offering a warm and inviting atmosphere. All feature private
              en-suite bathrooms and beautiful views of either the sea or our
              tranquil garden, whether you&rsquo;re visiting solo, as a couple,
              or with family.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room, i) => (
              <Reveal key={room.slug} as="li" delay={(i % 3) * 0.1} className="list-none">
                <RoomCard room={room} priority={i < 3} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 text-center">
            <ButtonLink href="/rooms" variant="outline">
              View all rooms &amp; rates
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Breakfast band */}
      <section className="relative overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[540px]">
            <Image
              src="/images/site/breakfast-hero.jpg"
              alt="Freshly prepared breakfast at Kings' House"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="flex items-center bg-ink px-6 py-16 md:px-14 lg:py-24">
            <Reveal className="max-w-lg">
              <p className="eyebrow !text-gold">Each morning</p>
              <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1] !text-cream">
                A breakfast worth waking up for
              </h2>
              <p className="mt-5 leading-relaxed text-cream/75">
                Start your day with a hearty, freshly prepared breakfast served
                each morning in our welcoming dining area, a continental spread
                plus your choice of hot dishes cooked to order, with coffee, tea
                and juice included.
              </p>
              <div className="mt-8">
                <ButtonLink href="/breakfast" variant="outline-light">
                  See breakfast options
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-[var(--spacing-section)]">
        <div className="container-site">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Guest reviews</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
              Kind words from our guests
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
          </Reveal>
          <div className="mt-14 columns-1 gap-8 md:columns-2 xl:columns-3">
            {reviews.slice(0, 6).map((r, i) => (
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
          <Reveal className="mt-4 text-center">
            <ButtonLink href="/reviews" variant="outline">
              Read all guest reviews
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Guest video walkaround */}
      <section className="border-t border-line bg-sand py-[var(--spacing-section)]">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-video overflow-hidden border border-line bg-ink">
              <YouTubeEmbed
                videoId="rS77mvPlVX8"
                title="Kings' House walkaround by Travels with Charlie and friends"
                thumbnail="/images/youtube-thumbnail.jpg"
                thumbnailAlt="Video walkaround of Kings' House by Travels with Charlie and friends"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">A guest&apos;s view</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
              See Kings&apos; House through our guests&apos; eyes
            </h2>
            <p className="mt-5 leading-relaxed">
              One of our recent guests loved their stay so much they filmed a
              walkaround of the house, from the sea views on Queens Promenade
              to the breakfast table and their room. It is a lovely honest look
              at what staying with us is really like.
            </p>
            <p className="mt-4 leading-relaxed">
              The film comes from{" "}
              <a
                href="https://www.youtube.com/@TravelswithCharlieW"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-teal underline decoration-gold-deep decoration-2 underline-offset-4 hover:decoration-teal"
              >
                Travels with Charlie and friends
              </a>{" "}
              on YouTube, have a watch and see the house for yourself.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Isle of Man */}
      <section className="relative overflow-hidden bg-ink py-[var(--spacing-section)]">
        <Image
          src="/images/site/douglas-bay.jpg"
          alt=""
          fill
          sizes="100vw"
          aria-hidden
          className="object-cover opacity-25"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/50" />
        <div className="container-site relative">
          <Reveal className="max-w-2xl">
            <p className="eyebrow !text-gold">Beyond our door</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1] !text-cream">
              Exploring the Isle of Man
            </h2>
            <p className="mt-5 leading-relaxed text-cream/75">
              From breathtaking coastal walks to charming villages steeped in
              history, the island offers plenty to discover, heritage railways,
              the world-famous TT races and a landscape made for adventure.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden border border-cream/15 bg-cream/15 sm:grid-cols-2 lg:grid-cols-3">
            {islandLinks.slice(0, 6).map((link, i) => (
              <Reveal key={link.name} delay={(i % 3) * 0.08}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col bg-ink p-7 transition-colors duration-500 hover:bg-ink-soft"
                >
                  <span className="font-display text-xl text-cream transition-colors group-hover:text-gold">
                    {link.name}
                  </span>
                  <span className="mt-3 text-sm leading-relaxed text-cream/60">{link.description}</span>
                  <span aria-hidden className="mt-auto pt-4 text-xs uppercase tracking-[0.2em] text-gold">
                    Visit →
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10">
            <ButtonLink href="/isle-of-man" variant="outline-light">
              Plan your island visit
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-[var(--spacing-section)]">
        <div className="container-site">
          <Reveal className="relative overflow-hidden border border-line bg-sand px-6 py-16 text-center md:px-16 md:py-20">
            <p className="eyebrow">Reserve your room</p>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-[length:var(--text-h2)] leading-[1.1]">
              Step into the charm of our historic guest house
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed">
              Book directly for the warmest welcome, sea views, home-cooked
              breakfasts and Georgian character await.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink href={site.bookingUrl} variant="primary">
                Book now
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact us
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
