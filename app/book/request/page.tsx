import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BookingForm, type BookingDefaults } from "@/components/BookingForm";
import { bookableRooms } from "@/lib/booking";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request Your Room",
  description:
    "Send your booking request to Kings' House, Douglas, Isle of Man and we will confirm availability by email.",
  alternates: { canonical: "/book" },
};

const roomOptions = bookableRooms.map((r) => ({ slug: r.slug, name: r.name }));

async function RequestContent({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const get = (k: string) => {
    const v = params[k];
    return typeof v === "string" ? v : "";
  };

  const roomSlug = get("room");
  const room = bookableRooms.find((r) => r.slug === roomSlug);

  const defaults: BookingDefaults = {
    checkin: get("checkin"),
    checkout: get("checkout"),
    room: room?.name ?? "",
    adults: get("adults"),
    children: get("children"),
  };

  return (
    <div className="container-site grid gap-14 lg:grid-cols-[1fr_1.4fr]">
      <Reveal>
        <p className="eyebrow">Direct booking</p>
        <h2 className="mt-4 font-display text-[length:var(--text-h2)] leading-[1.1]">
          {room ? `You're requesting the ${room.name}` : "Tell us about your stay"}
        </h2>
        <p className="mt-5 leading-relaxed text-body">
          Send us your details and we will confirm availability and your
          reservation by email. Booking directly with us always gives you
          the warmest welcome and the best rate.
        </p>
        <p className="mt-4 text-sm">
          <Link
            href="/book"
            className="font-medium uppercase tracking-[0.14em] text-teal underline decoration-gold-deep decoration-2 underline-offset-8 hover:decoration-teal"
          >
            ← Back to room search
          </Link>
        </p>
        <div className="mt-8 space-y-4 border-t border-line pt-8 text-sm">
          <p className="flex justify-between gap-4">
            <span className="font-medium uppercase tracking-[0.14em] text-ink">Check-in</span>
            <span className="text-muted">{site.checkIn}</span>
          </p>
          <p className="flex justify-between gap-4">
            <span className="font-medium uppercase tracking-[0.14em] text-ink">Check-out</span>
            <span className="text-muted">{site.checkOut}</span>
          </p>
          <p className="flex justify-between gap-4">
            <span className="font-medium uppercase tracking-[0.14em] text-ink">Telephone</span>
            <a href={site.phone.landline.href} className="text-teal underline-offset-4 hover:underline">
              {site.phone.landline.label}
            </a>
          </p>
          <p className="flex justify-between gap-4">
            <span className="font-medium uppercase tracking-[0.14em] text-ink">Email</span>
            <a href={`mailto:${site.email}`} className="text-teal underline-offset-4 hover:underline">
              {site.email}
            </a>
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="border border-line bg-cream p-7 md:p-10">
        <BookingForm rooms={roomOptions} defaults={defaults} />
      </Reveal>
    </div>
  );
}

export default function BookingRequestPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  return (
    <>
      <PageHero
        eyebrow="Reserve your room"
        title="Complete your booking request"
        image="/images/site/hotel-exterior-3.jpg"
        imageAlt="Kings' House on Queens Promenade, Douglas"
      />

      <section className="py-[var(--spacing-section)]">
        <Suspense>
          <RequestContent searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}
