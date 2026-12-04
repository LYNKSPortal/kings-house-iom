import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { RoomCard } from "@/components/RoomCard";
import { ButtonLink } from "@/components/Button";
import { rooms } from "@/lib/rooms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Rooms, En-suite Sea & Garden View Rooms",
  description:
    "Fourteen individually decorated en-suite rooms at Kings' House, Douglas, sea-view doubles, family rooms, twin options and a pet-friendly garden studio. Book direct.",
  alternates: { canonical: "/rooms" },
};

export default function RoomsPage() {
  return (
    <>
      <PageHero
        eyebrow="Rooms"
        title="Cosy en-suite rooms with sea & garden views"
        image="/images/rooms/deluxe-2.jpg"
        imageAlt="A beautifully appointed room at Kings' House, Douglas"
      />

      <section className="py-[var(--spacing-section)]">
        <div className="container-site">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Single, double & family rooms</p>
            <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
              Find your room
            </h2>
            <p className="mt-5 leading-relaxed">
              Each of our 14 rooms is tastefully decorated with care and
              character. Every room features a private en-suite bathroom, cosy
              furnishings and stunning views of either the sea or our peaceful
              garden, from classic doubles to spacious family rooms.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room, i) => (
              <Reveal key={room.slug} as="li" delay={(i % 3) * 0.1} className="list-none">
                <RoomCard room={room} priority={i < 3} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 border border-line bg-sand p-8 text-center md:p-12">
            <h2 className="font-display text-3xl text-ink">Ready to book your stay?</h2>
            <p className="mx-auto mt-3 max-w-xl text-body">
              Reserve directly through our secure booking system for the best
              availability and a personal welcome.
            </p>
            <div className="mt-7">
              <ButtonLink href={site.bookingUrl} variant="primary">
                Check availability
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
