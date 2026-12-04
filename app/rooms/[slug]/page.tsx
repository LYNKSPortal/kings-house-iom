import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { Reveal } from "@/components/Reveal";
import { RoomCard } from "@/components/RoomCard";
import { ButtonLink } from "@/components/Button";
import { getRoom, rooms } from "@/lib/rooms";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) return {};
  return {
    title: `${room.name} Room`,
    description: `${room.name} at Kings' House, Douglas, ${room.tagline.toLowerCase()}. ${room.description[0]}`,
    alternates: { canonical: `/rooms/${room.slug}` },
    openGraph: {
      title: `${room.name} | Kings' House, Douglas`,
      description: room.description[0],
      images: [{ url: room.images[0].src }],
    },
  };
}

export default async function RoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();

  const others = rooms.filter((r) => r.slug !== slug).slice(0, 3);

  return (
    <>
      {/* Breadcrumb bar */}
      <div className="border-b border-line bg-cream pt-40 md:pt-48 lg:pt-60">
        <div className="container-site flex flex-wrap items-center justify-between gap-3 py-5">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span aria-hidden className="mx-2">/</span>
            <Link href="/rooms" className="hover:text-ink">Rooms</Link>
            <span aria-hidden className="mx-2">/</span>
            <span className="text-ink">{room.name}</span>
          </nav>
          <p className="text-xs uppercase tracking-[0.2em] text-teal">{room.tagline}</p>
        </div>
      </div>

      <section className="py-14 md:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <h1 className="font-display text-[length:var(--text-h1)] leading-[1.05]">
                {room.name}
              </h1>
              <p className="mt-3 text-sm uppercase tracking-[0.2em] text-teal">
                {room.view} · {room.sleeps} · {room.floor}
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8">
              <Gallery images={room.images} name={room.name} />
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:pt-24">
            <div className="border border-line bg-sand p-7 md:p-9 lg:sticky lg:top-28">
              <h2 className="font-display text-2xl text-ink">About this room</h2>
              {room.description.map((p) => (
                <p key={p.slice(0, 24)} className="mt-4 text-[0.9375rem] leading-relaxed text-body">
                  {p}
                </p>
              ))}

              <h3 className="mt-7 font-display text-lg text-ink">Room amenities</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-body">
                {room.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="mt-1 shrink-0 text-gold-deep" aria-hidden>
                      <path d="m2.5 8.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-line pt-7">
                <ButtonLink href={site.bookingUrl} variant="primary" className="w-full">
                  Book this room
                </ButtonLink>
                <p className="mt-3 text-center text-xs text-muted">
                  Secure booking at book.kingshouse.im
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand py-[var(--spacing-section)]">
        <div className="container-site">
          <Reveal>
            <h2 className="font-display text-[length:var(--text-h2)]">You may also like</h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((r) => (
              <Reveal key={r.slug} as="li" className="list-none">
                <RoomCard room={r} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
