import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { RoomSearch } from "@/components/RoomSearch";
import { bookableRooms } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description:
    "Search availability and book your stay at Kings' House, Douglas, Isle of Man. Choose your dates and room, and we will confirm your reservation directly.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Reserve your room"
        title="Room search"
        image="/images/site/hotel-exterior-3.jpg"
        imageAlt="Kings' House on Queens Promenade, Douglas"
      />

      <section className="py-[var(--spacing-section)]">
        <div className="container-site">
          <Reveal>
            <RoomSearch rooms={bookableRooms} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
